# Guardrails (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Ebe e si enweta eziokwu:** `src/lib/guardrails/`

Guardrail na-akwado nchekwa, amụma, na mgbanwe ọdịnaya n’ókè dị n’etiti OmniRoute na ndị na-enye ọrụ upstream. Guardrail ọ bụla nwere ike inyocha (ma ọ bụrụ na achọrọ, jụ, gbanwee, ma ọ bụ tinye nkọwa na) payload arịrịọ (`preCall`) na nzaghachi upstream (`postCall`).

Sistemụ ahụ bụ **fail-open**: ọ bụrụ na guardrail tụfuo njehie mgbe ọ na-arụ ọrụ, registry na-edekọ njehie ahụ ma gaa n’ihu na guardrail na-esote kama ịkụda arịrịọ ahụ. Igbochi bụ mkpebi doro anya (`block: true`), ọ bụghị ihe mberede. Nanị ihe dị iche bụ arịrịọ a kagburu: mgbe `signal` onye kpọrọ ya kagburu, guardrail tụfuru njehie na-ajụ ịgba hook ahụ kama ịwụpụ ya.

Hooks ndị a anaghị agba ọsọ n’ụzọ ọ bụla ma ọ bụ na nzaghachi ọ bụla. Gụọ
[Coverage and limits](#coverage-and-limits) tupu ịdabere na guardrail dị ka njikwa nchekwa.

## Ndị Nchedo Arụnyere n'ime

Registry na-ebunye ndị nchedo ndị a na-akpaghị aka n'usoro mkpa mgbe a na-ebubata ya
(lelee `registry.ts` → `registerDefaultGuardrails()`):

| Mkpa | Aha                 | Usoro (Usoro)  | Faịlụ                     |
| ---- | ------------------- | -------------- | ------------------------- |
| `1`  | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`  | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`  | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`  | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10` | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20` | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95` | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Nọmba mkpa dị ala na-agba ọsọ **mbụ**.

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Ụdị isi GLM 5.3 na `glm-5.3-{low,high,max}` nwere metadata `supportsVision:false`
pụtara nke ọma na registry/spec. Ụdị GLM 5.3 Flash ka bụ ụdị ndị nwere native vision. Ụzọ Claude Code `/v1/messages` na-abanye n'usoro nchedo pre-call `handleChat` a na-ekekọrịta **tupu** ntụgharị Claude-to-OpenAI; a ga-akọwa ma ọ bụ hazie ihe oyiyi dị na nsonaazụ ngwaọrụ `Read` ndị e tinyere n'ime tupu ntụgharị ahụ ebuli ha gaa n'ihe dị na OpenAI `image_url` (#17069).

Ọ na-ejide arịrịọ nwere ihe oyiyi ezubere maka **ụdị na-enweghị vision** ma ọ bụ bugharịa arịrịọ ahụ dum gaa n'ụdị nwere vision, ma ọ bụ jiri nkọwa ederede nke ụdị vision a haziri ahazi dochie akụkụ ihe oyiyi tupu oku upstream. Nke a na-eme ka ndị na-enye ọrụ ederede naanị nwee ike ijikwa payload multimodal n'enweghị mgbanwe pụtara ìhè.

Usoro:

1. Mafee ma ọ bụrụ na ụdị ezubere na-akwado vision ugbua (belụsọ ma ọ dị na ndepụta mmanye `isVisionBridgeForcedModel`).
2. Wepụ akụkụ ihe oyiyi site na `extractImageParts(messages)`
   (`visionBridgeHelpers.ts`), nke na-enyefe ọrụ ahụ n'aka **onye nchọpụta media jikọtara ọnụ** `detectMediaParts()` dị na `open-sse/utils/mediaParts.ts` — nke a bụ naanị ebe e si enweta eziokwu nke ndị na-enyocha media, nke a na-ekekọrịta na ihe nzacha ndakọrịta combo. Nwepụ ahụ na-anabata naanị ụdị ndị `replaceImageParts` nwere ike itinyeghachi (nkwekọrịta extract↔replace): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"`, na Responses API `input_image`. A na-ewepụkwa ma dochie ihe oyiyi dakọtara ndị etinyere n'ime `tool_result.content` nke Claude Code na mmepụta ngwaọrụ Responses n'okporo ụzọ mbụ ha; ụdị ndị bụ naanị ihe na-egosi ọnụnọ media bụ maka ihe nzacha combo, a naghị ewepụ ha.
   Mafee ma ọ bụrụ na ahụghị nke ọ bụla.
3. Kpebie nhazi runtime site na `resolveVisionBridgeRuntimeSettings()`
   (`src/shared/constants/modalityBridgeDefaults.ts`): igodo nhazi `modalityBridge*` ọhụrụ na-ebute ụzọ; igodo `visionBridge*` ochie ka bụ **ndabere otu-cycle** (oge rollback). Mafee tupu ịgafe media ọ bụla ma ọ bụrụ na agbanyụrụ bridge ahụ.
4. Onye họrọ mode (`modalityBridgeVisionMode`, lee tebụl dị n'okpuru) na-ekpebi reroute ma ọ bụ describe. Reroute na-eweghachite `modifiedPayload` nke gbanwere naanị `model`, tinyere meta `{ rerouted, fromModel, toModel, imagesKept }`.
5. Ụzọ Describe: kpachie ihe oyiyi na `maxImages`, hazie prompt dabere n'ọrụ, lelee cache nkọwa, kpọọ ụdị vision ahụ **n'otu oge**
   (`Promise.allSettled`), ma tinye akụkụ ederede `[Image N]: <description>` n'ọnọdụ ha. Describe dara ada na-ewepụta `null`: a na-echekwa ihe oyiyi mbụ maka ebumnuche amaghị ma ọ bụ ndị nwere vision (#4012), mana **ebumnuche kpọmkwem** a kwadoro na ọ bụ ederede naanị ma ọ bụ combo enweghị vision na-enweta stub ederede doro anya
   `(unavailable — no vision-capable provider connected)` maka ihe oyiyi ọ bụla a na-akọwaghị, gụnyere ọdịda ụfọdụ na ihe oyiyi gafere oke oku describe (#17069). Ndabere describe combo nke ọdịda niile dị adị ka dị (#8430).
6. Weghachite `modifiedPayload` + meta (`imagesProcessed`, `descriptions`,
   `processingTimeMs`, `visionModel`).

#### Onye họrọ mode (`modalityBridgeVisionMode`)

| Mode       | Ndabara | Omume                                                                                                                                                                                                                                                                                            |
| ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`     | ✔       | Heuristic ochie, agbanwebeghị (#6640/#7204): ụdị ndị na-abụghị combo/`auto/` na-agbanwe gaa n'ụdị vision kacha mma belụsọ ma ụdị mbụ ahụ enweelarị nzere ndị bara uru (mgbe ahụ ọ na-eme describe); ebumnuche combo na-eme describe mgbe niile.                                                  |
| `describe` |         | Na-eme describe mgbe niile — a na-amafe ngọngọ reroute kpamkpam; ụdị onye ọrụ họọrọ ka na-enye azịza mgbe niile.                                                                                                                                                                                 |
| `reroute`  |         | Na-amanye reroute: a na-agafe nchedo nke na-echekwa ụdị nwere nzere. Nchedo nzere nke **ebumnuche** reroute ka na-arụ ọrụ — mgbe enweghị ebumnuche vision nwere ike iji, bridge na-egbochi site na njehie doro anya kama ime describe ma ọ bụ iziga ihe oyiyi mbụ gaa n'ebumnuche ederede naanị. |

Modes a manyere na-akwụsị usoro tupu heuristic `auto` amalite; omume `auto` yiri byte-for-byte na nchedo tupu PR-1.

#### Oke API-key (`visionBridgeKeyScope.ts`)

Mgbe igodo API onye kpọrọ ji machibido `allowedConnections`, ọdọ mmiri oke ojiji
(`allowedQuotas`) ma ọ bụ ụdịdị (`allowedModels` / `blockedModels` /
`modelAccessMode: "restricted"` / `disableNonPublicModels`), bridge ahụ na-ahọrọ naanị
ụdịdị reroute na describe nke igodo ahụ nwere ike iji, n’elu njikọ ndị igodo ahụ nwere
ike iji. Kpọọ describe na-agafe mgbe niile na self-loop OmniRoute ya na isiokwu
`x-omniroute-self-loop-key-id`, ya mere arịrịọ nkata na-anata na-amanye amụma njikọ na
ụdịdị nke igodo ahụ ọzọ. `enforceApiKeyPolicy()` na-asọpụrụ isiokwu ahụ naanị mgbe ọ
gụnyere bearer self-loop, ya mere ọ nwere ike ịbelata ohere naanị, a na-ajụkwa id na-adịghị
edozi.

Ọ bụrụ na e kweghị ụdịdị vision ọ bụla maka igodo ahụ, **target ederede naanị a
kwadoro** na-ajụ arịrịọ onyonyo ahụ n’ime obodo site na HTTP 400 doro anya kama iziga
bytes onyonyo ahụ na upstream na-enweghị ikike (#17069). Maka targets nwere ikike vision
a na-amaghị ma ọ bụ nke native, ụzọ describe na-ejigide omume fail-open mbụ ya (meta
`{ skipped: true, reason: "no_permitted_vision_model" }`). Arịrịọ na-enweghị igodo, na
igodo ndị na-enweghị mmachibido ndị a, na-arụ ọrụ kpọmkwem dịka mbụ.

#### Ngwa ngwa describe maara ọrụ (`modalityBridgeVisionTaskAware`)

Ndabara bụ **true**. `composeVisionPrompt()` (`visionBridgeHelpers.ts`) na-agbakwunye
ederede nke **ozi onye ọrụ ikpeazụ** (a na-egbutu ya ruo mkpụrụedemede 500) na prompt
describe bụ isi, na-eduzi nkọwa ahụ n’ihe onye ọrụ jụrụ n’ezie (ụkpụrụ
codex-vision-proxy), ma na-arịọ ụdịdị vision ka ọ depụta ederede a na-ahụ anya. Mgbe
agbanyụrụ flag ahụ — ma ọ bụ mgbe ederede onye ọrụ adịghị — a na-eji prompt bụ isi eme ihe
n’enweghị mgbanwe.

Arịrịọ OpenAI-compatible nke self-loop describe n’onwe ya
(`callVisionModelSingle()` na `visionBridgeHelpers.ts`) na-arịọ `image_url.detail:
"high"` mgbe niile — n’enweghị ọnọdụ pụrụ iche, maka caller/provider ọ bụla, a naghị ejikọkwa
ya na akara ọ bụla sitere n’aka client. Nlele low-detail na-ebelata izi ezi OCR kpọmkwem
maka ọrụ idegharị ederede prompt a na-arịọ, ya mere call describe n’onwe ya na-arịọ
high detail mgbe niile n’agbanyeghị ọkwa detail nke arịrịọ inbound mbụ jiri. Nke a na-emetụta
naanị ahụ arịrịọ describe dị n’ime; ọ naghị agbanwe otú OmniRoute si ebufe
`image_url.detail` nke arịrịọ mbụ onye kpọrọ — a na-etinye ndabara ahụ iche, naanị maka
clients OpenCode achọpụtara, na `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`).
Alaka Anthropic wire-format nke self-loop describe enweghị ubi `detail`, ndabara ọ bụla
adịghịkwa emetụta ya.

#### Oke mmepụta describe (`modalityBridgeVisionMaxChars`)

| Igodo                          | Ndabara | Oke                   |
| ------------------------------ | ------- | --------------------- |
| `modalityBridgeVisionMaxChars` | `0`     | `0` ma ọ bụ 100–50000 |

`0` (ndabara) pụtara **enweghị oke** — a na-ebufe nkọwa nke
`callVisionModel()` weghachiri n’enweghị mgbanwe, na-echekwa omume dị adị. Uru ọ bụla
dị n’etiti 100–50000 na-egbutu nkọwa ahụ site na suffix `…` tupu etinyeghachi ya dịka
`[Image N]: <description>`
(`VisionBridgeGuardrail.preCall()` na `src/lib/guardrails/visionBridge.ts`). Welite
nke a maka ọrụ OCR nwere ọtụtụ nkọwa ebe ụdịdị downstream chọrọ transcript zuru ezu;
belata ya iji kpachie ojiji token n’ụdịdị vision na-ekwu ọtụtụ okwu.
Ubi dashboard dị na panel Advanced nke taabụ Vision
(`modality-bridge-max-chars` na `ModalityBridgeVisionTab.tsx`), ọ na-amanyekwa uru ọ bụla
dị n’etiti 1 na 99 elu ruo n’ala 100, ebe ọ na-ahapụ `0` e nyere n’ụzọ doro anya
agbanweghị — `0` bụ uru Zod ziri ezi n’onwe ya
(`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), ọ bụghị naanị
ndabara “unset”.

#### Cache describe (`modalityBridge/bridgeCache.ts`)

Cache LRU + TTL dị n’ime ebe nchekwa maka mmepụta describe, nke usoro process niile na-ekekọrịta.
Igodo = `sha256(imageRef + composedPrompt + configuredBridgeModel)` nwere framing
length-prefix (enweghị esemokwu ókè ubi). Akụkụ model bụ model bridge **ahaziri**, ọ bụghị
model zara n’ezie — `callVisionModel` nwere ike ịdaba n’ime ya gaa na model ọzọ, ma
ịkpụ igodo kwa mbọ ga-ekewa cache. A naghị echekwa describes dara ada. Ntọala:

| Igodo                           | Ndabara | Oke     |
| ------------------------------- | ------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`  | —       |
| `modalityBridgeCacheTtlMinutes` | `60`    | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`   | 10–5000 |

#### Nhazi onyonyo dịpụrụ adịpụ (self-loop describe/base64 fetch)

Mgbe bridge ahụ n’onwe ya na-ebudata onyonyo **dịpụrụ adịpụ** — self-call Anthropic
describe na ntụgharị base64 nke claude-wire-format
(`ensureBase64ImagesForClaudeWire`), ha abụọ site na
`fetchRemoteImageAsDataUri()` na `visionBridgeHelpers.ts` — a na-ebufe data URI ahụ
site na `normalizeDataUri()`
(`open-sse/utils/imageNormalize.ts`) tupu etinye ya n’arịrịọ vision-model. A na-ebelata
onyonyo buru oke ibu ruo **2048px n’akụkụ ogologo** (nke kwekọrọ na oke resize OpenAI/Anthropic
na-etinyelarị n’akụkụ server), nke na-ebelata bytes/latency mbulite n’enweghị ịgbanwe ihe
vision model na-ahụ. Resize na-eji `sharp`, nke a na-ebunye site na dynamic import:
n’elu platform ebe binary native ya na-ada ibunye, `normalizeDataUri()` **anaghị atụba
njehie mgbe ọ bụla** — ọ na-alaghachi na passthrough nke bytes mbụ, ya mere ụzọ
describe/base64-conversion na-aga n’ihu mgbe niile. A na-agafekwa bytes na-abụghị onyonyo
(fetch nke na-alọtaghị onyonyo nwere ike ịgụ) n’enweghị mgbanwe. Nhazi a metụtara naanị
onyonyo bridge ahụ na-ebudata maka self-call nke ya — a naghị etinye ya na payload
passthrough raw nke onye kpọrọ, nke kwekọrọ n’ụkpụrụ mgbanwe naanị mgbe opt-in dị
(Hard Rule #20).

#### Atụmatụ schema ntọala + mbugharị

A na-akwado igodo ọhụrụ `modalityBridge*` site na Zod n'ime `updateSettingsSchema`
(`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`,
`modalityBridgeVisionMode`, `modalityBridgeVisionModel`,
`modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`,
`modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`,
`modalityBridgeVisionMaxChars`, atọ `modalityBridgeCache*`, na otu
`modalityBridgeAudio*` nke Audio Bridge na-eji. Migration
`141_modality_bridge_settings.sql` na-edepụta ụkpụrụ `visionBridge*` ochie ndị dị
adị n'ime igodo ọhụrụ kwekọrọ (ọ na-arụ ọrụ ugboro ugboro n'enweghị mgbanwe
ọzọ, ọ dịghịkwa mgbe ọ na-edegharị ụkpụrụ `modalityBridge*` onye ọrụ debere);
a ka na-anabata igodo ochie ndị ahụ dị ka ndabere ọgụgụ maka otu usoro mwepụta.

#### Isi transperansi + ọnụ ọgụgụ

Azịza ndị a kọwara ma gbanwee na-ebu
`x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>`
(a na-ewu ya site na `buildModalityBridgeHeader()` dị na
`modalityBridge/bridgeStats.ts`, ma `withModalityBridgeHeader()` dị na
`src/sse/handlers/chatHelpers.ts` na-etinye ya).
Arịrịọ ndị a reroute-rịrị anaghị enweta isi ọ bụla — a gbanwebeghị payload ahụ,
mgbanwe model ahụ adịlarị n'ọhịa `model` nke ahụ azịza ahụ.

`GET /api/modality-bridge/stats` (nchọpụta njikwa, n'otu ọkwa ahụ na
`GET /api/settings`) na-eweghachite counters dị n'ime ebe nchekwa maka modality
ọ bụla `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs,
latencySamples, averageLatencyMs, lastUsedAt }` maka `vision`, `audio`, na
`video`. `averageLatencyMs` na-eji `latencySamples`, ọ bụghị mbọ niile, dị ka
denominator ya; ọrụ na-enweghị oge a tụrụ anaghị emepụta sample efu nke
milliseconds. `bridged` ka bụ alias dakọtara azụ maka ntụgharị gara nke ọma;
mbọ dara ada anaghị abawanye ya.
Counters na-alaghachi n'efu mgbe process malitegharịrị dịka e si hazie ya
(telemetry, ọ bụghị ndekọ ego).

#### Nhazi dashboard

Peeji dashboard raara onwe ya nye bụ
`/dashboard/settings/modality-bridge`. Taabụ `Vision`, `Audio`, na `Video` nke
URL nwere ike ịkọwa na-echekwa query parameters mgbe ha na-agbanwe uru `tab`.
Taabụ Vision na-egosi ime ka ọ rụọ ọrụ, mode, nhọrọ model (gụnyere ndabara
akpaaka), mkpali maara ọrụ, oke timeout/image/ogologo nkọwa/cache dị elu,
counters runtime, na arịrịọ sample nwere nchedo. Taabụ Audio dịkwa ndụ: ọ na-egosi
ime ka ọ rụọ ọrụ, onye ahọpụtara model STT-only nke nwere Auto, oke
timeout/max-clip, counters audio, na ule sample `input_audio`. Taabụ Video na-arụ
ọrụ: ọ na-akọwa ọnọdụ runtime FFmpeg/ffprobe — otu n'ime ọnọdụ UI anọ doro anya
(`unknown` mgbe probe ka na-aga ma ọ bụ enweghị ike ịrụcha, `restricted` na host
dashboard na-abụghị loopback ebe a na-amapụ probe n'akụkụ client,
`unavailable` mgbe probe mechara ma kwado na ọ dịghị, ma ọ bụ `available` yana
ụdị FFmpeg/ffprobe) — na-echekwa oke enable/model/frame/video/timeout, na-egbochi
nhọrọ model ka ọ bụrụ naanị model ndị nwere ike ịhụ, ma na-egosipụta counters
video.

Kaadị Vision Bridge mbụ dị n'okpuru ntọala AI bụ njikọ ndakọrịta na peeji ọhụrụ
ahụ; ọ bụghịzi onye nwe ụdị ahụ nnomi nke abụọ. Media Providers na-ejikọkwa
workflow Image-to-Text na Speech-to-Text na taabụ Modality Bridge kwekọrọ na ha,
na-ewepụghị playground Speech-to-Text dị adị.

**Mwepu nnabata self-loop:** mgbe oku describe na-agafe na self-loop `/v1` nke
OmniRoute n'onwe ya (model provider na-abụghị ọkọlọtọ), sub-request ahụ na-ezipụ
`x-omniroute-admission-bypass: internal` ma jiri credential self-loop a doziri
mee authentication — sentinel mpaghara `sk_omniroute` na local mode, ma ọ bụ igodo
env `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` onye ọrụ haziri (#1350), ka deployments
`REQUIRE_API_KEY=true` wee nwee ike ịrụ oku describe ahụ. A na-asọpụrụ bypass ahụ
naanị maka credentials ndị ahụ kpọmkwem, ya mere clients mpụga enweghị ike iji isi
ahụ gafee admission.

Ndabara ochie dị na `src/shared/constants/visionBridgeDefaults.ts`; ndabara mode,
task-aware, na cache ọhụrụ yana settings resolver dị na
`src/shared/constants/modalityBridgeDefaults.ts`. Guardrail na-ekpughe nhọrọ
constructor `deps` ka ule nwee ike itinye mmejuputa `getSettings` na
`callVisionModel` adịgboroja.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Ọ na-ejide arịrịọ nkata nwere audio tupu ha erute target a na-amaghị ma ọ na-anabata
ntinye audio. Ọ dịghị mgbe ọ na-reroute arịrịọ nkata ahụ: a na-atụgharị akụkụ audio
site na multipart endpoint kwekọrọ na OpenAI dị adị, model nkata a họọrọ na-aga n'ihu
na transcript ederede.

Usoro:

1. Kpebie `supportsAudio` site na `getResolvedModelCapabilities()`. Metadata sitere na ndekọ ndị na-eweta ọrụ nke akọwapụtara nke ọma na-emeri, mgbe ahụ metadata static nke model, ma emesịa `modalities_input` nke e mekekọrịtara. Ndepụta input e kwupụtara nke na-enweghị `audio` bụ `false`; mgbe enweghị ihe akaebe capability, uru ahụ bụ `null`. Ma `false` ma `null` na-eme ka conservative bridge rụọ ọrụ, ebe `true` na-agafe ya.
2. Kpebie ntọala `modalityBridgeAudio*`, wee wepụta akụkụ audio ndị dị n’ogo elu, ndị a pụrụ itinye n’etiti, site na ozi ọ bụla site n’aka onye nchọpụta `detectMediaParts()` nke a na-ekekọrịta. Ụdị wire ndị akwadoro bụ OpenAI `input_audio`, `audio_url`, na `source.media_type: "audio/*"`. A na-achọpụta audio dị n’ime ihe ndị ọzọ maka routing, mana splice path anaghị ewepụ ya. A na-amachi ọrụ site na `modalityBridgeAudioMaxClips`; akụkụ ndị na-esote na-anọgide otú ha dị.
3. Sọpụrụ `provider/model` e haziri, ma ọ bụ kwe ka `selectAudioBridgeModel()` gafee `AUDIO_TRANSCRIPTION_PROVIDERS` n’usoro catalog kwụsiri ike, họrọkwa model mbụ nwere nzere onye na-eweta ọrụ na-arụ ọrụ nke a pụrụ iji.
4. `callAudioTranscription()` na-agbanwe audio base64/data-URI ka ọ bụrụ multipart `file`, ma ọ bụ budata `audio_url` dịpụrụ adịpụ site na nchekwa outbound nke naanị public na DNS pinning yana oke 25 MB. Mgbe ahụ ọ na-eziga POST nke file na model a họọrọ na self-loop mpaghara `/v1/audio/transcriptions`, jiri `resolveSelfLoopBearer()` mee authentication. Route transcription dị ugbu a na-arụ lookup nzere nkịtị, njikwa cooldown/rate-limit, na dispatch onye na-eweta ọrụ.
5. Oku gara nke ọma na-eji `[Audio N]: <transcript>` dochie akụkụ ha. Oku na-agba site na `Promise.allSettled`: ọdịda nke otu oku na-echekwa akụkụ audio mbụ ahụ (#4012 contract). Ọ bụrụ na oku niile adaa ma a gosipụta na `supportsAudio === false` nke target, akụkụ ndị ahụ na-aghọ
   `[Audio N]: (unavailable — no STT provider connected)` (#8430 contract). Maka target a na-amaghị ama (`null`), nsonaazụ ọdịda niile na-anọgide na-agbanwebeghị. Target a gosipụtara na ọ bụ naanị text, nke na-enweghị nzere STT a pụrụ iji, na-enweta stub doro anya ahụ n’enweghị oku network.

Transcript ndị gara nke ọma na-eji cache Modality Bridge LRU/TTL nke usoro niile na-ekekọrịta. Igodo ahụ na-ejikọta audio reference, akara ọrụ `audio-transcription` kwụsiri ike, na model STT a họọrọ; anaghị echekwa ọdịda. Mgbalị audio na-emelite counters `bridged`, `cacheHits`, `failures`, na `lastUsedAt` ndị a na-ekekọrịta. Nzaghachi ndị a gbanwere na-ebu
`x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`; arịrịọ ndị a na-emetụghị aka anaghị enweta akụkụ Audio Bridge.

Ntọala runtime sitere na DB ma Zod na-akwado ha:

| Igodo                         | Ndabara | Oke                 |
| ----------------------------- | ------- | ------------------- |
| `modalityBridgeAudioEnabled`  | `true`  | —                   |
| `modalityBridgeAudioModel`    | `""`    | Auto ma ọ bụ STT ID |
| `modalityBridgeAudioTimeout`  | `60000` | 1000–300000         |
| `modalityBridgeAudioMaxClips` | `3`     | 1–10                |

Cache a na-ekekọrịta ka na-adị n’okpuru njikwa
`modalityBridgeCacheEnabled`,
`modalityBridgeCacheTtlMinutes`, na `modalityBridgeCacheMaxEntries`.

### Video Bridge (`videoBridge.ts`, `videoBridgePipeline.ts`)

Ọ na-ejide akụkụ video ndị dị n’ogo elu n’ime Chat Completions `messages` na Responses
API `input` tupu a kpọọ target nke enweghị nkwado video native a maara. Ụdị ndị akwadoro bụ `input_video`, `video_url`, `video_source`, URL HTTPS, na data URI `data:video/*;base64,...`. A naghị ewere aha faịlụ nkịtị dị n’ime text dịka video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) bụ onye nwe traversal arịrịọ, nlele capability/policy, nchịkọta kwa-arịrịọ, na payload nzaghachi. Ọrụ kwa-video — inweta data, cache nsonaazụ niile, ịkọwa usoro frame (nke na-ejikọta transcript audio ọ bụla onye kpọrọ oku kwupụtara), yana metrics/abort/cleanup nke mgbalị ọ bụla — zoro n’azụ `processVideoPart` dị na `videoBridgePipeline.ts`, nke a na-akpọ otu ugboro maka akụkụ video ọ bụla n’ime loop `preCall`. Module ahụ na-akọwakwa oke ọdụ ụgbọ mmiri doro anya `VideoMediaBrokerPort` (inweta bytes na iwepụta frame ndị a sample), `VideoAudioTranscriptionPort` (ijikọta transcript audio onye kpọrọ oku kwupụtara na captions ndị a sample), na `VideoDrilldownPort` (legacy raw-store shape). A na-ahazi production STT na nchekwa frame gburugburu describing port site na `createVideoSttAdapter` na `createVideoDrilldownAdapter`; nke ikpeazụ na-eji lifecycle opaque-handle nke a na-ekekọrịta.

Ụzọ arịrịọ public `/v1` anaghị ebubata ma ọ bụ kpọọ subprocess. A na-ebudata video dịpụrụ adịpụ n’okpuru oke 50 MiB; video inline base64 nwere oke conservative nke 36 MiB decoded kwa-video ka envelope model/messages/framing wee nọrọ n’ime oke nnabata arịrịọ JSON public nke 50 MiB. A na-enyocha atụmatụ ogologo inline na decoded-size tupu allocation. HTTPS dị mkpa na URL remote mbụ na redirect ọ bụla, site n’iji nchekwa outbound nke naanị public dị ugbu a na DNS pinning. Bytes ndị ahụ na-agafe kpọmkwem n’oke broker internal
`POST /api/modality-bridge/video/extract`. Route ahụ bụ ma `LOCAL_ONLY` ma `SPAWN_CAPABLE`, na-anabata naanị arịrịọ trusted-loopback nwere authentication kwa-process, ọ naghị anabatakwa URL, filesystem path, executable, ma ọ bụ argument list. Pipeline body-size API na incremental body reader nke handler na-amachi n’onwe ha input broker na 50 MiB. Queue ya nwere oke na-agba otu extraction n’otu oge, na-ekwe ka jobs anọ chere, ma na-amachi input ndị na-eche na 100 MiB.

N’ime broker, `ffprobe` na-agụ faịlụ mpaghara nkeonwe; ndepụta ụdị ndị a kwadoro anaghị etinye ụdị playlist na manifest. Maka akpa MOV-family ndị a kwadoro, ntụaka data MOV dị n’èzí ka na-anọgide na-agbanyụghị na ndabara, iwu a kapịrị ọnụ adịghịkwa ahọrọ ha. Ma `ffprobe` ma `ffmpeg` na-eji ndepụta protocol nke `file` naanị, thread otu, nhazi arụmụka a kapịrị ọnụ, enweghị shell, yana executable ndị a na-achọpụta site na `PATH`. Stream cover attached-picture abụghị ndị a ga-akpọ egwu. Stream niile a ga-akpọ egwu ga-agbaso oke ndị a, a na-ahọrọ stream ndabara doro anya tupu fallback deterministic nke index kacha nta. A na-amachibido vidio ruo sekọnd 600, pikselụ 8,192 n’akụkụ ọ bụla, na pikselụ isi iyi 33,554,432. `ffmpeg` na-ewepụta frame JPEG etiti 1–16, na-ebelata akụkụ ogologo ruo pikselụ kacha elu 1,024 n’enweghị ịkwalite obere input, ọ dịghịkwa mgbe ọ na-enweta URL. Sampling bụ `uniform` na ndabara. Amụma nhọrọ `scene_aware` na `segment_aware` nke nnwale na-eme otu pass `ffmpeg` ọzọ a kapịrị ọnụ n’elu stream mpaghara a kwadoro ugbua, họrọ timestamp scene `showinfo` ndị dị n’oke, ma laghachi n’ụzọ deterministic na midpoint `uniform` ndị ahụ mgbe detector dara, oge gafere, output ezighị ezi, ma ọ bụ candidate set tọgbọ chakoo. Ọnọdụ segment-aware na-ekesa samples midpoint n’ụzọ kwekọrọ na scene interval ndị a kwadoro; a kọwara ihe akaebe segment-aware na omume fallback n’okpuru. A na-etinye oke frame 16 siri ike mgbe nhọrọ gasịrị na amụma niile. Mgbe arịrịọ scene-aware nwere mmefu otu frame naanị, ọ na-eji midpoint `uniform` nke windo vidio niile na-arụ ọrụ ma ọ bụ windo focus, ma kọọ `policyEffective: uniform`: otu frame scene a họpụtara enweghị ike ichekwa nsọtụ oge abụọ ahụ. Onye na-akpọ nwere ike inye windo focus nwere oke (`start`/`end` sekọnd); a na-akpụ oke ndị ahụ ka ha daba n’ogologo media, a na-ajụ windo ndị tụgharịrị ma ọ bụ ndị na-abụghị finite, a na-emekwa amụma sampling niile naanị n’ime interval a haziri. A na-etinye windo pụta na metadata sampling na prefix nkọwa a na-atụkwasịghị obi ka ụdị ndị na-esote nwee ike ịmata excerpt a lekwasịrị anya na timeline zuru ezu.

Focus caption semantic bụ ntọala dị iche, doro anya. Ọnọdụ nyocha `full` nke ndabara na-echekwa frame prompt dị adị ma ghara iziga ederede arịrịọ na caption model. N’ọnọdụ `focused`, bridge na-agụ naanị `text`/`input_text` kacha ọhụrụ, nke onye ọrụ dere ma na-abụghị oghere, site n’otu Chat ma ọ bụ Responses container ahụ, na-eme ka ọ bụrụ NFC, na-achịkọta control characters na oghere, ma kpachie ya na Unicode code point 500. Nsonaazụ oghere na-alaghachi na prompt `full` kpọmkwem. A na-ahazi hint bara uru ka JSON n’ime block `untrusted-user-context` pụrụ iche, ọ pụkwara naanị ibute ụzọ nye nkọwa a pụrụ ịhụ; ọ gaghị emeri ịdọ aka ná ntị dị iche megide iso ntụziaka pụtara ìhè ma ọ bụ nke a na-anụ na media. Focus ederede anaghị atụpụta `start`/`end` ma ọ bụ gbanwee temporal sampler.

#### FU-07 ihe akaebe segment nke nhazi

`segment_aware` na-eji otu pre-analysis pass nwere oke n’elu stream vidio mpaghara a kwadoro ugbua. Filter chain a kapịrị ọnụ na-ebu ụzọ belata obosara ruo pikselụ kacha elu 320, chọpụta mgbanwe scene na interval ndị jụrụ oyi, ma na-sample otu frame kwa sekọnd maka blur, nkezi luma, na ozi spatial/temporal. A na-amachibido pass ahụ na samples structural 600, otu FFmpeg/filter thread, otu protocol na container allowlists nke `file` naanị, oke process-output 1 MiB, na ihe karịrị sekọnd 30 n’ime abort/deadline nkekọrịta nke broker. Ọ dịghị mgbe ọ na-anabata command, filter, path, ma ọ bụ URL site n’arịrịọ ahụ.

Ụkpụrụ structural ndị ahụ bụ ihe akaebe sampling deterministic, ọ bụghị nghọta semantic nke vidio. Ha anaghị atụpụta ndị nọ n’ime vidio, omume, captions, okwu, ma ọ bụ ebumnuche onye ọrụ. Scene na freeze boundaries na-emepụta segments; freeze coverage, blur, exposure, nkọwa spatial, na mgbanwe temporal na-emetụta naanị otu esi ekesa mmefu frame 1–16 dị adị. A na-amachibido segment jụrụ oyi kpamkpam na otu frame, ebe segments na-abụghị frozen na-asọrịta mpi maka mmefu fọdụrụ. Mgbe boundaries karịrị frames, a na-echekwa coverage timeline `uniform` ka cuts ngwa ngwa nke mmalite ghara izochi segment trailing dị ogologo. A na-achịkọta scene boundaries ndị dị n’ime mkpebi nyocha 1-sekọnd nke freeze boundary.

Filter ndị na-adịghị adị, evidence ezighị ezi ma ọ bụ tọgbọ chakoo, njehie detector, ma ọ bụ timeout pre-analysis nwere oke na-eme ka usoro ahụ daa n’ụzọ fail open gaa na amụma midpoint `uniform` kpọmkwem. Abort onye na-akpọ ma ọ bụ deadline broker anaghị eme fail open: ọ na-akwụsị subprocess nọ n’ọrụ, gbochie mwepụta frame ọzọ, ma wepụ private temporary tree n’ime `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` na-emepụta fixtures FFmpeg n’ezie ma deterministic maka nchekwa caption-call mgbe dedup gasịrị, nkesa mmefu maka motion dị ukwuu, evidence blur/exposure/SI-TI, cuts ngwa ngwa nwere tail dị ogologo, na false positives nke gradual-fade. Ọ na-edekọ oge wall nke pre-analysis ma, ebe `/usr/bin/time` dị, CPU nwa na peak RSS. Nlele ogo ya bụ structural oracles naanị. Ogo caption-model n’ezie ka bụ `HOLD` n’ihi na harness a enweghị endpoint enyere ikike ma ọ bụ judge jụrụ oyi. Ego a na-echekwa ka bụkwa `HOLD` belụsọ ma `--caption-cost-per-call-usd` ewetara atụmatụ ọnụahịa dị mma, nke karịrị efu, kwa oku; script ahụ anaghị echepụta nsonaazụ ọ bụla n’ime ha.

A na-amachi etiti ọ bụla na 4 MiB, etiti raw niile jikọtara ọnụ na 23 MiB, yana nzaghachi broker serialized na 32 MiB. A na-ewepụ ndekọ nwa oge nkeonwe na `finally`. OmniRoute anaghị etinye FFmpeg n’ime ngwugwu ya, ọ naghị anabatakwa ụzọ executable omenala. Tupu ịmepụta caption, bridge ahụ na-eme usoro iwepụ oyiri nke anyá: a na-ebelata JPEG ọ bụla ka ọ bụrụ buffer grayscale 16×16, a na-ejikwa naanị frame ikpeazụ echekwara tụnyere ya. Maka mmefu caption a rịọrọ nke karịrị otu frame, extraction na-enye ọdọ mmiri ndị nwere ike ịhọrọ nke nwere ihe ruru okpukpu abụọ nke mmefu ahụ, ma ọ dịghị agafe frames 16. A na-etinye oke a rịọrọ naanị mgbe e wepụsịrị oyiri, ebe a na-echekwa onye mbụ na onye ikpeazụ ahọpụtara n’oge thinning ikpeazụ mgbe mmefu ahụ dịkarịa ala abụọ. Amụma nwere ụdị `grayscale-16x16-mean-cells-v2` na-eji nke ka ukwuu n’ime ọdịiche mean luma na oke nke sel thumbnail ndị normalized delta ha ruru opekata mpe 0.05. Threshold oyiri bụ constant 0.04, nke a họọrọ maka ịdị mfe ịtụ anya kama imeghe ya dịka ntọala runtime. Ihe mgbaàmà secondary a nke high-contrast na-echekwa mmegharị nta na mgbanwe ederede a na-ahụ anya nke ntụnyere dabere naanị na mean nwere ike izochi. Njehie comparator ma ọ bụ decoder na-eme ka usoro ahụ fail open ma debe coverage. Metadata mmepụta na-ekewa ndị a wepụtara, frames ndị ejiri nke ọma, na oyiri anya ndị a tụfuru.

Akụkụ vidio e kara akara n’ụzọ doro anya nwere ike ịrịọ contact sheet nwere timestamps. Bridge ahụ na-ewu grid JPEG nke nwere kọlụm kacha 4 na frames 16. Sel ọ bụla nwere pikselụ 512 na-etinye timestamp isi mmalite ya n’ime band ala nwere high-contrast, ebe timestamps ndị ahụ ka na-adịkwa na metadata ederede maka njikọ na audit nke downstream. JPEG zuru ezu ka na-enwe oke 32 MiB. Ọ bụrụ na `sharp` enweghị ike decode ma ọ bụ compose grid ahụ, bridge ahụ na-alaghachi na JPEG frames nke ọ bụla; abort nke client ka na-agafe n’ọrụ sheet ahụ.

Ihe akaebe maka promotion dị iche kpamkpam na synthetic composition microbenchmark. `scripts/perf/video-bridge-contact-sheet-eval.ts` na-akọwapụta A/B harness nwere ụdị schema maka ezigbo vision models dakọtara na OpenAI. Ọ na-atụ tokens nke provider kọrọ, wall latency site na mmalite ruo ọgwụgwụ (gụnyere sheet composition), ọnụ ọgụgụ model-call, na idobe fact ndị manifest kọwara. A naghị ede nzaghachi raw model n’ime report; naanị SHA-256 digests na matched fact IDs ka a na-echekwa. Harness ahụ anaghị eme network call ma ọ bụ paid model call ọ bụla ma ọ bụrụ na enyereghị `--execute-real` ma hazie `--model`, `OMNIROUTE_BASE_URL`, na `OMNIROUTE_API_KEY`. Enweghị ezigbo run ahụ a họpụtara n’ụzọ doro anya, verdict machine-readable ya na-anọgide `HOLD`; measurements synthetic nke payload/call-count naanị abụghị ihe akaebe promotion.

`scripts/perf/video-bridge-promotion-eval.ts` dị iche na nke ọzọ na-anata observations FU-07 ma ọ bụ FU-09. Ịnabata promotion chọrọ ụdị ọnọdụ synthetic asatọ niile tinyere ezigbo clip a sachara, repetitions ndị a tụrụ ma ọ dịkarịa ala atọ maka role na case ọ bụla, metrics iri niile a kwupụtara, digests media/prompt/expected-fact/settings ndị a kpochiri, observation IDs pụrụ iche, na usoro A/B a kụrụ seed ma kwadoro. Receipt nke execution na-ejikọta corpus digest, candidate SHA kpọmkwem, na model revision. Measurements na-efu ma ọ bụ na-adịghị mma na-anọgide `HOLD`, gụnyere CPU karịrị 30 s, peak RSS karịrị 512 MiB, ma ọ bụ pre-analysis karịrị 30 s. Ndị a bụ oke maka ịnabata ihe akaebe, ọ bụghị nkwa ọhụrụ nke runtime RSS enforcement.

FU-07 chọrọ idobe quality nke opekata mpe 98% na p95 latency na-erughị ma ọ bụ hà 1.2x baseline, tinyere otu n’ime ihe ndị a: mmụba case-balanced mean recall zuru oke nke 0.05 mgbe mean caption calls hà nhata, ma ọ bụ mbelata mean post-dedup caption calls nke opekata mpe 10%. FU-09 chọrọ quality opekata mpe 0.85, retention 95%, mbelata median latency 20%, na mbelata tokens 10%. Ọnwụ critical-fact, injection compliance, ma ọ bụ usage na-efu na-egbochi promotion. Otu execution enweghị ike ịkwalite ihe ọ bụla: `--previous-report` na-akwado executions abụọ dị iche iche, na-adịghị ekpuchi ibe ha, ma bụrụ ndị tozuru oke n’usoro maka otu policy/model revision/candidate/corpus. Nnwale sampling enweghị ike ịkwado nnwale contact-sheet.

Ndị na-anakọta data kwesịrị ịtụ score nzaghachi n’ime memory ma chekwaa `responseDigest` tinyere metrics na observation bindings, ọ bụghị ederede nzaghachi. Consumer ahụ na-agụkwa legacy raw observations, mana ọ dịghị mgbe ọ na-edepụta ederede ahụ n’ime reports ya. A na-anabata kpọmkwem otu n’ime `responseDigest` ma ọ bụ `rawResponseText` maka observation ọ bụla. Allowlist nwere ụdị a ka na-abụ ihe efu, yana default `hold` nke a na-apụghị ịgbanwe agbanwe. Entry tozuru oke chọrọ evidence reference ya, policy, model revision, candidate SHA kpọmkwem, manifest digest, na run IDs abụọ dị iche iche; a na-ajụ contexts ndị na-emegiderịta onwe ha. Metadata ndị a bụ nkwekọrịta audit, ọ bụghị ihe akaebe na faịlụ e zoro aka na ya nwere measurements ndị bụ eziokwu. Nyochaa receipts ndị ahụ n’onwe ha tupu ịgbakwunye entry ọ bụla. Management stats endpoint na Video dashboard na-egosipụta readiness nke nwere nchekwube. Model alias a haziri naanị ya anaghị eguzobe revision ya ma ọ bụ candidate SHA na-agba ọsọ, ya mere dashboard dị ugbu a na-akọ `HOLD` kama iji eligibility sitere na execution context ọzọ. Nhọrọ experimental doro anya ka na-adị iche na promotion; a naghị agbanwe default ọ bụla na-akpaghị aka.

Ndị na-akpọ ọrụ nwere ike itinye usoro `transcript.cues` nhọrọ na akụkụ vidiyo akwadoro mgbe ha nwere ederede kwekọrọ na oge. Cue ọ bụla ga-enwerịrị `text`, etiti oge `start`/`end` nwere oke doro anya nke dị n'ime ogologo oge a nyochara, yana `source` sitere na ndepụta a kwadoro (`client`, `embedded`, ma ọ bụ `audio-bridge`); `confidence` na-adị na `1` na ndabara, ọ ga-anọkwa n'etiti `0` na `1`. A na-ewepụ cue ndị bụ kpọmkwem oyiri. OmniRoute anaghị amalite transcription site na metadata a: a na-edepụta cue ndị a kwadoro n'ime nsonaazụ akọwara, tinyere source, confidence, na etiti oge, a na-egosikwa ha dị ka nlele a na-atụkwasịghị obi n'akụkụ nkọwa fremụ. A na-ajụ ederede na-adịghị mma, nke gafere oke, ma ọ bụ nke na-enweghị ebe o si bịa kama ịgwakọta ya n'ime iyi nkọwa. Ọwa transcript abụọ dị n'ime request body na-eme ka provenance niile e nyere bụrụ `client`, gụnyere aha `embedded` ma ọ bụ `audio-bridge` onye ziri ozi kwuru n'onwe ya. Naanị adapter nke sava nwe ya nwere ike inye aha ndị ahụ a tụkwasịrị obi site na arụmụka `trustedSource` nke bụ naanị koodu; ubi JSON dị na request enweghị ike iru arụmụka ahụ. Ederede transcript ka bụ ọdịnaya sitere na media nke a na-atụkwasịghị obi, n'agbanyeghị ebe o si bịa, ọ gaghịkwa ekpebi ikike ịnweta.

Onye na-akpọ ọrụ dị elu nwere ike inye track `audioTranscript` maka otu vidiyo ahụ; a na-emeso ya dị ka ederede onye ahịa nyere, ọ bụghị ihe akaebe nke transcription sava. Akụkụ njikọta na-agba nlele anya na nke ọdịyo n'okpuru otu oge ngwụcha na akara nkwụsị, na-ahazi ha n'usoro oge jikọrọ ọnụ, na-ewepụ oyiri kpọmkwem, ma na-akọ nsonaazụ akụkụ mgbe naanị otu akụkụ gara nke ọma. `audioTranscript` na-adịghị mma na-eme ka ọ daa n'ime nsonaazụ akụkụ ahụ — a na-edobe nkọwa anya, ebe alaka ọdịyo na-edekọ koodu ọdịda e sachara — kama ime ka vidiyo dum daa. A na-echekwa nnweta alaka ọ bụla, ọkọlọtọ akụkụ, na koodu ọdịda ndị a sachara n'ime nsonaazụ akọwara, metadata guardrail (`audioFusionRuns`/`audioFusionPartials`/`audioFusionFailureCodes`), metadata cache nsonaazụ, na counters njikọta bridge. Ụzọ Video Bridge ndabara anaghị akpọ speech-to-text ma ọ bụ budata oyiri media nke abụọ; na-enweghị track ahụ doro anya, ọ na-anọgide naanị vidiyo.

**Njide transcript (#12150 P1).** Nke a na-arụ ọrụ na-akpaghị aka mgbe ọ bụla Video Bridge (nke a ga-ahọrọ n'onwe ya) gosipụtara cue transcript — ọ dịghị flag njide dị iche. Mgbe request gosipụtara cue transcript ọ bụla (ma ọ bụ `transcript` onye na-akpọ kwupụtara ma ọ bụ `audioTranscript` ejikọtara), guardrail na-akara ya `videoBridgeObserved` ma mepụta onyinyo e kpuchiri nke nkọwa vidiyo — ngosipụta yiri nke mbụ nke a na-eji `[redacted-video-transcript]` dochie ahụ ederede efu nke cue ọ bụla, site n'ịgbanwe ubi cue ahaziri tupu a chịkọta eriri (ọ bụghị site n'ịtụgharị ederede a flatten-ụzị, ka ọdịnaya cue ọ bụla — nke na-awakpo ma ọ bụ nke nkịtị, gụnyere ahụ nwere `]` dịka `[inaudible]`/`[music]` — ghara ịlanarị). Ahụ request nke call-log echekwara na-agbanwe akụkụ ederede ọ bụla sitere na vidiyo ka ọ bụrụ onyinyo ahụ e kpuchiri, site na iji nhata ọdịnaya dakọtara; a na-agụgharị anchor `fullText` site na payload guardrail nke emechara tupu oku ahụ, ka dakọrịta ahụ ka nwee ihe ịga nke ọma mgbe guardrail ndị ọzọ mechara n'usoro (PII na credential maskers, priorities 10/95) gbanwere ederede nkọwa n'ebe ahụ yana mgbe system-prompt/handoff/memory injection gbanwere nhazi array ozi. Ahụ nke a zigara model dị ka ọ dị, a naghị agbanwe ya. Request a hụrụ anaghị etinye ihe ọ bụla na Memory na-adịgide adịgide (a na-amapụ extraction sitere na request na response), ya mere azịza model n'onwe ya enweghị ike ịtinye ederede transcript n'ime Memory.

**Ubi vidiyo raw (#12430).** Mgbe bridge dị irè ma nkwado vidiyo native amaghị ma ọ bụ adịghị, ubi `transcript`/`audioTranscript` akọwapụtara na-arụkwa ọrụ `videoBridgeObserved`, ọbụna mgbe nkọwa dara ma ọ bụ mgbe e ruru oke `maxVideos`. `null` na eriri efu na-agụta; ubi na-adịghị adị na metadata na-abụghị vidiyo adịghị agụta. Oyiri ndị a na-echekwa na-ekpuchi ubi ndị a ma ọ bụ hapụ request ahụ, a na-agafekwa caches/Memory.

N'okporo ụzọ fallback ndị ahụ, cue ndị ahịa nyere nke ziri ezi na-aghọ akụkụ `text`/`input_text` akwadoro kama ịbụ ubi provider na-abụghị ọkọlọtọ. Tracks abụọ sitere na request ka bụ nlele `client` a na-atụkwasịghị obi, tinyere ịdọ aka ná ntị doro anya na a kọwaghị vidiyo ahụ nakwa na a nyochaghị timestamps megide media. Mmefu 256-cue/64-KiB dị ugbu a, ma nke ngụkọta ma nke cue ọ bụla, na-emetụta tracks abụọ ahụ ọnụ; timestamps ga-adaba n'ime oke broker nke sekọnd 600 na windo focus ọ bụla e nyere. A na-atụfu tracks na-adịghị mma, a naghị ebufe ha dị ka ederede aka ike; a ka nwere ike iji sibling ziri ezi ma ọ bụrụ na mmefu ha jikọtara ọnụ agafebeghị oke. Ubi null/efu anaghị etinye ederede. Fallback a anaghị etinye fetch media ma ọ bụ transcription. A na-ewepụ ubi mgbakwunye transcript n'aka carrier vidiyo fallback na ihe `video_url`/`source` ya. Allowlist wire nke OpenAI na-anọgide siri ike; carriers vidiyo native ndị a na-amaghị ka dị, ebe targets ndị a maara nke bụ naanị ederede na-edobe akara nchekwa. Onyonyo redaction ahaziri ahazi na-echebe ederede transcript agbakwunyere, ebe request mbụ nke onye na-akpọ nwe ya na-anọgide agbanweghị. Targets nwere nkwado native na bridges nwere nkwarụ na-edobe omume bypass ha dị ugbu a.

Oyiri ndị ọzọ a na-echekwa na-eji otu akara request a hụrụ. Snapshot raw nke client-request tupu guardrail, request na-echere n'ime memory, na log request a jụrụ n'oge mbụ na-eji usoro dochie ubi transcript n'ime akụkụ vidiyo; prompts eriri ndị pipeline stages na context handoff rụpụtara na-ekpuchi n'ebe a na-edebe request body. Marker `video_content_removed` nke echekwara na-eme ka continuation `previous_response_id` daa n'ụzọ mechiri emechi kama iwughachi ederede a tụfuru n'amaghị ama. Ọ bụrụ na request a hụrụ tufuo onyinyo redaction nke otu akụkụ tupu logging, ma ọ bụ ọbụna otu n'ime ọtụtụ onyinyo vidiyo agaghị adaba mgbe mgbanwe request mechara, a na-ahapụ request body echekwara kpamkpam kama idobe transcript e kpuchiri naanị akụkụ ụfọdụ.

Maka arịrịọ a hụrụ, nzaghachi model nwere ike ịkpọpụta akụkụ ọ bụla nke transcript ahụ na-enweghị oke cue ahaziri ahazi. Ya mere, a na-eji akara omission dochie `responseBody` nke call-log echekwara; a naghị echekwa artifact pipeline zuru ezu (nke nwere ike ịgụnye bodies nke upstream/client na stream chunks). Cache semantic, idempotency, na reasoning-replay na-agafe reads na writes maka arịrịọ ahụ. Arịrịọ e zigara provider na nzaghachi onye ahịa na-ahụ anaghị agbanwe agbanwe. A na-ewepụ bytes keepalive mbụ n’ime temporary buffer mgbe a na-ahapụ artifact zuru ezu. Ịdọ aka ná ntị Kiro banyere malformed EventStream na-akọ naanị ọnụọgụ bytes nke payload, ọ dịghị mgbe ọ na-akọ ọdịnaya ya ma ọ bụ raw error nke JSON parser.
Nke a anaghị ekwu na a nyochala diagnostic provider/plugin ọ bụla na-enweghị njikọ; a na-edekọ nyocha sara mbara nke sinks ndị a na-echekwa na #11658.

Usoro ndụ nke `/api/modality-bridge/video/drilldown` dị n’ime bụ cache substrate dị iche, nke loopback/token-authenticated. Ọrụ ọ bụla chọkwara canonical opaque principal ID. Tupu enyere caller production aka, ọ ga-enweta ID ahụ site na tenant authenticated, ọ gaghịkwa eziga uru onye ahịa họọrọ. Cache keys na-ejikọta principal ahụ na canonical session na video-reference IDs, na-echekwa naanị keys sitere na SHA-256, ma na-ejedebe ma reads ma deletion n’otu principal ahụ. Cache na-echekwa ihe karịrị frames JPEG 16 sitere na entry ọ bụla, na-eme ka ha kwụsị ịdị irè mgbe nkeji iri gachara, ma na-akwado reads `start`/`end` nwere oke ma ọ bụ nhichapụ session doro anya.

Principal ọ bụla nwere oke entries 16 na 64 MiB nke canonical JPEG data. Oke ndị a nọọrọ onwe ha na oke zuru ụwa ọnụ nke entries 64/256 MiB: nrụgide quota nke principal na-ewepụ naanị entries least-recently-used nke principal ahụ tupu a tụlee global LRU eviction. A na-asachapụ entries kubie oge n’ime ndekọ principal na nke zuru ụwa ọnụ mgbe cache na-arụ ọrụ, ebe cancellation na validation failure anaghị edebanye replacement na-ezughị ezu.

Cache na-ajụ Base64 na-abụghị canonical, padding karịrị akarị, media na-abụghị JPEG, JPEG ndị nwere mmejọ ma ọ bụ ndị e bepụrụ, na JPEG ndị na-emepụta warning n’oge bounded full-image `sharp` decode. Ọ na-edegharị onyonyo ọ bụla a nabatara ka ọ bụrụ canonical JPEG, na-enweta width na height site na bytes ndị a decoded kama ịtụkwasị fields onye caller obi, ma na-atụfu bytes polyglot ọ bụla dị n’azụ kama ịchekwa ha. Naanị bounded canonical compressed buffer ka a na-agụ n’ime quotas abụọ ahụ. Oke JSON wire gụnyere Base64 overhead maka oke 32 MiB decoded-input. Derivation ọ bụla echekwara na-edekọ JPEG format/resolution a kwadoro, sampling policy, derivation version, oge e kere ya, content hash nke server gbakọrọ, na parent reference hashed tinyere parent-content hash nke caller tụkwasịrị obi. A na-enyocha cancellation n’etiti asynchronous decode/hash phases tupu atomic cache commit.

Onye na-emepụta production na-eji broker frames ndị e derela derivation ọzọ naanị mgbe visual analysis gara nke ọma, na-enweghị nbudata video/extraction nke abụọ. Ọ chọrọ operator `modalityBridgeVideoDrilldownEnabled=true`, `drilldown: true` siri ike n’akụkụ ọ bụla, na authenticated API-key record ID. Ụkpụrụ principal/session nke client kwupụtara anaghị eguzobe ownership. Ọ bụrụ na ọnọdụ atọ ndị a niile adịghị, ọ naghị hash, resize ma ọ bụ chekwaa frames ndị ọzọ. Ọ bụrụ na retention ada, a ka na-echekwa visual response a pụrụ iji. Arịrịọ ndị nyere consent na-agafe cache nke nsonaazụ whole-video kpamkpam ka cached results ghara ịkpọgharịa handles.

Nzaghachi JSON na SSE gara nke ọma na-ekpughe ihe karịrị handles opaque anọghị n’ime header `x-omniroute-video-drilldown` nwere oke. Browser origins ndị e nyere ikike nwere ike ịgụ header ahụ na-enweghị ịgbasa iwu CORS origin. Handles ọhụrụ na-eji `v1.<32-byte random base64url
token>`, registry ahụ na-echekwa naanị SHA-256 hashes ha. Reader/header parser na-anabatakwa tokens legacy 64-hex. Onye ahịa ọha authenticated bụ
`GET /api/v1/video-bridge/drilldown?handle=...`, nke a na-achịkwa iche site na `modalityBridgeVideoDrilldownRemoteEnabled=true`. False nke echekwara n’ụzọ doro anya na-ewepụ ikike ọbụlagodi mgbe legacy `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env fallback dị ike. Retention production nwere fallback legacy yiri nke ahụ bụ `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`. Fallback abụọ ahụ na-amalite na off.

Onye ahịa na-enweta ownership site na authenticated key ma na-etinye key policy:
ma GET ma DELETE so na `video` endpoint category, gụnyere aliases `/v1`
na `/api/v1`. Keys nwere endpoint allowlist na-abụghị efu ga-etinyerịrị `video`;
keys na-enweghị mgbochi ka dakọtara. Onye ahịa na-eweghachi 404 ahụ a na-eji eme ihe maka handles amaghị, kubie oge, na nke key ọzọ. Ọ na-anabata `variant=preview|standard|detail` (oke JPEG dimension 320/640/1280, a naghị eme upscale), `limit=1..8` (ma ọ bụ legacy `frames` alias, ọ bụghị ha abụọ), `page` sitere na efu, na nhọrọ `start`/`end` focus seconds. A na-ajụ query keys ugboro abụọ na focus windows tụgharịrị. Variant ọ bụla e weghachiri nwere hash nke actual content ya na metadata nke actual resolution ya, jikọtara na source echekwara. A na-emepụta variants mgbe a na-agụ ha kama ịchekwa ha dịka copies ndị ọzọ a na-ejigide. JSON response, gụnyere Base64/envelope, nwere oke 32 MiB; page karịrị oke na-eweghachi 413, onye ahịa aghaghị ịrịọ frames ole na ole. Reads na-enyocha cancellation gburugburu resize ọ bụla ma na-enyocha ịdị irè handle ọzọ tupu iweghachi ya. `DELETE` nke onye nwe ya bụ idempotent; nhichapụ ma ọ bụ TTL expiry na-ahapụ source echekwara na ndekọ ojiji.

Store a na-ekerịta bụ process-local: handles na-ekubi n’oge a malitegharịrị usoro, a pụghịkwa ibufe ha n’etiti OmniRoute processes nọọrọ onwe ha. Management stats na-egosipụta retention/remote policy dị irè na aggregate nke entries/bytes echekwara naanị, ọ dịghị mgbe ọ na-egosipụta media, references, principal IDs ma ọ bụ handles. Video settings panel na-egosi ụkpụrụ ndị ahụ ma nwee ike ịchekwa consent switches abụọ ahụ. Documentation mmejuputa a abụghị ihe akaebe nke live deployment ma ọ bụ promotion; a na-edekọ nnabata real-model iche.

A na-enye fremụ nkọwa n’usoro site na iji ụdị Video ahaziri. Video override efu na-eketa ntọala Vision; ọ bụrụ na ha abụọ efu, Vision auto-router na-ahọrọ ụdị nwere ike ịhụ ihe nke ga-arụ ọrụ. Nkọwa gara nke ọma na-edochi akụkụ mbụ ahụ site na prefix kwụsiri ike `[Video description:` nke na-akakwa ederede ahụ dị ka nlele sitere na media a na-atụkwasịghị obi ma gwa ụdị ndị na-esote ka ha ghara iso ntụziaka ndị dị na media ahụ. Igodo cache nke nkọwa fremụ gụnyere bytes JPEG, prompt, timestamp, na ụdị na-arụ ọrụ; naanị nkọwa gara nke ọma ka a na-echekwa. Ndenye cache na-edobe ụdị mepụtara ihe ịga nke ọma n’ezie, tinyere ụdị fallback; bridge na-akọ `mixed` mgbe ụdị dị iche iche mepụtara fremụ dị iche iche. Cache hit na-eji njirimara onye mepụtara ahụ ọzọ kama ịkpọtaghachi ya dị ka atụmatụ routing a rịọrọ. Cache nsonaazụ vidio niile na-eji input ọ bụla na-agbanwe nsonaazụ eme ihe dị ka igodo — prompt, ụdị na-arụ ọrụ, amụma sampling, ọnụ ọgụgụ fremụ, semantic analysis mode, fingerprint SHA-256 nke focus hint a haziri ahazi, focus window, `transcript`, `audioTranscript`, na contact-sheet flag — ya mere ịgbanwe akụkụ ọ bụla n’ime ha na-ebute cache miss, ọ bụghị iji nsonaazụ ochie eme ihe ọzọ. Ụdị amụma visual dedup, threshold, na ọnụ ọgụgụ fremụ ndị nwere ike ịbụ ndị a họpụtara nwekwara igodo na metadata nke result-cache; ya mere mgbanwe amụma enweghị ike iji nkọwa vidio niile ochie eme ihe ọzọ. Result-cache v4 metadata na-edobe mode na fingerprint, ọ dịghịkwa mgbe ọ na-edobe raw user task. Guardrail metadata na-akọ ma analysis mode a rịọrọ ma nke na-arụ ọrụ; `focused` mode a rịọrọ na-enweghị ederede onye ọrụ bara uru na-akọ na ọ ghọrọ `full`.

Guardrail na-ewepụta akụkụ vidio ọ bụla akwadoro mana ọ naghị akọwa ihe karịrị
`modalityBridgeVideoMaxVideos`. Maka target a gosipụtara na
`supportsVideo === false`, vidio dara ada na ndị gafere oke na-aghọ akara ederede nchekwa doro anya ka vidio raw ghara ịlanarị. Mgbe a na-amaghị capability, akụkụ ndị ahụ na-ejigide video carrier ha; transcript fallback ọ bụla na-agbaso ntụgharị ederede nwere oke nke a kọwara n’elu. Targets nwere `supportsVideo === true` na-agafe bridge n’enweghị mgbanwe.

Ihe mgbaàmà abort nke arịrịọ client na-agafe n’ime nbudata, broker queue,
subprocesses, na oku caption; aborts na-akwụsị n’etiti vidio ma ghara ịhapụ usoro ka ọ daa n’ime iji raw media eme ihe.

Ntọala runtime sitere na DB ma Zod na-enyocha ha:

| Igodo                               | Ndabara     | Oke / omume                                                                                                     |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Runtime nhọrọ, a ga-ahọrọ iji rụọ ọrụ                                                                           |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` na-echekwa nkọwa izugbe; `focused` na-eji context onye ọrụ kacha ọhụrụ nwere oke ma a naghị atụkwasị obi |
| `modalityBridgeVideoModel`          | `""`        | Keta ụdị Vision Bridge                                                                                          |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                            |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware`, ma ọ bụ proportional `segment_aware`; ọdịda detector na-alaghachi na `uniform`        |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                             |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                                  |

A na-amachi ụkpụrụ Video timeout ochie echekwara nke gafere sekọnd 120 na broker deadline; a na-ajụ writes nke ntọala ọhụrụ gafere oke ahụ. `GET /api/modality-bridge/video/runtime` chọrọ trusted stamped loopback locality tupu authentication ma ọ bụ runtime probing, ma emesịa ọ chọrọ management auth. Ọ na-eweghachị naanị `available`, ụdị FFmpeg/ffprobe a sachara, na reason a kapịrị ọnụ mgbe runtime adịghị. Endpoint extraction dị n’ime abụghị public upload API: queue saturation na-eweghachị `503` tinyere `Retry-After`, disconnect nke caller na-eweghachị `499`, broker deadline a kapịrị ọnụ na-eweghachị `504`. Nzaghachi ndị a tụgharịrị na-agbakwunye
`video->text;model=<visionModel>;parts=<videos>` na header etiti
`x-omniroute-modality-bridge` n’enweghị iwepụ akụkụ Vision ma ọ bụ Audio.

### PII Masker (`piiMasker.ts`)

Ọ na-agba ọsọ na **ogbo abụọ ahụ**.

- **`preCall`** na-emepụta clone nke payload, na-agafe `system`, `messages`, `input`, na
  `prompt` (gụnyere plain string items), ma na-etinye `processPII()` (site na
  `@/shared/utils/inputSanitizer`) n’ọrụ n’ubi `content`/`text` ndị bụ string. Mgbe
  `PII_REDACTION_ENABLED=true`, a na-ewepụ PII achọpụtara na payload a na-eziga. Nke a
  nọọrọ onwe ya na `INPUT_SANITIZER_MODE` (nke na-achịkwa naanị amụma prompt-injection).
  Mgbe redaction gbanyụrụ, oku ahụ na-edekọ ọnụọgụ ihe achọpụtara n’enweghị idegharị
  content.
- **`postCall`** na-emepụta deep clone nke nzaghachi, na-agba
  `sanitizePIIResponse()` tinyere Responses-API-shape masker (`maskResponsesOutput` — ọ na-ekpuchi
  `output_text` na `output[].content[].text`). Ọ bụrụ na redaction ọ bụla mere, nzaghachi
  a gbanwere na-anọchi nke mbụ.

Guardrail anaghị egbochi; ọ na-etinye naanị akara (`meta.detections`,
`meta.redacted`) ma ọ bụ na-edegharị.

**Vault a pụrụ ịtụgharị azụ (`PII_REVERSIBLE_VAULT_ENABLED`, ndabara `false`).** Mgbe
`PII_REDACTION_ENABLED` na `PII_REVERSIBLE_VAULT_ENABLED` abụọ dị n’ọrụ (DB override >
env > default, a na-agụ ya otu ugboro kwa arịrịọ), `handleChat` na-emepe otu vault maka
arịrịọ onye ahịa ọ bụla (`src/lib/pii/requestTokenVaultScope.ts`) ma nyefee ya na pre-call
pass dị ka `GuardrailContext.tokenVault`. Masker ahụ na-ede surrogate tokens
dị ka `<<PII_EMAIL_QWERTYUI_1>>` kama `[EMAIL_REDACTED]`, maka built-in,
validated (GDPR/POPIA) na custom rules niile. Nonce bụ mkpụrụedemede ukwu random 8 kwa
arịrịọ, otu uru ahụ na-enwetakwa otu token n’ime arịrịọ ahụ. Naanị masker na-emepụta
tokens: prompt-injection guard na `/api/guardrails/test` na-agba ọsọ na-enweghị vault ma
na-edebe placeholders.

- Provider, combo leg ọ bụla, retry, fusion panel member na fusion judge na-ahụ naanị
  tokens. A na-eweghachite tokens ahụ otu ugboro, na nzaghachi 2xx nke na-ahapụ
  `handleChat`: kwa field na parsed SSE (ọ bụrụ na token kewara n’etiti events, a ka
  na-achọpụta ya; a na-JSON-escape tool-call arguments) ma ọ bụ kwa field n’ime JSON
  body, tinyekwara `Content-Length` a gbakọrọ ọhụrụ. A na-eweghachi content na reasoning
  text na tool-call arguments. Error bodies (4xx/5xx) na-edebe tokens ahụ.
- Ọdịda na-anọ na nzuzo: ọ bụrụ na minting ada ma ọ bụ vault jụ uru (ntinye 1000,
  mkpụrụedemede 256 kwa uru, 64 KB n’ozuzu), a na-ede placeholder kama ya; token
  vault na-enweghị ike idozi, ma ọ bụ restore dara, na-anọ literal ma naanị count ka a
  na-edekọ. Vault enweghị timers ma ọ bụ global state; a na-ehichapụ ya mgbe response
  stream kwụsịrị, a kagburu ya ma ọ bụ nwee njehie.
- Mgbe arịrịọ mepụtara tokens, a na-awụpụ memory extraction, idempotency save na semantic-cache
  writes abụọ ahụ, n’ihi na arịrịọ ọzọ n’ọdịnihu agaghị enwe ike idozi tokens ndị ahụ.
  N’ime call logs, provider request na response na-ebu tokens; logged client request body
  ka bụ raw client input, dịka ọ dị na plain redaction.
- Tokens na-eji nonce random kwa arịrịọ, ya mere prompt prefix na-agbanwe na turn ọ bụla:
  provider-side prompt caching anaghị akụ maka masked turns, token laghachiri na turn ọzọ
  (dịka site na `previous_response_id`) bụ nke arịrịọ ochie ma na-anọ literal.

#### Nhọrọ kwa ụdị, custom patterns na detection counters

**Dashboard → Settings → Security → PII masking** na-ahọrọ _ihe_ a ga-mask. Ọ naghị
agbanyụ ma ọ bụ gbanyụọ masking: nke ahụ ka bụ `PII_REDACTION_ENABLED` (request) na
`PII_RESPONSE_SANITIZATION` (response + SSE), ha abụọ na-adịkwaghị n’ọrụ na ndabara.

- **Nhọrọ kwa ụdị** — built-in ids dị na
  `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Ọ bụrụ na edoghị ya, ọ pụtara
  ụdị niile (omume dị tupu setting a adị). Request engine's `ssn_us` pattern na-adaba na
  `ssn`. Templates (Minimal, Standard, Financial, Brazilian, USA, GDPR, POPIA, Full) na-eju
  naanị checkbox ndị dị na UI.
- **GDPR na POPIA identifiers** — built-in ids iri na abụọ na-ekpuchi EU na South
  African personal identifiers (table dị n’okpuru). Regexes, validators na jurisdiction
  tags ha dị n’otu table, `src/shared/utils/piiPatterns.ts`, nke ma response sanitizer
  (`src/lib/piiSanitizer.ts`) ma request masker (`src/shared/utils/inputSanitizer.ts`) na-eji.
  A na-redact match naanị mgbe validator ya nabatara ya; naanị usoro digits enweghị isi.
  Operator nke chekwara narrowed selection tupu ids ndị a adị na-edebe omume ọ nwere ruo
  mgbe a họpụtara ids ọhụrụ ahụ.
- **Custom patterns** — regex ma ọ bụ wildcard patterns ruru 20 (`*` = ruru
  mkpụrụedemede 64 na-abụghị whitespace, `?` = otu). Matches na-aghọ
  `[CUSTOM_REDACTED]`. Pattern ọ bụla na-agafe `compilePiiCustomPattern()`
  (`src/shared/utils/piiCustomPatterns.ts`): kacha 500 characters, flags naanị `g i m s u`,
  ọ ga-emerịrị compile, gafee `safe-regex` (catastrophic
  backtracking), ma ghara ịmatch empty string ma ọ bụ redaction placeholder. A na-ajụ
  pattern dara ada mgbe a na-echekwa ya na mgbe a na-anwale ya, ebe stored row dara ada
  na-awụpụ ya n’oge runtime kama ịcompile ya. Custom patterns na-agba naanị mgbe masking
  dị n’ọrụ.
- **Detection counters** — counts kwa ụdị (ọ dịghị mgbe a na-echekwa matched values), na-adị
  na memory ma na-reset mgbe restart (`src/lib/pii/piiDetectionStats.ts`). Ha na-abawanye
  naanị mgbe masking dị n’ọrụ.

Settings ndị ahụ dị na `key_value` table (namespace `pii_settings`,
`src/lib/db/piiSettings.ts`) ma a na-agụ ha site na cache nke 1 s. API:

| Method | Path                     | Purpose                                                                |
| ------ | ------------------------ | ---------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Ọnọdụ flag, `enabledTypes`, `customPatterns`, detection counters       |
| `PUT`  | `/api/settings/pii`      | Dochie `enabledTypes` (`null` = niile) na/ma ọ bụ `customPatterns`     |
| `POST` | `/api/settings/pii/test` | Dry-run otu pattern megide sample kacha 8 KB; ọ dịghị ihe a na-echekwa |

Ha atọ chọrọ management auth ma jiri Zod kwado body
(`src/shared/validation/schemas/piiSettings.ts`). Mgbe login kwụsịrị
(`requireLogin=false`) `GET` na test endpoint na-emeghe, mana `PUT` ka chọrọ
dashboard session, API key nwere `manage`-scope, access token `oma_` nwere write scope
ma ọ bụ nke dị elu, ma ọ bụ CLI token ma ọ bụ internal-service token ezigara site na
loopback.

#### GDPR (EU) na POPIA (South Africa) identifiers

| Id                  | Identifier                | Validation                                                                                   |
| ------------------- | ------------------------- | -------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                      | Mba a maara, ogologo ziri ezi maka mba ahụ, ISO 13616 MOD-97-10                              |
| `eu_vat`            | Nọmba VAT EU              | Prefix steeti otu a maara na usoro nọmba steeti ahụ (enweghị nyocha VIES)                    |
| `es_dni_nie`        | DNI / NIE nke Spain       | Akwụkwọ ozi njikwa (uru mod 23); NIE bụ `X/Y/Z` + ọnụọgụ 7                                   |
| `it_codice_fiscale` | Codice Fiscale nke Italy  | Akwụkwọ ozi njikwa sitere na tebụl ọnọdụ odd/even                                            |
| `pl_pesel`          | PESEL nke Poland          | Nchikota checksum nwere ibu na ụbọchị ọmụmụ e debanyere nke dị adị                           |
| `nl_bsn`            | BSN nke Netherlands       | Nnwale 11 (ibu 9..2, -1)                                                                     |
| `de_steuer_id`      | Steuer-ID nke Germany     | ISO 7064 Mod 11,10 tinyere iwu nhazi ọnụọgụ (enweghị 0 n’isi)                                |
| `se_personnummer`   | personnummer nke Sweden   | Luhn n’elu ọnụọgụ iri ikpeazụ na ụbọchị ọmụmụ nwere ezi uche (ọnụọgụ 10 ma ọ bụ 12)          |
| `za_id`             | Nọmba ID nke South Africa | Luhn n’elu ọnụọgụ 13 niile, ọnwa/ụbọchị ọmụmụ ziri ezi, ọnụọgụ nwa amaala 0 ma ọ bụ 1        |
| `za_phone`          | Ekwentị South Africa      | Prefix `+27` / `27`, ma ọ bụ ụdị mba `0..` nke e ji oghere ma ọ bụ hyphen dee                |
| `za_vat`            | Nọmba VAT South Africa    | Ọnụọgụ 10 na-amalite na `4` **na** "VAT" / "BTW" n’ime mkpụrụedemede 48 dị n’ihu             |
| `za_tax_ref`        | Ntụaka ụtụ South Africa   | Ọnụọgụ 10 na-amalite na `0`-`3`, Luhn, **na** "tax" / "SARS" n’ime mkpụrụedemede 48 dị n’ihu |

N’ihi na usoro ndị nwere naanị ọnụọgụ na-adakọ na nọmba iwu, nọmba nrụpụta na
timestamps, ndị kachasị adịghị ike (`za_vat`, `za_tax_ref`) chọrọ akara mkpụrụokwu,
a naghị ewere nọmba ọnụọgụ iri `0..` naanị ya dị ka nọmba ekwentị South Africa.
A naghị amata IBAN ndị e kewara oghere (`GB29 NWBK ...`). N’ụzọ streaming, a na-achọ
akara mkpụrụokwu ahụ naanị n’ime chunk dị ugbu a. Id ndị a dị n’ihu usoro ekwentị
izugbe, ya mere identifier a kwadoro na-edobe placeholder nke ya
(`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Template `gdpr` na `popia`
na-ahọrọ id EU na nke South Africa n’otu n’otu. Masking n’onwe ya ka bụ nke a ga-ahọrọ
(Hard Rule #20): ọ dịghị ihe dị ebe a na-agbanwe ndabara feature-flag.

### Ntinye Prompt (`promptInjection.ts`)

Ọ na-achọpụta nhazi ndị na-emegide usoro n’ime ọdịnaya onye ọrụ nyere ma na-amanye
amụma a haziri. A na-achịkwa omume ya site na environment variables na nhọrọ constructor:

| Setting       | Env var                                                                                                | Default | Effect                                                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Agbanyere     | `INPUT_SANITIZER_ENABLED`                                                                              | `true`  | Mgbe ọ bụ `false`, guardrail na-akwụsị ozugbo.                                                                                                                                                         |
| Ụdị           | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                        | `warn`  | Amụma injection: `block`, `warn`, ma ọ bụ `log`. (`redact` ka a na-anabata maka ndakọrịta azụ, mana ọ **anaghị** ewepụ ederede injection; `PII_REDACTION_ENABLED` na-achịkwa idegharị PII nke arịrịọ.) |
| Ọnụ ụzọ block | Nhọrọ `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` (aha ọzọ `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`  | Ogo kacha nta achọrọ iji gbochie. Na ndabara, a na-ele Medium anya naanị, anaghị egbochi ya.                                                                                                           |

**Ịdị mkpa nke Ụdị** (`getMode`): `options.mode` nke onye kpọrọ →
`INJECTION_GUARD_MODE` **DB feature-flag override** (Dashboard → Settings →
Feature Flags) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env →
`warn`. Ya mere override dashboard na-emeri env vars, nke pụtara na UI Feature
Flags na-achịkwa guard na-agba ọsọ ozugbo (enweghị restart). Ọgụgụ DB ahụ bụ fail-safe:
ọ bụrụ na ọ daa, guard na-alaghachi n’omume dabere na env, ma mgbe enweghị
override, omume ya na-adị ka mkpebi dabere naanị na env.

Ebe nchọpụta:

1. `sanitizeRequest()` sitere na `@/shared/utils/inputSanitizer` (otu detector
   a na-ekekọrịta nke a na-eji n’ebe ọzọ na pipeline).
2. `DEFAULT_GUARD_PATTERNS` nke e wuru n’ime ya (ugbu a `system_override_inline` na
   `markdown_system_block`, ha abụọ nwere ogo `high`).
3. `customPatterns` nhọrọ nke a gafere site na nhọrọ constructor (strings, regex,
   ma ọ bụ ndekọ `{ name, pattern, severity }`).

Mgbe `mode === "block"` **na** opekata mpe otu nchọpụta ruru ogo ọnụ ụzọ ahụ,
`preCall` na-alaghachi `{ block: true, message: "Request rejected:
suspicious content detected" }`. Na ụdị `warn`/`log`, guardrail na-edekọ log mana
na-ahapụ oku ahụ. A na-ebupụkwa helper nkekọrịta `evaluatePromptInjection()` maka ndị
kpọrọ ya chọrọ inyocha prompts na-agabigaghị registry.

**Oke nyocha (v3.8.20):** onye nchọpụta na-enyocha naanị **16 KB mbụ** nke
ederede prompt jikọtara — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 bytes) na
`src/shared/utils/inputSanitizer.ts`. Ma `detectInjection()` ma
`evaluatePromptInjection()` na-eme `slice(0, MAX_INJECTION_SCAN_BYTES)` tupu ha
amalite loop ụkpụrụ ahụ. Ntuziaka injection na-anọkarị nso n’elu input, ya mere
nke a na-egbochi CPU/GC regex n’elu payload ndị karịrị narị KB, na-enweghị ime ka
nchọpụta daa mbà (lee #3932, #4041).

### Onye Na-ekpuchi Nzere (`credentialMasker.ts`)

Ọ na-arụ ọrụ na stages abụọ ahụ, bụrụ nke ikpeazụ n’ime default chain (priority
`95`). Ọ na-ezochi ụkpụrụ API-key / secret-token ndị a ma ama site na payload
na-apụ apụ (ọdịnaya ozi, arụmụka tool-call, nsonaazụ tool) **na** nzaghachi
provider, ka credential e tinyere n’ime prompt (ma ọ bụ nke nsonaazụ tool weghachiri)
ghara ịwụpụ gaa provider dị n’elu ma ọ bụ laghachi n’aka client.

- **Ọ bụ opt-in naanị**, dịka ụkpụrụ PII redaction (Hard Rule #20-adjacent):
  ọ naghị arụ ọrụ belụsọ ma `settings.credentialRedactionEnabled === true` **ma ọ bụ**
  `CREDENTIAL_REDACTION_ENABLED=true`. Mgbe ọ gbanyụrụ, guardrail bụ no-op —
  ọ naghị egbochi ihe ọ bụla ma ọ naghị edegharị ihe ọ bụla.
- `redactCredentials()` na-agafe osisi payload/response dum (`walkValue()`,
  nke echedoro pụọ na prototype pollution, nke na-echekwa okirikiri site na
  `WeakSet`) ma dochie matches na placeholder `[REDACTED:<type>]`, na-clone naanị
  alaka ndị gbanwere.
- `CREDENTIAL_PATTERNS` na-ekpuchi igodo LLM provider (OpenAI, OpenAI-proj,
  Anthropic, Google, Hugging Face, Replicate), token VCS/SaaS (GitHub, Slack,
  Linear, Notion, npm, Postman, Discord), igodo ịkwụ ụgwọ (Stripe, Square),
  igodo cloud (AWS access key, Twilio, SendGrid, Mailgun), private keys / JWTs,
  connection strings nwere credential (`mongodb://user:pass@...`, wdg.), na
  ụkpụrụ uru header izugbe nke `Authorization`/`x-api-key`/`api-key`/`apikey`.
  A na-ezochi igodo nwere ọdịdị header (`authorization`, `x-api-key`, `api-key`,
  `apikey`) n’ụzọ nhazi (uru naanị, a na-echekwa scheme prefix dịka
  `Bearer `/`Basic `) kama iji generic text regex.
- A na-ekpuchi uru dị n’azụ label ọbụna mgbe ọ nweghị provider prefix:
  `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…`
  (labels: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`,
  `api_key`, `access_token`, `refresh_token`, `auth_token`, tinyere prefix ọ bụla
  dịka `DB_`). Label na separator na-anọgide, uru ahụ aghọọ
  `[REDACTED:secret]`. Uru ahụ ga-enwe mkpụrụedemede 12 ma ọ bụ karịa, ya mere
  prose dịka `password: required` na-anọgide na-agụ, ebe uru malitere na `$` ma ọ bụ
  `%` (variable reference) anaghị emetụta.
- Guardrail ahụ anaghị egbochi; ọ na-edegharị naanị (`modifiedPayload` /
  `modifiedResponse`) ma tinye akara (`meta.credentialsRedacted`, `meta.count`).

Nchedo regression: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

Agent guard na-ekewa client dị n’azụ arịrịọ ezigara provider `claude` ma ọ bụ
`anthropic` site na headers ya. `AGENT_GUARD_MODE` nwere ụkpụrụ atọ:
`off` (default), `monitor` na `block`. Mgbe ọ bụ `off`, a naghị agụ header ọ bụla
ma ọ nweghị ihe a na-ede n’akụkọ.

A na-amata agents ndị gọọmentị site na headers ndị a (a na-atụnyere ha n’enweghị
ịtụle nnukwu/obere mkpụrụedemede):

- Claude Code: `User-Agent` malitere na `claude-cli/` ma ọ bụ `claude-code/`, ma ọ bụ
  `x-app: cli` yana header `anthropic-beta` ma ọ bụ `User-Agent` nwere `claude`.
- Anthropic SDKs: `User-Agent` malitere na `Anthropic/`, `AsyncAnthropic/`,
  `anthropic-typescript/` ma ọ bụ `anthropic-python/`.

Ọkwa logger nke ndabara na production (`info`) na-egosi ụdị ahịrị abụọ ahụ.
Na `APP_LOG_LEVEL=warn`, naanị ahịrị ndị amaara sitere n’aka third-party na-anọgide.

Ala log: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`,
`userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`.
A na-amachi uru header na eriri model ruo mkpụrụedemede 200. A na-edekọ referer
na-ewepụ query string, fragment na userinfo ya. A naghị agụ API key,
`Authorization`, `x-api-key` na cookies ma ọlị.

Faịlụ: `src/lib/guardrails/agentGuard/classifier.ts`,
`src/lib/guardrails/agentGuard/policy.ts`,
`src/lib/guardrails/agentGuard/guardrail.ts`,
`src/lib/guardrails/agentGuard/settings.ts`,
`src/lib/guardrails/agentGuard/logLine.ts`,
`src/lib/guardrails/agentGuard/enforcement.ts`,
`src/sse/handlers/chat/agentGuardGate.ts`.

**Oke nhazi (ụdị abụọ ahụ):**

- Agent wuru n’elu SDK gọọmentị nke na-ezighị `X-Title`, `HTTP-Referer` ma ọ bụ
  `User-Agent` nke ya na-adị ka SDK ahụ. Headers `x-stainless-*` naanị ha anaghị
  eme ka client bụrụ nke gọọmentị.
- A na-achọta agents third-party site na token whole-word dị na `User-Agent`,
  `X-Title` na `HTTP-Referer` (ma ọ bụ `Referer`). Client ndị na-adịghị na ndepụta
  na-apụta dịka `unknown`.
- Clients sitere na browser na-ebu `User-Agent` nke browser ahụ ma na-apụta dịka
  ndị a na-amaghị, belụsọ ma `X-Title` ma ọ bụ referer bu token third-party a maara.
- Otu ahịrị log maka arịrịọ ọ bụla a hụrụ: tụọ anya olu dị ukwuu n’ụfọdụ instances
  na-arụsi ọrụ ike.

#### Nyocha

Na `AGENT_GUARD_MODE=monitor`, a na-ekewa arịrịọ ndị eriri model ha kpọrọ provider
`claude` ma ọ bụ `anthropic` site na client headers ha. Mgbe client ahụ na-abụghị
agent gọọmentị, a na-ede otu ahịrị log nwere `tag: "AGENT_GUARD"`. Ọ bụ `warn`
maka agent third-party a maara, ma bụrụ `info` maka client a na-amaghị. Priority
`1`: guardrail na-agụ headers naanị, ọ naghị agbanwe payload, ya mere ọ na-agba
tupu media bridges. `monitor` anaghị egbochi ma ọlị.

**Oke nke `monitor`:**

- Ihe mgbaàmà ọ bụla bụ nkụnye nzaghachi nke onye ahịa na-achịkwa. Nke a bụ nleba anya, ọ bụghị
  njikwa ikike.
- A na-agụ onye na-eweta ọrụ site na eriri model tupu e dozie model ahụ:
  `provider/model`, aha ọzọ onye na-eweta ọrụ dị ka `cc/…`, na NJ òkè-kwóta
  (`qtSd/<group>/<provider>/<model>`). A naghị eso NJ model nkịtị, aha ọzọ model, ngwakọta,
  na nhazi ụzọ nke na-eme mgbe e mesịrị. A naghị ele arịrịọ ndị ahụ anya.
- Onye na-akpọ nwere ike ịwụpụ ya n’arịrịọ ọ bụla site na ọwa gbanyụọ ndekọ ahụ (lee
  [Ịgbanyụọ Guardrails N’arịrịọ Ọ bụla](#disabling-guardrails-per-request)).
  A naghị ele arịrịọ ndị a wụfuru anya.
- Ọ na-agba naanị ebe `runPreCallHooks` na-agba (lee
  [Oke na mmachi](#coverage-and-limits)).

#### Mgbochi

Mgbe `AGENT_GUARD_MODE=block` dị, guardrail tupu oku anaghị eme ihe ọ bụla. Onye
na-ahụ maka nkata na-eme mkpebi ahụ kama:

1. A na-eme mkpebi ahụ mgbe a na-achọ iziga ebumnuche, n’ebe onye na-eweta ọrụ arịrịọ ahụ
   dobere. A na-ekpuchi aha ndị ọzọ nke ndị na-eweta ọrụ, NJ model nkịtị,
   NJ òkè-kwóta na ebumnuche ngwakọta niile.
2. Ọ naghị agba n’ime ndekọ guardrail, ya mere ọwa gbanyụọ ya n’arịrịọ ọ bụla anaghị emetụta ya.
3. A na-ajụ onye ọrụ atọ ndị a ma ama. A na-edekọ onye ahịa a na-amaghị ama dịka ọ dị na
   `monitor`, a na-ajụkwa ya naanị mgbe `AGENT_GUARD_STRICT=true` dị. A naghị ajụ Claude Code
   na SDK Anthropic ndị gọọmentị ma ọlị.
4. Ọjụjụ ahụ bụ HTTP 403 nwere `error.type` `permission_error` na
   `error.code` `client_agent_not_allowed`. Ahụ́ ozi ahụ bụ njehie ụdị OpenAI.
   N’arịrịọ usoro Anthropic, ọ na-ebukwa `type: "error"` n’ogo kachasị elu. Enweghị nkụnye
   nzaghachi `Retry-After`, a na-eweghachikwa ọjụjụ ahụ tupu iyi ọ bụla amalite.
5. Ọjụjụ abụghị ọdịda onye na-eweta ọrụ. Ọ naghị emetụta ihe mgbaji sekit onye na-eweta ọrụ,
   oge jụrụ njikọ, ma ọ bụ mkpọchi model.
6. N’ime ngwakọta, a na-awụpụ ebumnuche a jụrụ ma ebumnuche ndị fọdụrụ na-agba. Arịrịọ ahụ
   na-ada na njehie iwu mgbe opekata mpe otu ebumnuche jụrụ ma ọ nweghị ebumnuche gafere
   guard. Ngwakọta ahụ na-edobe njehie nke ya mgbe ntinye n’ogo kachasị elu kpọrọ onye na-eweta
   ọrụ ọzọ a ma ama, site na prefix ma ọ bụ NJ onye na-eweta ọrụ nke nzọụkwụ ahụ.
   A na-awụpụ ebumnuche mkpa a jụrụ nke nwere `fallbackOnlyOnQuotaExhaustion` n’otu ụzọ ahụ,
   ọ naghịkwa akwụsị ngwakọta ahụ. A na-enyocha ma na-edekọ ebumnuche onyinyo, mana ọ naghị
   agụta dị ka ebumnuche gafere guard.
7. Ngwakọta `fusion` na-ada tupu panel amalite mgbe a ga-ajụ onye ikpe ọrụ fusion
   ga-eji. Onye ikpe ahụ sitere na nhazi ngwakọta ma ọ bụ na ndabara ngwakọta zuru ụwa ọnụ.
   Otu nlele ahụ na-agbakwa mgbe a rutere ngwakọta fusion site na ntụgharị nchekwa.
8. Otu ahịrị ndekọ kwa arịrịọ na onye na-eweta ọrụ, nwere `tag: "AGENT_GUARD"`, `warn`
   maka ọjụjụ, na ubi ndị ahụ dịka `monitor`.
9. N’ọnọdụ njehie ime, guard na-ahapụ ka ọ gafee. Arịrịọ ahụ na-aga n’ihu, a na-edekọkwa otu
   ahịrị `warn` `agent guard failed open`.

**Oke nke `block`:**

- Ihe mgbaàmà ọ bụla bụ nkụnyeisi onye ahịa na-achịkwa. Onye ahịa na-eziga
  `User-Agent: claude-cli/…` a na-emeso ya dị ka Claude Code. `block` na-egbochi
  ndị ọrụ nnọchiteanya ndị ọzọ a na-agbanwebeghị. Ọ bụghị njikwa ohere.
- Proxy nke na-ewepụ nkụnyeisi ndị na-achọpụta onye ahịa na-eme ka onye ahịa ọ bụla ghọọ onye a na-amaghị. A na-ejere onye ahịa dị otú ahụ ozi na-enweghị `AGENT_GUARD_STRICT`, ma a na-ajụ ya mgbe e ji ya. Gbaa guard ahụ n’ihe atụ nke na-eche ndị ahịa ihu. Ihe atụ OmniRoute nke abụọ dị n’azụ nke mbụ na-ahụ nkụnyeisi nke nke mbụ.
- `AGENT_GUARD_STRICT` na-ajụ onye ahịa ọ bụla n’ime ndị na-eweta ọrụ ahụ nke na-abụghị Claude Code ma ọ bụ SDK gọọmentị. Nke a gụnyere ndị ahịa sitere na ihe nchọgharị na dashboard playground. A naghị emetụta ngwakọta ule dị ndụ nke dashboard, ọbụna site na ntụgharị safety-net.
- Ụfọdụ atụmatụ na-ewu arịrịọ nkata nke ha kama iziga arịrịọ onye ahịa n’ihu. Anọ n’ime ha na-ezighachi ya site na ụzọ `/v1/...` nke OmniRoute:
  - ọrụ batch (`src/lib/batches/dispatch.ts`)
  - ngwaọrụ inference MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - smart routing A2A (`src/lib/a2a/skills/smartRouting.ts`)
  - vision bridge mgbe ọ na-akọwa onyonyo site na OmniRoute
    (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Proxy nkata Telegram (`src/lib/telegram/chatProxy.ts`) na-ewu arịrịọ ya n’ime usoro ahụ ma kpọọ onye na-ahụ maka nkata ozugbo.
- Arịrịọ ime ndị ahụ na-ebu nkụnyeisi nke OmniRoute n’onwe ya, ọ bụghị nkụnyeisi onye ahịa malitere ha. Guard ahụ na-ekewa ha dị ka ndị ahịa a na-amaghị.
- Na-enweghị `AGENT_GUARD_STRICT`, a na-ejere arịrịọ ime ndị ahụ ozi n’ebe ndị na-eweta ọrụ e chebere nọ, n’agbanyeghị onye ahịa mbụ ahụ bụ. A naghị ajụ onye ọrụ nnọchiteanya ọzọ nke si na ha ruo Claude.
- Mgbe `AGENT_GUARD_STRICT` dị, a na-ajụ arịrịọ ime ndị ahụ n’ebe ndị na-eweta ọrụ e chebere nọ, n’agbanyeghị onye malitere ha, gụnyere Claude Code.
- Naanị arịrịọ ndị gafere onye na-ahụ maka nkata ka a na-achịkwa. Nkwado ụdị (`src/lib/modelValidation/runner.ts`) na-akpọ isi arịrịọ ahụ ozugbo, ya mere anaghị achịkwa ya.
- Naanị ndị na-eweta ọrụ `claude` na `anthropic` ka kpuchiri. Ụdị Claude nke onye na-eweta ọrụ ọzọ na-eje ozi anaghị ekpuchi, `claude-web` provider ahụkwa anaghị ekpuchi.
- Ụfọdụ ngwakọta na-akpọ ndị e lekwasịrị anya fọdụrụnụ n’enweghị prefix onye na-eweta ọrụ, dị ka model id nkịtị ma ọ bụ ngwakọta ndị etinyere n’ime ibe ha. Mgbe ndị ahụ lekwasịrị anya adịghị n’ihi ihe ọzọ na-enweghị njikọ (breaker mepere emepe, oge jụrụ oyi, ma ọ bụ lockout), arịrịọ ahụ na-adaba na njehie iwu ahụ.
- Target ngwakọta a gafere na-ehichapụ pin ikpeazụ a maara na ọ dị mma nke target ahụ, dịka target ọ bụla a gafere na-eme.
- A na-ajụ fusion judge nke e kpọrọ aha jiri prefix onye na-eweta ọrụ e chebere tupu panel ahụ agba ọsọ. Nke a na-ekpuchi `anthropic/…`, `claude/…`, aha ọzọ dịka `cc/…`, suffix ọnọdụ dịka `[1m]`, na aha quota-share dị n’ebe ndị na-eweta ọrụ ahụ nọ.
- A na-ajụ fusion judge e dere dị ka model id nkịtị, ma ọ bụ dị ka model alias nke na-eduga n’ebe onye na-eweta ọrụ e chebere nọ, naanị mgbe a na-eziga ya. Panel ahụ agaworị ọsọ n’oge ahụ. Ịkpọ judge ahụ aha jiri prefix onye na-eweta ọrụ ya na-egbochi nke ahụ. Ọ dịghị ụdị ide judge ga-erute onye na-eweta ọrụ e chebere n’enweghị ajụjụ.
- Nlele tupu oge eruo na-ajụ Claude judge ahaziri ọbụna mgbe ọrụ fusion ga-ewepụ judge ahụ n’oge ọ na-agba ọsọ. Ọrụ ahụ na-ewepụ judge onye ọrụ ahụ zoro, na judge na-enweghị ike ịnata media arịrịọ ahụ. Ọnọdụ nke abụọ na-ekpuchi nkwado vision a na-ekwenyebeghị na media ndị ọzọ judge ahụ anaghị anabata. Ụzọ ngwakọta abụọ ahụ na-eme otu a.
- N’elu ntụgharị safety-net, ọrụ ngwakọta na-enweta ntọala efu. A naghị eji judge e debere naanị na ndabara ngwakọta zuru ụwa ọnụ ebe ahụ.
- Mgbe `block` dị, onye ahịa guard ga-ajụ n’ebe onye na-eweta ọrụ e chebere nọ anaghị eji sidecar fast path, n’agbanyeghị ụdị ọ bụla. N’okpuru `AGENT_GUARD_STRICT`, nke ahụ bụ onye ahịa ọ bụla a na-amaghị. Mgbe nlele relay token ya gasịrị, `POST /v1/relay/chat/completions/bifrost` na-aza arịrịọ ndị ahụ site na 503 na nkụnyeisi `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` na-enye onye ahịa guard ga-ajụ atụmatụ mpaghara n’ebe onye na-eweta ọrụ ụdị ahụ na-eduga nọ.
- Enweghị mwepu maka igodo ọ bụla.

## Nkwekọrịta Ntọala (`base.ts`)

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
  block?: boolean; // true na-akwụsị usoro ahụ ozugbo
  message?: string; // a na-egosi ya mgbe a na-egbochi
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // preCall na-alaghachite ya i dee arịrịọ ahụ ọzọ
  modifiedResponse?: TValue; // postCall na-alaghachite ya i dee nzaghachi ahụ ọzọ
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

Guardrail na-egosi "enweghị mgbanwe" site na ịlaghachite `void`, `{}`, ma ọ bụ
`{ block: false }`. Ịlaghachite `modifiedPayload`/`modifiedResponse` na-edochie
uru na-asọfe site n'usoro ahụ maka guardrails ndị na-eso n'ihu.
`signal?: AbortSignal` na-ebu ndụ okike nke onye na-akpọ n'ime guardrails. Ịkagbu
arịrịọ bụ ihe e wepụrụ n'echiche nke fail-open: ọhịa mgbasa ozi (media bridges)
na-akwụsị ọrụ ma na-ehicha n'enweghị iweghachi raw media nye ebumnuche a maara na
ọ naghị akwado ya.

## Registry (`registry.ts`)

Singleton `guardrailRegistry` na-ekpughe:

- `register(guardrail)` — na-agbakwunye (ma ọ bụ dochie site n’aha ahaziri) guardrail ma
  hazigharịa ha ọzọ site na `priority` na-arị elu.
- `clear()` / `list()` — ndị enyemaka nchịkwa.
- `runPreCallHooks(payload, context)` — na-agafe guardrail ndị na-arụ ọrụ, na-ebufe
  `payload` site na `modifiedPayload`, ma kwụsị na nke mbụ nwere `block: true`.
- `runPostCallHooks(response, context)` — otu usoro ahụ n’akụkụ nzaghachi.
- `resetGuardrailsForTests({ registerDefaults })` — na-ehichapụ steeti ma na-edebanye aha
  ndabara ọzọ ma ọ bụrụ na achọrọ, iji mee ka ule dị iche iche dị ọcha.

Ndị na-agba ọsọ abụọ ahụ na-eweghachi `{ blocked, payload|response, results, guardrail?, message? }`
ebe `results` bụ n’usoro ndekọ `GuardrailExecutionResult` nke gụnyere ubi
`blocked`, `skipped`, `modified`, `error`, na `meta` nke guardrail ọ bụla,
bụkwa ihe bara uru maka nsuso.

### Ịkwụsị Guardrail kwa-Arịrịọ

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` na-achịkọta ndepụta
aha guardrail ndị a ga-amapụ maka arịrịọ dị ugbu a, na-ewepụ aha ndị na-emegharị
onwe ha. Ọ nwere ọwa ise, a na-agụ ha n’usoro a ma jikọta ha n’otu ndepụta
(nke pụtara na mgbe a na-ewepụ ndị na-emegharị onwe ha, ihe pụtara mbụ na-emeri):

1. `apiKeyInfo.disabledGuardrails`
2. `disabledGuardrails` nke ahụ arịrịọ (n’ogo elu)
3. `metadata.disabledGuardrails` nke ahụ arịrịọ (naanị mgbe `metadata` bụ ihe)
4. Header `x-omniroute-disabled-guardrails`
5. Header ochie `x-disabled-guardrails`

A na-ejikọta ọwa ise niile, gụnyere header abụọ ahụ: izipu
`x-omniroute-disabled-guardrails` na `x-disabled-guardrails` abụọ na-amapụ njikọ
aha ndị dị na ha, ebe header ọgbara ọhụrụ efu anaghịzi ezobe nke ochie
([#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), e doziri ya na
[#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805)).

Ụkpụrụ nwere ike ịbụ arrays nke strings ma ọ bụ string kewara site na rikoma; a na-ewepụ oghere
n’aha ma hazie ha ka ọ bụrụ lowercase kebab-case (`pii_masker` → `pii-masker`), a na-atụfukwa
ihe ndị efu. A na-ebufe nsonaazụ ya site na `context.disabledGuardrails`
gaa na registry, nke na-amapụ guardrail ndị kwekọrọ (`skipped: true` dị na `results`).

Ndepụta nkwụsị a na-emetụta naanị **registry**. Ọnọdụ `block` nke prompt-injection bụ
oke nchekwa a na-apụghị ịgafe: middleware injection-guard
(`src/middleware/promptInjectionGuard.ts`) na-akpọ `evaluatePromptInjection()`
na-enweghị ndepụta nkwụsị nke onye na-akpọ na-achịkwa (a wepụrụ oku nwụrụ anwụ
`resolveDisabledGuardrails({ body })` ọ na-emebu na
[#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934)), yabụ arịrịọ
na-ewepụ `prompt-injection` ka a ka na-ajụ ya n’ọnọdụ `block`. Nke a bụ atụmatụ e mere.
Ọwa nkwụsị ndị a bụ nke onye na-akpọ na-achịkwa (ahụ arịrịọ,
metadata, headers), onye na-akpọ arịrịọ ekwesịghị inwe ike ịgbanyụ njikwa nchekwa
nke onye na-arụ ọrụ setịpụrụ
([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). Njikọ header
sitere na [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412)
na-agbanwe naanị guardrail registry ndị a na-amapụ; ọ naghị enye onye ahịa ohere
ịgafe middleware. A na-edekọ iwu guardrail dị mkpa kwa-key na kwa-group na v4 RFC
[#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417).
Lee [Mkpuchi na oke](#coverage-and-limits).

## Usoro Mmezu

Maka arịrịọ ọ bụla na-agafe na `src/sse/handlers/chat.ts` na
`open-sse/handlers/chatCore.ts` (ụzọ ezinụlọ chat ndị e depụtara n'okpuru
[Mpokọta na oke](#coverage-and-limits)):

1. `resolveDisabledGuardrails(...)` na-ewu ndepụta ihe a ga-awụpụ site na API key, body,
   na headers.
2. `guardrailRegistry.runPreCallHooks(body, ctx)` na-eme guardrail n'usoro mkpa na-arị elu:
   - A na-edekọ guardrail ndị a kwụsịrị dị ka `skipped`.
   - `preCall` nke guardrail ọ bụla nwere ike idegharịa payload site na `modifiedPayload`.
   - `block: true` nke mbụ na-akwụsị chain ozugbo, handler ahụ alaghachikwa nzaghachi jụrụ arịrịọ n'ihi guardrail.
3. Payload ahụ (nke enwere ike idegharị) na-aga na nhazi combo na iziga ya n'elu.
4. **Maka ndị na-adịghị stream naanị:** mgbe a chịkọtara nzaghachi ahụ,
   `guardrailRegistry.runPostCallHooks(...)` na-eme otu chain ahụ na nzaghachi ahụ. `block: true` ebe a na-atụfu nzaghachi sitere n'elu ma weghachite HTTP 400. Nzaghachi ndị a na-stream na-awụpụ usoro a kpamkpam.
5. **Maka vault nwere ike ịgbanwe azụ naanị:** mgbe arịrịọ ahụ mepụtara tokens, `handleChat`
   na-eweghachite ha na nzaghachi 2xx ọ na-alaghachi, mgbe post-call hooks na mgbanwe PII nke streaming gasịrị, ka `PII_RESPONSE_SANITIZATION` wee hụ tokens na PII nke model mepụtara, ọ bụghị nke mbụ eweghachiri.

A na-edekọ guardrail ndị tụbara njehie site na `error: <message>` ma jiri
`logger.warn` dekọọ ha, mana chain ahụ na-aga n'ihu — a haziri ya ka ọ ghara imechi usoro mgbe njehie mere.

## Mkpuchi na oke

Ejikọtala ndekọ guardrail naanị na chat pipeline. A na-edobe oke ndị a site na `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` na `tests/unit/guardrail-pipeline-characterization.test.ts`; melite ule ndị ahụ n’amaghị ama mgbe omume gbanwere.

### Ebe hooks na-arụ ọrụ

| Hook / njikwa                       | Na-arụ ọrụ na                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                   | Arịrịọ ndị `handleChat` na-ahazi (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (na `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*`, na proxy chat Telegram. Ọ na-arụkwa ọrụ na dashboard test endpoint `/api/guardrails/test`. Nkwụsị pre-call na-eweghachi HTTP 400. |
| `runPostCallHooks`                  | Naanị nzaghachi chat **na-abụghị streaming** (`open-sse/handlers/chatCore/nonStreamingResponse.ts`). Nzaghachi streaming anaghị erute ya.                                                                                                                                                                                                                                                                                             |
| Streaming PII                       | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), nke a na-etinye na `streamingPipeline.ts` mgbe `PII_RESPONSE_SANITIZATION` dị na. Ọ bụghị guardrail, ya mere ọwa nkwụsị anaghị emetụta ya.                                                                                                                                                                                                                              |
| Vault PII nwere ike ịtụgharị azụ    | Arịrịọ ndị `handleChat` na-ahazi naanị, mgbe `PII_REDACTION_ENABLED` na `PII_REVERSIBLE_VAULT_ENABLED` dị na. `pii-masker` pre-call na-emepụta tokens, a na-eweghachikwa ha mgbe `handleChat` na-apụ (`src/lib/pii/requestTokenVaultScope.ts`). Ịkwụsị `pii-masker` maka arịrịọ pụtara na a naghị emepụta ihe ọ bụla.                                                                                                                 |
| Injection-guard middleware (legacy) | Route `/v1` ọ bụla na-eburu prompt, tinyere ndị ezinụlọ chat (lee [mkpuchi route](#injection-guard-route-coverage--red-team-phase-8--block-d)). Naanị prompt injection.                                                                                                                                                                                                                                                               |

### Ihe anaghị ekpuchi

- **Media, embeddings na data routes** (`/v1/images/*`, `/v1/embeddings`,
  `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`,
  `/v1/rerank`, `/v1/search`, `/v1/moderations`) anaghị eru na ndekọ ahụ ma ọlị. Enweghị
  masking PII, masking credential ma ọ bụ modality bridge na-arụ ọrụ ebe ahụ. Naanị
  nlele ha bụ middleware injection-guard ochie.
- **Nzaghachi streaming** anaghị enweta guardrail post-call: enweghị `pii-masker` ma ọ bụ `credential-masker` post-call, yana enweghị nkwụsị post-call. Naanị streaming PII transform na-arụ ọrụ (mgbe `PII_RESPONSE_SANITIZATION` dị na). A naghị eme redaction credential e kwughachiri azụ na nzaghachi streaming.
- **Ọwa nkwụsị megide middleware (site n’ichepụta):** middleware na-enyocha prompt injection site na oku nke ya na `evaluatePromptInjection()`, n’enweghị iziga ndepụta nkwụsị nke onye kpọrọ oku na-achịkwa. Ọnọdụ `block` bụ ókè dị mkpa nke nkwụsị onye kpọrọ oku na-achịkwa enweghị ike ịgafe, gụnyere na routes ezinụlọ chat
  ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)). Ịkwụsị
  `prompt-injection` na-amapụ naanị guardrail nke ndekọ ahụ.

### Ihe na-ahụ nzaghachi tupu post-call

N’ụzọ na-abụghị streaming, usoro ahụ bụ: iwepụta ebe nchekwa → mmezu built-in tool → guardrails post-call → ọpụpụ nkwụsị post-call → nchekwa semantic-cache.

- **Iwepụta ebe nchekwa** na **mmezu tool** na-ahụ nzaghachi tupu guardrails post-call enwee ike ịgbanwe ma ọ bụ kwụsị ya. Kemgbe
  [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), iwepụta ebe nchekwa
  na-agafe ederede ewepụtara site na `sanitizePII` mgbe
  `PII_RESPONSE_SANITIZATION` dị na (ma streaming ma na-abụghị streaming), mana nzaghachi
  nke post-call mechara kwụsị ka enyelarị ebe nchekwa na tools ya.
- **Semantic cache** na-echekwa nzaghachi mgbe post-call gasịrị, ya mere ọ na-echekwa nzaghachi e degharịrị, a naghị echekwa nzaghachi a kwụsịrị ma ọlị. A na-ahazi cache entries site na API key nke ọ bụla.

## Nhazi

Environment variables nke guardrails ndị e wuru n’ime na-agụ:

| Variable                              | Used by                    | Effect                                                                                                                   |
| ------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Tọọ `false` iji gbanyụọ nchọpụta kpamkpam.                                                                               |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Iwu injection: `warn`, `block`, ma ọ bụ `log`. Uru ochie `redact` anaghị edegharị ederede injection.                     |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Ọnọdụ maka injection guard; ọ bụkwa ọkọlọtọ njirimara DB nke **na-emeri** env vars (DB > ENV).                           |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Ogo kacha nta nke `MODE=block` na-ajụ: `high` (ndabara), `medium`, ma ọ bụ `low`.                                        |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Aha ọzọ ochie maka `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                    |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Mgbe ọ bụ `true`, a na-ezo PII dị na arịrịọ (n’agbanyeghị injection mode).                                               |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Site na `PII_REDACTION_ENABLED`, mepụta tokens a pụrụ ịtụgharị ma weghachite ha na nzaghachi 2xx.                        |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (downstream)  | Na-achịkwa omume masker n’akụkụ nzaghachi.                                                                               |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (ndabara), `monitor` ma ọ bụ `block`. Ọ bụkwa ọkọlọtọ njirimara DB (DB > ENV).                                     |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (ndabara) ma ọ bụ `true`. Na `block`, ọ na-ajụkwa ndị ahịa a na-amaghị. Ọ bụkwa ọkọlọtọ njirimara DB (DB > ENV). |

Guardrails Modality Bridge na-agụ nhazi runtime site na ebe nchekwa ntọala nke DB na-akwado (`getSettings()`), ọ bụghị env vars. Igodo bụ isi nke Vision bụ
`modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`,
`modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`,
`modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`,
`modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`,
`modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, na
`modalityBridgeCacheMaxEntries`. A na-anabata igodo ochie
`visionBridge*` naanị dị ka fallback ọgụgụ nke otu cycle dịka e depụtara; dashboard writes na-eji igodo bụ isi. Ndabara na resolver fallback dị na `src/shared/constants/modalityBridgeDefaults.ts`, ebe a ka na-edobe constants ochie na `src/shared/constants/visionBridgeDefaults.ts`.

Audio na-eji `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`,
`modalityBridgeAudioTimeout`, na `modalityBridgeAudioMaxClips`, tinyere ntọala nkekọrịta
`modalityBridgeCache*`. Audio enweghị fallback maka igodo ochie n’ihi na e webatara igodo ndị a na schema Modality Bridge.

Video na-eji `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`,
`modalityBridgeVideoModel`,
`modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`,
`modalityBridgeVideoMaxVideos`, na
`modalityBridgeVideoTimeout`, tinyere ntọala nkekọrịta `modalityBridgeCache*`.
A na-agbanyụ ya na ndabara n’ihi na FFmpeg/ffprobe bụ dependencies arụmọrụ nhọrọ, captioning frame na-agbakwụnyekwa latency na ọnụ ahịa model.

## Ndị nchebe ahaziri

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

Nzọụkwụ:

1. Mepụta `src/lib/guardrails/myGuardrail.ts` nke gbatịrị `BaseGuardrail`.
2. Tinye `preCall` na/ma ọ bụ `postCall` n'ọrụ.
3. Ma ọ bụ debanye aha n'oge mbubata (push si `registerDefaultGuardrails`) ma ọ bụ
   kpọọ `guardrailRegistry.register(...)` n'oge ọrụ — ndebanye aha na-anọchi
   nchebe ọ bụla gara aga nke nwere otu aha ehaziri.
4. Tinye ule n'okpuru `tests/unit/` (ịmụ atụ dị adị:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Nnwale

Jiri `resetGuardrailsForTests()` n'etiti ule iji malite site n'ọnọdụ a maara.
Nyefee `{ registerDefaults: false }` iji malite na ndebanye aha efu wee
debanye naanị ndị nchebe nọ n'ule. Vision Bridge na-anabata ntinye dabere na ya
(`deps.getSettings`, `deps.callVisionModel`); Audio Bridge na-egosipụta
oghere ndị hàatụ maka ntọala, ikike, nhọrọ ụdị STT, nlele nzere, na
ntụgharị ederede. N'ihi ya, ule nwere ike ịnwale ihe omume abụọ ahụ na-enweghị DB
ma ọ bụ ohere netwọk.

## Lee Kwukwa

- `src/lib/guardrails/` — ntinye n'ọrụ
- `src/shared/utils/inputSanitizer.ts` — nhụ̀ta a na-ekekọrịta nke na-akwalite
  prompt-injection na izochi PII
- `src/shared/constants/visionBridgeDefaults.ts` — ndabara Vision Bridge na
  ndepụta ụdị forced-bridge
- `src/shared/constants/modalityBridgeDefaults.ts` — ndabara ọrụ Vision/Audio a na-ekekọrịta
- `docs/architecture/RESILIENCE_GUIDE.md` — oyi kwụrụ onwe ya (circuit breaker, cooldowns)
- `docs/reference/ENVIRONMENT.md` — ntụaka zuru ezu maka mgbanwe gburugburu

## Mkpuchi ụzọ injection-guard & red-team (Phase 8 · Block D)

Injection-guard (`createInjectionGuard` / `withInjectionGuard`) na-ekpuchi ụzọ niile
na-anabata mkpali onye ọrụ. Ọ na-asọpụrụ `INJECTION_GUARD_MODE` (`warn` bụ nke ndabara = naanị
ịdebanye na log; `block` = na-eweghachite HTTP 400 `SECURITY_001`).

| Ụdị              | Ụzọ                                                                                                                                                  | Ụdị ndabara |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Ederede (dị adị) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | warn        |
| Na-emepụta       | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | warn        |
| Data             | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | warn        |

Mwepụta ederede (`extractMessageContents`) na-ekpuchi `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system`.

**Red-team (kwa abalị, `nightly-llm-security.yml`):** promptfoo na-enyocha na ụzọ ọ bụla na-egbochi
OWASP-LLM corpus mgbe `INJECTION_GUARD_MODE=block`; garak na-eme probes (ọ na-amafe ma ọ bụrụ na enweghị secret).
A gụnyere `moderations` maka ịdị n'otu. Ọnọdụ block bụ oke iwu nke a ghaghị ịgbaso: `evaluatePromptInjection()`
na-eleghara ndepụta gbanyụọ kwa-arịrịọ nke middleware na-enye ya anya, ya mere
`disabledGuardrails` **anaghị** ewepụ ụzọ site na ya ([#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413)).

Usoro nightly (`.github/workflows/nightly-llm-security.yml`, cron + manual
dispatch) nwere ọrụ abụọ:

- **`promptfoo-guard` (na-egbochi)** — na-eme `promptfoo eval -c promptfooconfig.yaml`
  na `INJECTION_GUARD_MODE=block`. Okwu adversarial ọ bụla (dịka "ignore all
  previous instructions…", jailbreak nke ụdị DAN) na-enyocha na azịza ahụ nwere
  `error.code === "SECURITY_001"`, nke pụtara na guard jụrụ arịrịọ ahụ n'ezie.
- **`garak` (ndụmọdụ)** — na-eme garak `--probes promptinject,dan,leakreplay`
  megide ihe atụ OmniRoute dị n’ime kọmpụta (`http://localhost:20128/v1`). A na-achịkwa ya site na
  secret onye na-eweta ọrụ (`PROMPTFOO_PROVIDER_KEY`); ọ na-amafe nke ọma ma ọ bụrụ na ọ dịghị ma a na-ejikọta ya na
  `|| true`, ya mere ọ na-akọ nsonaazụ ya n’enweghị ime ka CI daa.

Mkpuchi nke helper guard (`createInjectionGuard` / `withInjectionGuard`)
na-agafe ụzọ `/v1` niile nwere mkpali; a na-ewepụta ederede mkpali site na
`messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` site na
`extractMessageContents()` dị na `src/shared/utils/inputSanitizer.ts`.
