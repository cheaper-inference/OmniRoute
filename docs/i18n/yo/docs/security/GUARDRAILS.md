# Guardrails (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Orisun otitọ:** `src/lib/guardrails/`

Awọn ọna opopona fi agbara mu aabo, eto imulo, ati awọn iyipada akoonu ni aala laarin OmniRoute ati awọn olupese oke. Oluṣọna kọọkan le ṣayẹwo (ati yiyan kọ, yipada, tabi asọye) awọn ẹru isanwo ibeere (`preCall`) ati awọn idahun ti oke (`postCall`).

Eto naa jẹ** kuna-ìmọ** : ti o ba jẹ pe guardrail jabọ lakoko ṣiṣe, iforukọsilẹ ṣe igbasilẹ aṣiṣe naa ati tẹsiwaju pẹlu iṣọṣọ atẹle dipo ki o kuna ibeere naa. Idinamọ jẹ ipinnu ti o han gbangba (`block: true`), kii ṣe ijamba. Iyatọ kan jẹ ibeere ti a ti parẹ: nigbati `signal` ti olupe ba ti parẹ, ẹṣọ jiju kan kọ ṣiṣe kio dipo ki o fo.

Awọn kio ṣe** kii ṣe** ṣiṣe lori gbogbo ipa ọna tabi gbogbo idahun. Ka [Ibora ati awọn opin](#coverage-and-limits) ṣaaju ki o to dale lori ẹṣọ bi iṣakoso aabo.

## -Itumọ ti ni Guardrails

Iforukọsilẹ n gbe awọn ọna-iṣọ ni aladaaṣe ni aṣẹ pataki lori agbewọle (wo `registry.ts` → `registerDefaultGuardrails()`):

| Ni ayo | Oruko               | Ipele(s)       | Faili                     |
| ------ | ------------------- | -------------- | ------------------------- |
| `1`    | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`    | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`    | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`    | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`   | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`   | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`   | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Isalẹ ayo awọn nọmba ṣiṣe** akọkọ** .

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Awoṣe ipilẹ GLM 5.3 ati `glm-5.3-{low,high,max}` ni metadata `supportsVision:false` registry/spec titọ. Awọn iyatọ Flash GLM 5.3 wa awọn awoṣe iran abinibi. ipa ọna `/v1/messages` Claude Code n wọ inu pq ẹṣọ iṣaju ipe `handleChat` ti a pin** ṣaaju ki o to** Claude-to-OpenAI itumọ; Awọn aworan abajade irinṣẹ `Read` ti o ni ite gbọdọ jẹ apejuwe tabi mu ṣaaju ki itumọ yẹn gbe wọn soke sinu akoonu OpenAI `image_url` (#17069).

Idilọwọ awọn ibeere gbigbe aworan ni ifọkansi** ti kii-iran si dede** ati boya yi gbogbo ibeere pada si awoṣe ti o lagbara iran tabi rọpo awọn ẹya aworan pẹlu awọn apejuwe ọrọ ti a ṣe nipasẹ awoṣe iran atunto ṣaaju ipe oke. Eyi jẹ ki awọn olupese ti ọrọ-ọrọ nikan mu awọn ẹru isanwo multimodal mu ni gbangba.

Sisan:

1. Rekọja ti awoṣe ibi-afẹde ba ti ṣe atilẹyin iran tẹlẹ (ayafi ti o ba han ninu atokọ fi agbara mu afara `isVisionBridgeForcedModel`).
2. Jade awọn ẹya aworan nipasẹ `extractImageParts(messages)` (`visionBridgeHelpers.ts`), eyiti o ṣe aṣoju si** aṣawari media ti iṣọkan** `detectMediaParts()` ni `open-sse/utils/mediaParts.ts` — orisun kanṣoṣo ti otitọ ti o pin pẹlu àlẹmọ ibamu konbo. Iyọkuro ti wa ni idasilẹ si awọn apẹrẹ `replaceImageParts` le splice pada (jade ↔ rọpo adehun): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"`, ati Responses API `input_image`. Awọn aworan ibaramu ti o wa ni inu Claude Code `tool_result.content` ati awọn abajade ohun elo Awọn idahun tun fa jade ati rọpo ni awọn ọna atilẹba wọn; Atọka-nikan ni awọn apẹrẹ jẹ ohun elo asẹ-apapọ ati pe ko ṣe jade. Rekọja ti ko ba ri.
3. Yanju atunto akoko ṣiṣe nipasẹ `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): awọn bọtini eto `modalityBridge*` tuntun ṣẹgun; awọn bọtini `visionBridge*` julọ ku a** ọkan-ọmọ fallback** (windows pada). Rekọja ṣaaju iṣipopada media eyikeyi nigbati afara ba jẹ alaabo.
4. Ọna `auto` ti a ṣe sinu rẹ pinnu pẹlu awọn ofin ti ipa-ọna funrararẹ: wo [Awọn aworan lori ọna `auto` kan](#images-on-an-auto-route).
5. Fun eyikeyi awoṣe miiran, oluyan ipo (`modalityBridgeVisionMode`, wo tabili ni isalẹ) pinnu atunlo la ṣapejuwe. Reroute da `modifiedPayload` pada pẹlu `model` nikan ti o paarọ, pẹlu meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Ṣe apejuwe ipa ọna: awọn aworan fila ni `maxImages`, ṣajọ itọsi ti o mọ iṣẹ-ṣiṣe, kan si kaṣe apejuwe, pe awoṣe iran** ni afiwe** (`Promise.allSettled`), ki o si ta awọn ẹya ọrọ `[Image N]: <description>` ni aaye wọn. Apejuwe ti o kuna n mu `null` jade: aworan aise ti wa ni ipamọ fun awọn ibi-afẹde unknown/vision-capable (#4012), ṣugbọn a** ibi-afẹde taara-ọrọ nikan ti jẹrisi** tabi konbo-iran odo gba stub ọrọ `(unavailable — no vision-capable provider connected)` ti o fojuhan fun gbogbo aworan ti ko ṣe alaye, pẹlu awọn ikuna apa kan ati awọn aworan ti o kọja fila ipe apejuwe (#17069). Konbo ti o kuna gbogbo ti o wa tẹlẹ ṣe apejuwe ipadabọ wa ni aaye (#8430).
7. Pada `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Oluyan ipo (`modalityBridgeVisionMode`)

| Ipo        | Aiyipada | Iwa                                                                                                                                                                                                                                         |
| ---------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔        | Legacy heuristic, untouched (#6640/#7204): awọn awoṣe ti kii ṣe konbo tun pada si awoṣe iran ti o dara julọ ayafi ti awoṣe atilẹba ti ni awọn iwe-ẹri ohun elo (lẹhinna ṣapejuwe); konbo afojusun nigbagbogbo apejuwe.                      |
| `describe` |          | Nigbagbogbo apejuwe — awọn reroute Àkọsílẹ ti wa ni skipped o šee igbọkanle; awọn olumulo ká yàn awoṣe nigbagbogbo idahun.                                                                                                                  |
| `reroute`  |          | Ipa ipa-ọna: oluso-apẹẹrẹ-ẹda-apẹrẹ ti kọja. Ilana ọna-** afojusun** ẹṣọ ẹrí si tun kan — nigbati ko si ibi-afẹde iran lilo, awọn bulọọki afara pẹlu aṣiṣe ti o han kuku ṣe apejuwe tabi fifiranṣẹ awọn aworan aise si ibi-afẹde-ọrọ nikan. |

Awọn ipo ti a fi agbara mu kukuru-yika** ṣaaju ki o to** awọn auto heuristic nṣiṣẹ.

#### Awọn aworan lori ọna `auto` kan

Awọn aworan ti ibeere kan si ọna `auto` ti a ṣe sinu, tabi si inagijẹ ti ọkan, tẹle awọn ofin awọn ibeere ọrọ rẹ tẹle (`src/sse/handlers/chat/autoRouteImages.ts`): awọn akọọlẹ ti bọtini API yọ kuro nibẹ, awọn akọọlẹ ati awoṣe bọtini le lo, `hidePaidModels`, `freeAccessPolicy`, awọn atokọ hihan awoṣe, `excludeTosAvoid` ati iye idiyele ti ipa ọna (`free`, `subscription`, `thrifty`, `cheap` `floor`.

- **Ọna naa ni awoṣe idasilẹ ti o ka awọn aworan** (nigbagbogbo fun `auto/vision`): ibeere naa tọju awọn aworan rẹ ati pe awọn awoṣe wọnyẹn le dahun rẹ, awọn ifẹhinti pẹlu. Fun aworan latọna jijin URL, awọn gbigbe ọna kika Claude-kẹta ati koodu MiniMax ka bi inline-nikan, nitorinaa isubu URL ti o lagbara le dahun. Anthropic ti ara API gba URL.
- **Awọn awoṣe ti ipa ọna ka ọrọ nikan** , bi ni `auto/qwen` pẹlu kan nikan ọrọ-nikan Qwen: a iran awoṣe ti o koja awọn ofin kanna apejuwe awọn aworan, ati awọn idahun ipa ọna. Awoṣe ni `modalityBridgeVisionModel` lọ ni akọkọ nigbati awọn ofin ba gba laaye, lẹhinna awọn awoṣe ni `PREFERRED_IMAGE_DESCRIBERS`, lẹhinna awọn olupese miiran ni aṣẹ ti ipa ọna, ati kẹhin awọn awoṣe miiran ti olupese ti a ṣe akojọ. Lori ipa ọna pẹlu ipele idiyele, awọn awoṣe ọfẹ ati awọn ti ṣiṣe alabapin kan lọ ni kete lẹhin atunto ọkan. Titi di awọn igbiyanju mẹta ti wa ni tan lori awọn awoṣe ati awọn akọọlẹ, ati ọkọọkan duro lori akọọlẹ ti a yan fun rẹ. Olupejuwe ko ni lati baramu ẹka tabi ẹbi ti ipa-ọna.
- **Ko si awoṣe ti a gba laaye ka awọn aworan:** ko si ohun miiran gba wọn. Ibeere naa ko yipada, pẹlu meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

Ipo `describe` ṣe apejuwe awọn aworan paapaa nigba ti ipa-ọna le ka wọn. ipo `reroute`, `visionBridgeRerouteTextOnly` ati aworan inu abajade ọpa kan jẹ ki ọna idahun pẹlu awọn awoṣe iran ti a gba laaye dipo tirẹ. Ọna naa tọju orukọ rẹ, ati pẹlu rẹ awọn akọọlẹ ati awọn igbanilaaye bọtini ni nibẹ. Ni ipo `reroute`, ipa-ọna ti ko si awoṣe iran idasilẹ kọ ibeere naa pẹlu HTTP 400.

#### Ṣe apejuwe yiyan awoṣe (`visionBridgeDescribers.ts`)

Awoṣe ti a tunto (`modalityBridgeVisionModel`, tabi aiyipada) ni a pe ni akọkọ nigbati olupese rẹ ni asopọ ohun elo kan. Nigbati ko ba si, Afara n yan awoṣe funrararẹ: OpenAI ati Anthropic nfunni awọn awoṣe ti a ṣe akojọ fun wọn ni `PREFERRED_IMAGE_DESCRIBERS`, akọkọ ti o kere julọ, ati olupese eyikeyi miiran nfunni ni gbogbo awọn awoṣe iran rẹ. Iwe akọọlẹ OpenAI tabi Anthropic pẹlu iraye si ko si ọkan ninu awọn awoṣe ti a ṣe akojọ ti o funni ni gbogbo awọn awoṣe iran rẹ paapaa. Awọn fireemu fidio tẹle yiyan kanna. A reroute ko, nitori nibẹ ni awoṣe idahun gbogbo ìbéèrè.

Nigbati ipe ba kuna, afara naa gbiyanju awọn awoṣe ti a ṣe akojọ fun olupese yẹn, lẹhinna olupese ti a ṣe akojọ miiran ti o ba ti sopọ, o duro sibẹ: awọn ipe mẹta fun aworan ni pupọ julọ. Awoṣe ti a ṣe akojọ ka bi ikuna lẹhin awọn ipe ti kuna meji ni ọna kan; aworan ti a kọ tabi ibeere ti alabara ti fagile ko ka. Awọn ipe ti bọtini API kan ni opin si diẹ ninu awọn asopọ ka fun bọtini yẹn nikan. Lakoko ti ohun gbogbo ti olupese ti a ṣe akojọ ti kuna, awọn aworan lọ si olupese eyikeyi miiran ti o sopọ. Olupese ti ko nilo akọọlẹ, gẹgẹbi CLI agbegbe, gba aworan nikan ti oniṣẹ ba so pọ tabi ti ko ba si olupese ti a ṣe akojọ ti o sopọ. Asopọ ti bọtini ti kọ ko ka bi asopọ. Awoṣe ti o kuna yoo gba aaye rẹ pada nigbati o ba dahun, tabi iṣẹju marun lẹhinna.

#### Iwọn bọtini API (`visionBridgeKeyScope.ts`)

Nigbati bọtini API olupe naa ba ni ihamọ `allowedConnections`, awọn adagun omi ipin (`allowedQuotas`) tabi awọn awoṣe (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), Afara nikan yan ọna-ọna ati ṣapejuwe awọn awoṣe bọtini le lo, lori awọn asopọ bọtini le lo. Ipe apejuwe lẹhinna nigbagbogbo lọ nipasẹ OmniRoute ara-loop pẹlu akọsori `x-omniroute-self-loop-key-id`, nitorinaa ibeere iwiregbe gbigba fi agbara mu asopọ bọtini yẹn ati ilana awoṣe lẹẹkansi. `enforceApiKeyPolicy()` ṣe ọlá fun akọsori yẹn nikan pẹlu ẹniti o gbe lupu ara-ẹni, nitorinaa o le dín iwọle nikan, ati pe id ti ko yanju jẹ kọ.

Ti ko ba si awoṣe iran ti a gba laaye fun bọtini, a** ifẹsẹmulẹ ọrọ-nikan ibi-afẹde** kọ ibeere aworan ni agbegbe pẹlu HTTP 400 ko o dipo fifi awọn baiti aworan ranṣẹ si oke ti ko lagbara (#17069). Fun awọn ibi-afẹde pẹlu aimọ tabi agbara iran abinibi, ọna apejuwe naa da duro ihuwasi ṣiṣi silẹ iṣaaju rẹ (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Awọn ibeere laisi bọtini, ati awọn bọtini laisi awọn ihamọ wọnyi, le lo gbogbo awoṣe iran. Lori lupu ti ara ẹni, ipe apejuwe ti bọtini eyikeyi ti o fipamọ tun awọn orukọ bọtini naa: o nṣiṣẹ pẹlu awọn eto bọtini ati lilo rẹ ni iye fun bọtini.

#### Oye iṣẹ ṣiṣe ṣapejuwe itọsẹ (`modalityBridgeVisionTaskAware`)

Aiyipada** ooto** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) ṣe afikun ọrọ ti** kẹhin olumulo ifiranṣẹ** (ti a ge si awọn chars 500) si ipilẹ ṣe apejuwe itọka, idari apejuwe si ohun ti olumulo beere gangan (codex-vision-proxy pattern) ati bibeere awoṣe iran lati ṣe igbasilẹ ọrọ ti o han. Pẹlu asia ni pipa — tabi ko si ọrọ olumulo — ipilẹ itọsi ti lo ko yipada.

Ṣapejuwe ibeere ibaramu ti ara ẹni ti OpenAI-ibaramu (`callVisionModelSingle()` in `visionBridgeHelpers.ts`) nigbagbogbo n beere `image_url.detail: "high"` — lainidi, fun gbogbo caller/provider, kii ṣe gated lori eyikeyi ifihan agbara alabara. Apejuwe alaye-kekere degrades OCR deede fun deede iṣẹ-ṣiṣe-kikọ ọrọ ti itara yii n beere fun, nitorinaa ipe apejuwe funrararẹ nigbagbogbo n beere fun alaye giga laibikita iru ipele alaye wo ni ibeere gbigbewọle atilẹba ti a lo. Eyi nikan ni ipa lori ara ibeere apejuwe inu; ko yipada bi OmniRoute ṣe n dari `image_url.detail` ti olupe ti ara rẹ lori ibeere akọkọ — pe aiyipada ni a lo lọtọ, ati fun awọn alabara OpenCode ti a rii nikan, ni `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Ẹka ọna kika waya Anthropic ti ijuwe ara-lupu ko ni aaye `detail` ko si ni ipa nipasẹ boya aiyipada.

#### Ṣe apejuwe fila iṣelọpọ (`modalityBridgeVisionMaxChars`)

| Bọtini                         | Aiyipada | Ibiti o            |
| ------------------------------ | -------- | ------------------ |
| `modalityBridgeVisionMaxChars` | `0`      | `0` tabi 100-50000 |

`0` (aiyipada) tumo si** ko si fila** — apejuwe ti o pada nipasẹ `callVisionModel()` ti kọja nipasẹ aiyipada, titọju ihuwasi ti o wa tẹlẹ. Eyikeyi iye ninu 100-50000 ibiti o ge apejuwe naa pẹlu suffix `…` ṣaaju ki o to spliced pada bi `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` ni `src/lib/guardrails/visionBridge.ts`). Gbe eyi soke fun awọn iṣẹ-ṣiṣe OCR ti o wuwo ni ibi ti awoṣe isale nilo iwe-kikọ ni kikun; kekere ti o si dè àmi lilo lori chatty iran awọn awoṣe. Aaye dasibodu n gbe lori Vision taabu's To ti ni ilọsiwaju nronu (`modality-bridge-max-chars` in `ModalityBridgeVisionTab.tsx`) ati clamps eyikeyi iye laarin 1 ati 99 soke si awọn 100 pakà nigba ti nlọ `0` ti ko boju mu — `0` jẹ iye Zod ti o wulo ni ẹtọ tirẹ (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), kii ṣe aiyipada "ai ṣeto".

#### Ṣe apejuwe kaṣe (`modalityBridge/bridgeCache.ts`)

Ibi iranti LRU + TTL cache fun awọn abajade apejuwe, ilana pinpin jakejado. Bọtini iran naa hashes itọkasi aworan ni tẹlentẹle, itọsi ipilẹ, ati awoṣe afara ti a tunto. Ko pẹlu itọsi ti o mọ iṣẹ-ṣiṣe tabi awoṣe ti o dahun nitootọ, eyiti o le yatọ lẹhin ipadasẹhin, nitorinaa aworan ti ko yipada ti alabara tun firanṣẹ ni titan nigbamii tun lo apejuwe rẹ. Orukọ awoṣe laisi ìpele olupese ti o pinnu si opin irin ajo kan nlo kaṣe pinpin kanna. Awọn apejuwe ti o kuna ko ni ipamọ rara. Eto:

| Bọtini                          | Aiyipada | Ibiti o |
| ------------------------------- | -------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`   | —       |
| `modalityBridgeCacheTtlMinutes` | `60`     | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`    | 10–5000 |

#### Aworan deede isakoṣo latọna jijin (lupu describe/base64 bu)

Nigbati awọn Afara fetches a** latọna jijin** aworan funrararẹ — Anthropic ṣe apejuwe ipe ti ara ẹni ati claude-wire-format base64 iyipada (`ensureBase64ImagesForClaudeWire`), mejeeji nipasẹ `fetchRemoteImageAsDataUri()` ni `visionBridgeHelpers.ts` — abajade data URI ti kọja nipasẹ `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) ṣaaju ki o to fi sii ninu ibeere awoṣe-iran. Awọn aworan ti o tobi ju ti dinku si a** 2048px gun eti** (Ti o baamu fila iwọn OpenAI/Anthropic tẹlẹ ti lo ẹgbẹ olupin), eyiti o ge ikojọpọ bytes/latency laisi iyipada ohun ti awoṣe iran rii. Titunṣe iwọn lilo `sharp`, ti kojọpọ nipasẹ agbewọle agbewọle: lori pẹpẹ nibiti alakomeji abinibi rẹ kuna lati fifuye, `normalizeDataUri()`** kò ju** — o ṣubu pada si a passthrough ti atilẹba awọn baiti, ki awọn describe/base64-conversion ona nigbagbogbo ntọju ṣiṣẹ. Awọn baiti ti kii ṣe aworan (bu ti ko da aworan iyipada pada) tun kọja nipasẹ aibikita. Iṣe deede yii jẹ dopin si awọn aworan awọn afara afara fun ipe ti ara rẹ — kii ṣe loo si isanwo isanwo aise passthrough olupe, ni ibamu pẹlu ilana iyipada-nikan (Lile Ofin #20).

#### Eto eto iṣilọ +

Awọn bọtini `modalityBridge*` tuntun jẹ Zod-fọwọsi ni `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCache*` trio, ati ẹgbẹ `modalityBridgeAudio*` ti afara Audio nlo. Iṣilọ `141_modality_bridge_settings.sql` awọn ẹda ti ogún `visionBridge*` ti o wa tẹlẹ si awọn bọtini tuntun ti o baamu (idempotent, ko tun kọ iye `modalityBridge*` oniṣẹ-ṣeto); awọn bọtini ingan duro gba bi ipadasẹhin kika fun ọmọ idasilẹ kan.

#### akoyawo akọsori + awọn iṣiro

Ṣe apejuwe awọn idahun ti o yipada gbe `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (ti a ṣe nipasẹ `buildModalityBridgeHeader()` ni `modalityBridge/bridgeStats.ts`, ti a tẹ nipasẹ `withModalityBridgeHeader()` ni `src/sse/handlers/chatHelpers.ts`). Awọn ibeere atunṣe gba** rara** akọsori — fifuye isanwo ko fọwọkan ati iyipada awoṣe ti han tẹlẹ ninu aaye `model` ara idahun.

`GET /api/modality-bridge/stats` (auth iṣakoso, ipele kanna bi `GET /api/settings`) da awọn iṣiro inu-iranti fun-modality pada `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` fun `vision`, `audio`, ati `video`. `averageLatencyMs` nlo `latencySamples`, kii ṣe gbogbo awọn igbiyanju, gẹgẹbi iyeida rẹ; isẹ laisi akoko ko ṣe agbejade apẹẹrẹ odo-milli-aaya kan. `bridged` maa wa inagijẹ ibaramu sẹhin fun awọn iyipada aṣeyọri; Awọn igbiyanju ti o kuna ko ṣe alekun rẹ. Awọn atunto atunto lori ilana tun bẹrẹ nipasẹ apẹrẹ (telemetry, kii ṣe iṣiro).

#### Dasibodu iṣeto ni

Oju-iwe dasibodu iyasọtọ jẹ `/dashboard/settings/modality-bridge`. URL-adirẹsi rẹ `Vision`, `Audio`, ati awọn taabu `Video` ṣe itọju awọn paramita ibeere lakoko yiyipada iye `tab`. Taabu Iran ṣe afihan iṣẹ ṣiṣe, ipo, yiyan awoṣe (pẹlu aifọwọyi aifọwọyi), ṣiṣe akiyesi iṣẹ-ṣiṣe, awọn opin timeout/image/description-length/cache to ti ni ilọsiwaju, awọn iṣiro akoko ṣiṣe, ati ibeere ayẹwo ti o ni aabo. Taabu Audio naa tun wa laaye: o ṣafihan imuṣiṣẹ, oluyan awoṣe STT-nikan pẹlu Aifọwọyi, awọn opin timeout/max-clip, awọn iṣiro ohun, ati idanwo apẹẹrẹ `input_audio` kan. Fidio taabu jẹ iṣẹ-ṣiṣe: o ṣe ijabọ ipo akoko asiko FFmpeg/ffprobe — ọkan ninu awọn ipinlẹ UI mẹrin ti o han gbangba enable/model/frame/video/timeout `unknown` lakoko ti iwadii naa wa ni ọkọ ofurufu tabi ko le pari, `restricted` lori agbalejo dasibodu dasibodu ti kii ṣe loopback nibiti iwadii naa ti fo ẹgbẹ-ibara, `unavailable` ni kete ti ṣewadii ati timo sonu, tabi `available` pẹlu awọn ẹya FFmpeg/ffprobe awọn awoṣe) — gbe awọn awoṣe, àlẹmọ ati awoṣe zq ṣafihan awọn iṣiro fidio.

Kaadi Vision Bridge tẹlẹ labẹ awọn eto AI jẹ ọna asopọ ibamu si oju-iwe tuntun; ko tun ni ẹda keji ti fọọmu naa mọ. Awọn Olupese Media tun ṣe asopọ Aworan-si-Ọrọ ati Awọn ṣiṣan iṣẹ-ọrọ-si-Ọrọ si awọn taabu Modality Bridge ti o baamu laisi yiyọ aaye ibi-iṣere Ọrọ-si-ọrọ ti o wa tẹlẹ.

**Gbigba gbigba ti ara ẹni:** nigbati awọn ọna ipe apejuwe nipasẹ OmniRoute's ti ara `/v1` ara-loop (apẹẹrẹ olupese ti kii ṣe boṣewa, tabi awoṣe OpenAI tabi Anthropic ti ko si bọtini ni agbegbe), ibeere-ipin naa firanṣẹ `x-omniroute-admission-bypass: internal` ati pe o jẹri pẹlu ijẹrisi ara-lupu ti o yanju — sentinel agbegbe `sk_omniroute` agbegbe ni ipo agbegbe, tabi `OMNIROUTE_API_KEY` sozkployed bọtini oniṣẹ `ROUTER_API_KEY` #1350 tun le ṣiṣẹ ipe `REQUIRE_API_KEY=true`. Fori naa jẹ ọla fun awọn iwe-ẹri gangan yẹn, nitorinaa awọn alabara ita ko le lo akọsori lati fo gbigba wọle.

Legacy aseku gbe ni `src/shared/constants/visionBridgeDefaults.ts`; awọn aṣiṣe mode/task-aware/cache tuntun ati ipinnu eto n gbe ni `src/shared/constants/modalityBridgeDefaults.ts`. Ọkọ-iṣọ ṣe afihan aṣayan olupilẹṣẹ `deps` ki awọn idanwo le fun irorẹ `getSettings` ati awọn imuṣẹ `callVisionModel`.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Idalọwọduro awọn ibeere iwiregbe ti nso ohun ṣaaju ki wọn de ibi-afẹde kan ti a ko mọ lati gba igbewọle ohun. Ko ṣe atunṣe ibeere iwiregbe rara: awọn ẹya ohun ti wa ni kikọ nipasẹ OpenAI-ibaramu multipart point ti o wa tẹlẹ ati awoṣe iwiregbe ti o yan tẹsiwaju pẹlu awọn iwe afọwọkọ ọrọ.

Sisan:

1. Yanju `supportsAudio` nipasẹ `getResolvedModelCapabilities()`. Awọn bori metadata olupese ti o fojuhan, lẹhinna metadata awoṣe aimi, lẹhinna `modalities_input` muṣiṣẹpọ. Atokọ igbewọle ti a kede laisi `audio` jẹ `false`; ko si ẹri agbara ti o ku `null`. Mejeeji `false` ati `null` mu afara Konsafetifu ṣiṣẹ, lakoko `true` kọja rẹ.
2. Yanju awọn eto `modalityBridgeAudio*` ki o jade awọn ẹya ohun afetigbọ oke-ipele lati gbogbo ifiranṣẹ nipasẹ aṣawari `detectMediaParts()` ti o pin. Awọn apẹrẹ waya ti a ṣe atilẹyin jẹ OpenAI `input_audio`, `audio_url`, ati `source.media_type: "audio/*"`. Olohun ti o ni itẹ-ẹiyẹ jẹ wiwa fun ipa-ọna ṣugbọn ko yọkuro nipasẹ ọna splice. Ise ti wa ni capped nipasẹ `modalityBridgeAudioMaxClips`; nigbamii awọn ẹya duro untouched.
3. Fun ọna `auto` ti a ṣe sinu, tabi inagijẹ ti ọkan, awọn ofin ti ipa-ọna pinnu ẹniti o ṣe atunkọ: wo [Ohun ati fidio lori ọna `auto` kan](#audio-and-video-on-an-auto-route). Fun awoṣe eyikeyi miiran, bu ọla fun `provider/model` ti a tunto, tabi jẹ ki `selectAudioBridgeModel()` rin `AUDIO_TRANSCRIPTION_PROVIDERS` ni aṣẹ katalogi iduroṣinṣin ki o yan awoṣe akọkọ pẹlu ijẹrisi olupese ti nṣiṣe lọwọ lilo.
4. `callAudioTranscription()` ṣe iyipada ohun afetigbọ base64/data-URI si multipart `file`, tabi ṣe igbasilẹ `audio_url` latọna jijin nipasẹ ẹṣọ ti ita gbangba-nikan pẹlu pinning DNS ati 25 MB dè. Lẹhinna o POSTs faili naa ati awoṣe ti o yan si agbegbe `/v1/audio/transcriptions` ara-loop, ti jẹri pẹlu `resolveSelfLoopBearer()`. Ona transcription ti o wa tẹlẹ n ṣe wiwa iwe-ẹri deede, mimu cooldown/rate-limit mu, ati fifiranṣẹ olupese.
5. Awọn ipe ti o ṣaṣeyọri rọpo awọn ẹya wọn pẹlu `[Audio N]: <transcript>`. Awọn ipe nṣiṣẹ pẹlu `Promise.allSettled`: ikuna ẹni kọọkan ṣe itọju apakan ohun atilẹba yẹn (adehun #4012 ). Ti gbogbo ipe ba kuna ati pe ibi-afẹde naa jẹ ẹri `supportsAudio === false`, awọn apakan naa di `[Audio N]: (unavailable — no STT provider connected)` (adehun #8430 ). Fun ibi-afẹde aimọ (`null`), abajade gbogbo-ikuna kan duro laifọwọkan. Ifojusi ọrọ-nikan ti a fihan pẹlu ko si iwe eri STT ti o ṣee ṣe gba stub ti o fojuhan kanna laisi ipinfunni ipe nẹtiwọọki kan.

#### Ohun ati fidio lori ọna `auto`

Igbasilẹ ohun ohun, ijuwe ti awọn fireemu ti fidio kan ati kikọ ohun orin rẹ tẹle awọn ofin kanna gẹgẹbi [awọn aworan lori ọna `auto`](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Ohun ati ohun orin:** awọn awoṣe transcription gba aaye ti awọn awoṣe iwiregbe ti ipa-ọna. Pẹlu awoṣe ni `modalityBridgeAudioModel`, nikan ni ọkan ti a lo, nigbati awọn ofin ba gba laaye; ti a npè ni laisi olupese, o ti lo ni eyikeyi olupese ti o ni o. Akopọ ti a npè ni nibẹ ko lo. Bibẹẹkọ awoṣe kan ti olupese kọọkan ni a gbiyanju, ni aṣẹ ti katalogi; lori ipa ọna pẹlu ipele idiyele, awọn awoṣe ti ko ṣafikun iye owo lọ ni akọkọ. Awoṣe ti o pin orukọ rẹ pẹlu konbo ti o fipamọ ti wa ni fo, ati bẹ naa akọọlẹ kan ti o wa ni pipa. Awoṣe ti o farapamọ nikan lati iwiregbe tun n ṣe igbasilẹ. Titi di awọn igbiyanju mẹta pin `modalityBridgeAudioTimeout`, ati pe ọkọọkan duro lori akọọlẹ ti a yan fun rẹ.
- **Awọn fireemu:** awọn awoṣe ti o ṣe apejuwe awọn aworan ti ipa ọna ṣe apejuwe wọn, ati awoṣe Fidio gba aaye `modalityBridgeVisionModel`.
- **Ko si awoṣe idasilẹ:** Ko si ohun miiran ti o gba ohun tabi fidio naa, bi nigbati ko si olupese ti o sopọ fun rẹ.

Awọn iwe afọwọkọ ti aṣeyọri lo LRU/TTL Modality Bridge jakejado ilana. Bọtini naa darapọ itọkasi ohun, aami iṣiṣẹ `audio-transcription` iduroṣinṣin, ati awoṣe STT ti a yan; Awọn ikuna ko ni ipamọ rara. Awọn igbiyanju ohun afetigbọ ṣe imudojuiwọn `bridged` pinpin, `cacheHits`, `failures`, ati awọn iṣiro `lastUsedAt`. Awọn idahun ti o yipada gbe `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`, pẹlu awoṣe ti o kọwe (`mixed` nigbati diẹ ẹ sii ju ọkan lọ); untouched ibeere ko gba ohun Audio Bridge apa.

Awọn eto asiko ṣiṣe jẹ atilẹyin DB ati Zod-fọwọsi:

| Bọtini                        | Aiyipada | Ibiti o               |
| ----------------------------- | -------- | --------------------- |
| `modalityBridgeAudioEnabled`  | `true`   | —                     |
| `modalityBridgeAudioModel`    | `""`     | Laifọwọyi tabi STT ID |
| `modalityBridgeAudioTimeout`  | `60000`  | 1000–300000           |
| `modalityBridgeAudioMaxClips` | `3`      | 1–10                  |

Kaṣe ti o pin si wa ni idari nipasẹ `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, ati `modalityBridgeCacheMaxEntries`.

### Afara fidio (`videoBridge.ts`, `videoBridgePipeline.ts`)

Idilọwọ awọn ẹya fidio ipele-oke ni Chat Completions `messages` ati Responses API `input` ṣaaju ibi-afẹde kan laisi atilẹyin fidio abinibi ti a mọ ni a pe. Awọn apẹrẹ ti a ṣe atilẹyin jẹ `input_video`, `video_url`, `video_source`, HTTPS URLs, ati `data:video/*;base64,...` data URIs. Awọn orukọ faili pẹtẹlẹ ninu ọrọ ko ni itọju bi fidio.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) ni wiwa wiwa kakiri, ṣayẹwo capability/policy, akojọpọ-ibeere, ati fifuye esi. Ohun-ini — iṣẹ-fidio kọọkan, kaṣe abajade gbogbo, ti n ṣalaye ilana fireemu kan (eyiti o dapọ eyikeyi olupe-kide iwe afọwọkọ), ati fun igbiyanju metrics/abort/cleanup — ti wa ni pamọ lẹhin `processVideoPart` ni `videoBridgePipeline.ts`, ti a pe ni ẹẹkan fun apakan fidio inu lupu `preCall`. Module yẹn tun ṣe asọye awọn aala ibudo titọ `VideoMediaBrokerPort` (gbigba awọn baiti ati yiyọ awọn fireemu ti a ṣe ayẹwo), `VideoAudioTranscriptionPort` (fifun iwe afọwọkọ ohun olupe kan ti o kede pẹlu awọn akọle ti a ṣapejuwe), ati `VideoDrilldownPort` (apẹrẹ ibi-itaja aise). Gbóògì STT ati idaduro fireemu ti wa ni kq ni ayika ibudo ti n ṣalaye nipasẹ `createVideoSttAdapter` ati `createVideoDrilldownAdapter`; awọn igbehin nlo awọn pín akomo-mu lifecycle.

Ona ibeere `/v1` ti gbogbo eniyan ko gbe wọle tabi pe ilana abẹlẹ kan. Awọn fidio latọna jijin ti wa ni igbasilẹ labẹ 50 MiB dè; awọn fidio base64 inline ni Konsafetifu 36 MiB ti o jẹ iyipada fun fila-fidio ki apoowe model/messages/framing le wa ninu opin gbigba JSON gbogbo eniyan ti 50 MiB. Gigun inline ati awọn iṣiro iwọn-iwọn jẹ ayẹwo ṣaaju ipin. HTTPS nilo lori URL latọna jijin akọkọ ati gbogbo àtúnjúwe, ni lilo ẹṣọ ita gbangba-nikan ti o wa pẹlu fifin DNS. Awọn baiti lẹhinna kọja gangan ti abẹnu alagbata `POST /api/modality-bridge/video/extract`. Ọna yẹn jẹ mejeeji `LOCAL_ONLY` ati `SPAWN_CAPABLE`, gba nikan ilana-ila kan ti o jẹri, ibeere loopback ti o gbẹkẹle, ati pe ko gba URL, ọna ọna faili, ṣiṣe, tabi atokọ ariyanjiyan. Opo gigun ti iwọn ara API ati oluka ara ti olukawe ni ominira fi agbara mu fila titẹ sii alagbata 50 MiB. Ti isinyi ti o ni opin n ṣiṣẹ isediwon kan ni akoko kan, ngbanilaaye awọn iṣẹ isunmọ mẹrin, ati awọn fila ni isunmọtosi igbewọle ni 100 MiB.

Ninu inu alagbata, `ffprobe` ka faili agbegbe ikọkọ; Akojọ iyọọda ọna kika ti o wa titi yọkuro akojọ orin ati awọn ọna kika ifihan. Fun awọn apoti idile MOV ti o gba laaye, awọn itọkasi data MOV ita wa ni alaabo nipasẹ aiyipada, ati pe aṣẹ ti o wa titi ko wọle si wọn. Mejeeji `ffprobe` ati `ffmpeg` lo iwe-funfun `file` -only Ilana, okùn kan, awọn akojọpọ ariyanjiyan ti o wa titi, ko si ikarahun, ati awọn adaṣe ti o yanju lati `PATH`. Awọn ṣiṣan ideri aworan ti o somọ kii ṣe awọn oludije ti o ṣee ṣe. Gbogbo awọn ṣiṣan ti o le mu ṣiṣẹ gbọdọ ni itẹlọrun awọn opin, ati pe ṣiṣan aiyipada ti o fojuhan ni o fẹ ṣaaju idasẹhin-itọka ti o kere julọ ipinnu. Awọn fidio ni opin si awọn aaya 600, awọn piksẹli 8,192 fun iwọn kan, ati awọn piksẹli orisun 33,554,432. awọn ayẹwo FFmpeg 1–16 awọn fireemu JPEG midpoint, awọn iwọn si isalẹ eti gigun si ni pupọ julọ awọn piksẹli 1,024 laisi igbega awọn igbewọle kekere, ati pe ko gba URL rara. Iṣapẹẹrẹ jẹ `uniform` nipasẹ aiyipada. `scene_aware` iyan ati awọn ilana `segment_aware` esiperimenta ṣe afikun FFmpeg ti o wa titi kọja lori ṣiṣan agbegbe ti a fọwọsi tẹlẹ, yan awọn akoko akoko ipo ipo `showinfo`, ki o ṣubu sẹhin ni ipinnu si awọn aaye agbedemeji aṣọ kanna lori ikuna oluwari, akoko ipari, iṣelọpọ aiṣedeede, tabi ṣeto oludije ṣofo. Ipo-mọ apakan pin awọn ayẹwo midpoint ni ibamu si awọn aaye arin iṣẹlẹ ti a fọwọsi; Ẹri-mọ apakan ati ihuwasi isubu jẹ alaye ni isalẹ. Fila 16-fireemu lile ti lo lẹhin yiyan ni gbogbo eto imulo. Nigba ti ibeere ti o mọ ipo kan ba ni isuna-fireemu kan nikan, o nlo agbedemeji aṣọ ile ti fidio kikun ti nṣiṣe lọwọ tabi ferese idojukọ ati awọn ijabọ `policyEffective: uniform`: fireemu ipele ti o yan ẹyọkan ko le ṣetọju awọn opin igba akoko mejeeji. Olupe kan le pese ni yiyan awọn window idojukọ opin (`start`/`end` iṣẹju-aaya); Awọn aala ti wa ni dimọ si iye akoko media, iyipada tabi awọn ferese ti ko ni opin ni a kọ, ati pe gbogbo awọn ilana iṣapẹẹrẹ ni a ṣe nikan ni aarin aarin deede. Ferese ti o yọrisi wa ninu iṣapẹẹrẹ awọn metadata ati ninu ami-iṣapejuwe alaye ti a ko gbẹkẹle nitoribẹẹ awọn awoṣe isale le ṣe iyatọ iyasọtọ ti idojukọ lati akoko kikun.

Idojukọ ifori itumọ jẹ iyatọ, eto ti o fojuhan. Ipo onínọmbà `full` aiyipada ṣe itọju itọsi fireemu ti o wa ati ki o ma ṣe fi ọrọ ranṣẹ siwaju si awoṣe ifori. Ni ipo `focused`, afara naa ka nikan olumulo ti ko ṣofo ni aṣẹ `text`/`input_text` lati inu iwiregbe kanna tabi apoti Awọn idahun, ṣe deede si NFC, awọn ohun kikọ iṣakoso ṣubu ati aaye funfun, ati pe o fi opin si awọn aaye koodu Unicode 500. Abajade ofo kan ṣubu pada si tọ `full` gangan. Ofiri ohun elo ti wa ni serialized bi JSON ni igbẹhin ti ko ni igbẹkẹle-olumulo-ọrọ Àkọsílẹ ati pe o le ṣe pataki awọn alaye akiyesi nikan; ko le fopin si ikilọ lọtọ lodi si awọn ilana atẹle ti o han tabi gbigbọ ni media. Idojukọ ọrọ ko ṣe alaye `start`/`end` tabi yi oluṣayẹwo igba diẹ pada.

#### FU-07 eri apa igbekale

`segment_aware` nlo iwe-iṣaaju iṣaju iṣaju-ipin kan lori ṣiṣan fidio agbegbe ti a fọwọsi tẹlẹ. Ẹwọn àlẹmọ ti o wa titi ni akọkọ awọn iwọn si ni pupọ julọ awọn piksẹli 320 fife, ṣe awari awọn ayipada iṣẹlẹ ati awọn aaye arin tio tutunini, lẹhinna awọn ayẹwo ni fireemu 1 fun iṣẹju kan fun blur, apapọ luma, ati alaye spatial/temporal. Iwe-iwọle naa ni opin si awọn ayẹwo igbekalẹ 600, okun FFmpeg/filter kan, ilana `file` -only kanna ati awọn atokọ gbigba eiyan, didi ilana-jade 1 MiB, ati ni pupọ julọ awọn aaya 30 inu abort/deadline. pinpin alagbata Ko gba aṣẹ kan, àlẹmọ, ọna, tabi URL lati ibeere naa.

Awọn iye igbekalẹ jẹ ẹri iṣapẹẹrẹ ipinnu, kii ṣe oye fidio atunmọ. Wọn ko sọ awọn koko-ọrọ, awọn iṣe, awọn akọle, ọrọ sisọ, tabi ero inu olumulo. Iwoye ati didi awọn aala dagba awọn ipele; didi agbegbe, blur, ifihan, alaye aaye, ati iyipada igba diẹ ni ipa lori bi a ṣe pin eto isuna fireemu 1–16 ti o wa tẹlẹ. Apa ti o tutunini ni kikun ti wa ni capped ni fireemu kan, lakoko ti awọn apakan ti kii ṣe tutunini ti njijadu fun isuna ti o ku. Nigbati awọn aala ba ju awọn fireemu lọ, agbegbe aago akoko aṣọ wa ni idaduro nitoribẹẹ awọn gige ni kutukutu ko le tọju apa itọpa gigun. Awọn aala iwoye laarin ipinnu itupalẹ iṣẹju-aaya 1 ti aala didi ti wa ni idapọ.

Awọn asẹ ti o padanu, ẹri malformed/empty, aṣiṣe aṣawari kan, tabi opin akoko iṣaju iṣaju iṣaju kuna ṣisi si ilana agbedemeji aṣọ ile deede. Olupe ti iṣẹyun tabi akoko ipari ti alagbata ko kuna ni ṣiṣi: o fopin si ilana abẹ-ofurufu, ṣe idiwọ isediwon fireemu nigbamii, ati igi igba diẹ ni ikọkọ ti yọkuro ni `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` n ṣe agbekalẹ awọn imuduro FFmpeg gidi ti ipinnu fun awọn ifowopamọ ipe ifori lẹhin-deup, ipinpin isuna iṣipopada ipon, ẹri blur/exposure/SI-TI, awọn gige iyara pẹlu iru gigun, ati fade-die-die awọn idaniloju eke. O ṣe igbasilẹ akoko ogiri iṣaaju-itupalẹ ati, nibiti `/usr/bin/time` wa, ọmọ CPU ati peak RSS. Awọn sọwedowo didara rẹ jẹ awọn ọrọ igbekalẹ nikan. Didara ifori-awoṣe gidi wa `HOLD` nitori ijanu yii ko ni aaye ipari ti a fun ni aṣẹ tabi adajọ tutunini. Awọn ifowopamọ owo tun wa `HOLD` ayafi ti `--caption-cost-per-call-usd` ba pese idaniloju to fojuhan fun iṣiro ipe kan; awọn akosile kò fabricates boya esi.

Fireemu kọọkan ni opin si 4 MiB, gbogbo awọn fireemu aise papọ si 23 MiB, ati idahun alagbata serialized si 32 MiB. Ilana igba diẹ ikọkọ jẹ yiyọkuro ni `finally`. OmniRoute ko ṣe akopọ FFmpeg ati pe ko gba ọna ṣiṣe ti aṣa. Ṣaaju ifori, afara naa lo iwe-iwọle oju wiwo Konsafetifu: JPEG kọọkan ti dinku si 16 × 16 buffer greyscale ati pe a ṣe afiwe pẹlu fireemu ti o kẹhin nikan. Fun isuna ifori ti a beere loke fireemu kan, isediwon n pese adagun-odo oludibo ti o ni opin ti o to lemeji isuna yẹn ati pe kii ṣe ju awọn fireemu 16 lọ. Fila ti o beere ni a lo nikan lẹhin yiyọkuro, pẹlu awọn oludije akọkọ ati ipari ti o ti fipamọ lakoko tinrin ikẹhin nigbati isuna jẹ o kere ju meji. Ilana `grayscale-16x16-mean-cells-v2` ti ikede naa nlo iwọn ti luma delta ti o tobi ju ati ipin ti awọn sẹẹli eekanna atanpako ti delta deede jẹ o kere ju 0.05. Ibalẹ ẹda ẹda jẹ 0.04 igbagbogbo, ti a yan fun asọtẹlẹ kuku ju ṣiṣafihan bi eto asiko asiko. Ifihan agbara itansan giga keji ṣe itọju iṣipopada kekere ati awọn iyipada ọrọ ti o han ti afiwera-nikan le tọju. Comparator tabi awọn aṣiṣe decoder kuna ṣiṣi silẹ ati tọju agbegbe. Metadata ti o wu jade ni o ya awọn oludije jade, awọn fireemu ti a lo ni aṣeyọri, ati awọn ẹda-iwe wiwo silẹ.

Apa fidio ti o samisi ni gbangba le beere iwe olubasọrọ ti o ni aami akoko kan. Afara naa kọ ni pupọ julọ 4-iwe, 16-fireemu JPEG akoj. Gbogbo sẹẹli 512-pixel n jo akoko tamp orisun rẹ sinu ẹgbẹ isale itansan giga, lakoko ti awọn akoko akoko kanna wa ninu awọn metadata ọrọ-ọrọ fun ajọṣepọ isalẹ ati iṣayẹwo. Awọn pipe JPEG ku ni 32 MiB. Ti `sharp` ko ba le pinnu tabi ṣajọ akoj, afara naa ṣubu pada si awọn fireemu JPEG kọọkan; a ose abort si tun elesin nipasẹ awọn dì isẹ.

Ẹri igbega ti mọọmọ ya sọtọ si microbenchmark ti o ni iṣelọpọ sintetiki. `scripts/perf/video-bridge-contact-sheet-eval.ts` ṣe asọye ijanu A/B ti ẹya-ero fun awọn awoṣe iran ibaramu OpenAI gidi. O ṣe iwọn awọn ami ijabọ olupese, ipari-si-opin ogiri (pẹlu akojọpọ dì), kika ipe awoṣe, ati idaduro otitọ-ifihan. Awọn idahun awoṣe aise ko kọ si ijabọ naa; nikan SHA-256 digests ati ki o baramu o daju IDs ni idaduro. Ijanu ko ṣe nẹtiwọki tabi ipe awoṣe sisan ayafi ti `--execute-real` ti kọja ati `--model`, `OMNIROUTE_BASE_URL`, ati `OMNIROUTE_API_KEY` ti wa ni tunto. Laisi ṣiṣe gidi ti o han gbangba, idajọ ẹrọ-ṣeeka rẹ duro `HOLD`; awọn wiwọn payload/call-count sintetiki nikan kii ṣe ẹri igbega.

`scripts/perf/video-bridge-promotion-eval.ts` lọtọ n gba FU-07 tabi awọn akiyesi FU-09. Gbigbawọle igbega nilo gbogbo awọn iru oju iṣẹlẹ sintetiki mẹjọ pẹlu agekuru gidi ti a sọ di mimọ, o kere ju awọn atunwi iwọn mẹta fun ipa ati ọran, gbogbo awọn metiriki mẹwa ti a kede, awọn didi media/prompt/expected-fact/settings tio tutunini, akiyesi alailẹgbẹ IDs ati ijẹrisi irugbin A/B aṣẹ. Iwe-ẹri ipaniyan naa sopọ mọ idalẹnu koposi, SHA oludije gangan ati atunyẹwo awoṣe. Sonu tabi awọn wiwọn aiṣedeede wa `HOLD`, pẹlu CPU loke 30 s, RSS ti o ga ju 512 MiB tabi iṣaju-itupalẹ loke 30 s. Iwọnyi jẹ awọn bọtini gbigba ẹri-ẹri, kii ṣe iṣeduro imuṣeduro akoko asiko tuntun RSS.

FU-07 nilo o kere ju 98% idaduro didara ati lairi p95 ko ju ipilẹ 1.2x lọ, pẹlu boya 0.05 idiwon ọran-iwọntunwọnsi tumọ si ilọsiwaju iranti ni deede awọn ipe ifori, tabi o kere ju 10% awọn ipe ifori ifẹhinti ti o kere ju. FU-09 nilo o kere ju didara 0.85, 95% idaduro, 20% idinku lairi agbedemeji ati idinku ami ami 10%. Pipadanu otitọ-pataki, ibamu abẹrẹ tabi lilo sonu ṣe idilọwọ igbega. Ipaniyan kan ko le ṣe igbega ohunkohun: `--previous-report` jẹrisi iyatọ meji, ti kii ṣe agbekọja, awọn ipaniyan ti o yẹ ni itẹlera ti policy/model revision/candidate/corpus. kanna Idanwo iṣapẹẹrẹ ko le jẹrisi idanwo-dìẹ kan.

Awọn olugba yẹ ki o ṣe Dimegilio awọn idahun ni iranti ati ṣafipamọ `responseDigest` pẹlu awọn metiriki ati awọn abuda akiyesi, ko dahun ọrọ rara. Olumulo tun ka awọn akiyesi aise julọ julọ ṣugbọn ko ṣe daakọ ti ọrọ sinu awọn ijabọ rẹ. Gangan ọkan ninu `responseDigest` tabi `rawResponseText` ni a gba fun akiyesi kọọkan. Akojọ iyọọda ti ikede jẹ ofo pẹlu aiyipada `hold` aiyipada. Titẹ sii ti o yẹ nilo itọkasi ẹri rẹ, eto imulo, atunyẹwo awoṣe, oludije gangan SHA, didasilẹ han ati ṣiṣe IDs meji pato; rogbodiyan àrà ti wa ni kọ. Awọn metadata wọnyi jẹ iwe adehun iṣayẹwo, kii ṣe ẹri pe faili ti a tọka si ni awọn wiwọn tootọ ninu. Ṣe ayẹwo awọn owo-owo gangan ṣaaju fifi titẹ sii eyikeyi kun. Awọn iṣiro iṣakoso iṣakoso ati dasibodu Fidio ṣafihan imurasilẹ Konsafetifu. Awoṣe ti a tunto inagijẹ nikan ko ṣe agbekalẹ atunyẹwo rẹ tabi oludije nṣiṣẹ SHA, nitorinaa dasibodu lọwọlọwọ n ṣe ijabọ `HOLD` dipo lilo yiyan yiyan lati ipo ipaniyan miiran. Yiyan adanwo ti o han gbangba wa lọtọ si igbega; ko si aiyipada laifọwọyi yi pada.

Awọn olupe le so eto `transcript.cues` yiyan si apakan fidio ti o ni atilẹyin nigbati wọn ti ni ọrọ titọ tẹlẹ. Itọkasi kọọkan gbọdọ gbe `text`, aarin `start`/`end` ti o lopin ninu iye akoko iwadii, ati `source` ti o jẹ funfun (`client`, `embedded`, tabi `audio-bridge`); `confidence` ṣe aipe si `1` ati pe o gbọdọ wa laarin `0` ati `1`. Awọn ifẹnukonu pidánpidán gangan ti ṣubu. OmniRoute ko bẹrẹ transcription lati metadata yii: awọn ifẹsẹmulẹ jẹ daakọ sinu abajade ti a ṣalaye pẹlu orisun, igbẹkẹle, ati aarin, ati pe a ṣe bi awọn akiyesi ti ko ni igbẹkẹle lẹgbẹẹ awọn akọle fireemu. Ti ko wulo, ti ko ni ibiti, tabi ọrọ ti ko ni ẹtọ jẹ kọ dipo ki o dapọ si ṣiṣan akọle. Mejeeji awọn ikanni tiransikiripiti ara ibeere ṣe deedee ti a pese si `client`, pẹlu `embedded` ti ara ẹni ti ara ẹni tabi awọn akole `audio-bridge`. Ohun ti nmu badọgba ti o ni olupin nikan le fi awọn aami ti o gbẹkẹle ṣe nipasẹ koodu-nikan `trustedSource` ariyanjiyan; aaye JSON ti o beere ko le de ọdọ ariyanjiyan yẹn. Ọrọ tiransikiripiti jẹ akoonu ti o jẹri media ti ko ni igbẹkẹle, laibikita idiwo rẹ, ati pe ko gbọdọ pinnu aṣẹ rara.

Olupe to ti ni ilọsiwaju le pese orin `audioTranscript` fun fidio kanna; a ṣe itọju rẹ bi ọrọ ti a pese ni alabara, kii ṣe ẹri ti transcription olupin. Seam fusion nṣiṣẹ wiwo ati awọn akiyesi ohun labẹ akoko ipari kan ati ifihan iṣẹyun, paṣẹ fun wọn lori aago ti o wọpọ, ṣubu awọn ẹda-ẹda deede, ati ijabọ abajade apa kan nigbati ẹgbẹ kan ba ṣaṣeyọri. `audioTranscript` ti ko tọ bajẹ si abajade apa kan — apejuwe wiwo ti wa ni ipamọ ati pe ẹka ohun n ṣe igbasilẹ koodu ikuna ti a sọ di mimọ — dipo ikuna gbogbo fidio naa. Wiwa ti ẹka-ọkọọkan, asia apa kan, ati awọn koodu ikuna ti a sọ di mimọ jẹ titọju ni abajade ti a ṣalaye, ninu metadata guardrail (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), ninu awọn metadata kaṣe abajade, ati ninu awọn iṣiro idapọpọ afara. Ọna Afara Fidio aiyipada ko pe ọrọ-si-ọrọ tabi ṣe igbasilẹ ẹda media keji; laisi orin ti o fojuhan yẹn, o wa ni fidio-nikan.

**Idaduro tiransikiripiti (#12150 P1).** Eyi kan laifọwọyi nigbakugba ti Afara Fidio (iyọkuro funrararẹ) ṣe idawọle iwe afọwọkọ — ko si asia idaduro lọtọ. Nigbati ibeere kan ba ṣe itọka iwe afọwọkọ eyikeyi (olupe kan ti kede `transcript` tabi apọpọ `audioTranscript`), ẹṣọ naa samisi rẹ `videoBridgeObserved` ati pe o ṣe agbejade ojiji ti a tunṣe ti apejuwe fidio — ni itumọ kanna ninu eyiti gbogbo ara ọrọ-ọfẹ ti ifẹnukonu ti rọpo nipasẹ `[redacted-video-transcript]`, ti a ṣe nipasẹ fidipo aaye ti a ti ṣeto ṣaaju ki o to fi okun ti a ṣeto silẹ. ọrọ, nitorinaa ko si akoonu akoonu — ọta tabi lasan, pẹlu awọn ara ti o ni `]` gẹgẹbi `[inaudible]`/`[music]` — le ye). Ara ibeere ipe-ipe ti o duro swaps apakan ọrọ ti o jẹri fidio kọọkan fun ojiji ti a ti tunṣe, ti o baamu nipasẹ imudogba akoonu; awọn oran `fullText` ti wa ni tun-ka lati awọn ti pari ami-ipe guardrail payload, ki awọn baramu si tun aseyori lẹhin nigbamii pq guardrails (awọn PII ati ẹrí maskers, ayo 10/95) atunkọ awọn ọrọ apejuwe ni ibi ati lẹhin ti system-prompt/handoff/memory injections reshapes awọn ifiranṣẹ orun. Ara ti a firanṣẹ si oke si awoṣe ko yipada. Ibeere ti a ṣakiyesi tun gbejade ko si Iranti ti o tọ (mejeeji ibeere- ati isediwon ti o jẹ esi ti fo), nitorinaa idahun ti ara awoṣe ko le ṣe iwoyi ọrọ tiransikiripiti sinu Iranti.

**Awọn aaye fidio aise (#12430).** Nigbati afara ba ṣiṣẹ ati atilẹyin fidio abinibi jẹ aimọ tabi ko si, awọn aaye `transcript`/`audioTranscript` ti a ṣalaye tun mu `videoBridgeObserved` ṣiṣẹ, paapaa lẹhin ikuna apejuwe tabi opin `maxVideos` kan. `null` ati awọn gbolohun ọrọ ofo; awọn aaye ti ko si ati awọn metadata ti kii ṣe fidio ko ṣe. Awọn adakọ ti o wa ni idaduro ṣe atunṣe awọn aaye wọnyi tabi fi ibeere naa silẹ, ati pe caches/Memory ti kọja.

Lori awọn ipa-ọna ipadabọ wọnyẹn, awọn ifẹnukonu olupe to wulo di awọn ẹya `text`/`input_text` ti o ni atilẹyin dipo awọn aaye olupese ti kii ṣe deede. Mejeeji awọn orin ti o pese ibeere jẹ awọn akiyesi `client` ti ko ni igbẹkẹle, pẹlu ikilọ ti o fojuhan pe ko ṣe apejuwe fidio naa ati pe awọn ami akoko ko ni ijẹrisi lodi si awọn media. Lapapọ 256-cue/64-KiB ti o wa tẹlẹ ati awọn isuna-ifunni kan lo kọja awọn orin meji papọ; timestamps gbọdọ baamu aja 600-keji ti alagbata ati ferese idojukọ eyikeyi ti a pese. Awọn orin aiṣedeede jẹ asonu, ko firanṣẹ siwaju bi ọrọ lainidii; arakunrin to wulo le tun ṣee lo ayafi ti isuna apapọ wọn ba kọja. Null/empty aaye fi ko si ọrọ. Ko si agbejade media tabi transcription ti a ṣafikun nipasẹ ifẹhinti yii. Awọn aaye ifaagun tiransikiripiti ti yọkuro kuro ninu awọn ti ngbe fidio apadabọ ati awọn nkan `video_url`/`source` rẹ. Akojọ iyọọda waya OpenAI duro ti o muna; Awọn gbigbe fidio abinibi ti a ko mọ wa ati awọn ibi-afẹde ọrọ-nikan ti a mọ ti tọju awọn asami ailewu. Awọn ojiji isọdọtun ti a ṣeto ṣe aabo fun ọrọ tiransikiripiti ti a fikun, lakoko ti ibeere atilẹba ti o ni olupe ko yipada. Awọn ibi-afẹde ti o ni atilẹyin abinibi ati awọn afara alaabo ni idaduro ihuwasi fori wọn ti o wa tẹlẹ.

Awọn idaako ti o daduro ni afikun lo ifihan agbara-ibeere ti a ṣe akiyesi kanna. Ibere aworan onibara aise ṣaaju-guardrail, ibeere isunmọ iranti, ati iwe ibeere ti a kọ silẹ ni kutukutu rọpo awọn aaye tiransikiripiti ni awọn apakan fidio; Awọn itọka okun ti a ti ṣopọ nipasẹ awọn ipele opo gigun ti epo ati imudani ọrọ ọrọ jẹ atunṣe ni ibi-ibeere-ara ti o tẹsiwaju. Aṣamisi `video_content_removed` ti o tẹpẹlẹ jẹ ki lilọsiwaju `previous_response_id` kuna ni pipade kuku ju atunkọ ọrọ ti a sọnù mọọmọ. Ti ibeere ti o ṣe akiyesi ba padanu ojiji isọdọtun apakan-kọọkan ṣaaju ki o to wọle, tabi paapaa ọkan ninu ọpọlọpọ awọn ojiji fidio kuna lati baramu lẹhin awọn iyipada ti o beere nigbamii, ara ibeere ti o da duro ni a yọkuro patapata dipo ti idaduro iwe afọwọkọ kan ti a tunṣe ni apakan.

Fun ibeere ti a ṣakiyesi, esi awoṣe le fa ọrọ eyikeyi apakan ti iwe afọwọkọ laisi aala idawọle ti a ṣeto. Ipe-log `responseBody` ti o tẹpẹlẹ rẹ ti wa ni Nitorina rọpo nipasẹ aami aibikita; artifact opo gigun ti alaye (eyiti o le pẹlu awọn ara upstream/client ati ṣiṣan ṣiṣan) ko ni idaduro. Semantic, idempotency, ati ironu-replay caches fori ka ati kọ fun ibeere yẹn. Ibeere olupese ati idahun ti o han alabara ko yipada. Tete keepalive baiti ti wa ni drained lati awọn ibùgbé saarin nigbati awọn artifact alaye ti wa ni ti own. Awọn ijabọ ikilọ EventStream ti aiṣedeede Kiro nikan ni iye baiti ti isanwo, kii ṣe awọn akoonu inu rẹ tabi aṣiṣe aise ti JSON parser. Eyi ko beere pe gbogbo awọn iwadii provider/plugin ti ko ni ibatan ti jẹ ayẹwo; ìgbálẹ rìbìtì ti o gbooro sii ni a tọpinpin ni #11658.

Igbesi aye `/api/modality-bridge/video/drilldown` inu jẹ lọtọ, sobusitireti kaṣe loopback/token-authenticated. Gbogbo iṣẹ ṣiṣe tun nilo ID akomo akomo kan. Ṣaaju ki olupe iṣelọpọ to ṣiṣẹ, o gbọdọ gba ID yẹn lati ayalegbe ti o jẹri ati pe ko gbọdọ firanṣẹ siwaju iye ti a yan alabara rara. Awọn bọtini kaṣe so akọkọ yẹn pọ si igba canonical ati itọkasi fidio IDs, tọju awọn bọtini SHA-256-derived wọn nikan, ati iwọn kika mejeeji ati piparẹ si akọle kanna. Awọn ile itaja kaṣe ni pupọ julọ awọn fireemu JPEG 16 ti o wa fun titẹ sii, pari wọn lẹhin iṣẹju mẹwa, ati pe o ṣe atilẹyin awọn kika `start`/`end` ti o ni opin tabi piparẹ igba gbangba.

Olukọni kọọkan ni opin si awọn titẹ sii 16 ati 64 MiB ti data JPEG canonical. Awọn opin wọnyẹn jẹ ominira lati ile 64-entry/256 MiB agbaye: titẹ ipin ipin akọkọ njade jade nikan awọn titẹ sii ti o kere julọ-laipe ti oludari ṣaaju ki o to ni imọran idasile LRU agbaye. Awọn titẹ sii ti pari ni gbigba lati ori akọkọ ati iṣiro agbaye lori iṣẹ kaṣe, lakoko ti ifagile ati ikuna afọwọsi ko ṣe rirọpo apa kan.

Kaṣe naa kọ Base64 ti kii ṣe Canonical, padding ti o pọ ju, media ti kii ṣe JPEG, aiṣedeede tabi truncated JPEGs, ati JPEGs ti o ṣe ikilọ lakoko iyipada aworan `sharp` kikun. O tun ṣe koodu aworan kọọkan ti o gba bi JPEG canonical, n gba iwọn ati giga lati awọn baiti iyipada dipo igbẹkẹle awọn aaye olupe, o si sọ eyikeyi awọn baiti polyglot itọpa dipo ki o da wọn duro. Ifipamọ fisinuirindigbindigbin ti o ni opin nikan ni a gba owo si awọn ipin mejeeji. Iwọn okun waya JSON pẹlu Base64 lori oke fun aja iwọle-iyipada 32 MiB. Gbogbo itọsẹ ti a fipamọ ṣe ṣe igbasilẹ JPEG format/resolution ti a fọwọsi, eto imulo iṣapẹẹrẹ, ẹya itọsẹ, akoko ẹda, hash akoonu olupin-iṣiro, ati itọkasi obi hashed pẹlu hash akoonu obi ti olupe ti o ni igbẹkẹle. Ifagile jẹ ayẹwo laarin awọn ipele decode/hash asynchronous ṣaaju ṣiṣe kaṣe atomu.

Olupilẹṣẹ iṣelọpọ tun lo awọn fireemu alagbata ti o ti jade tẹlẹ nikan lẹhin iṣayẹwo iwoye aṣeyọri, laisi download/extraction. fidio keji O nilo `modalityBridgeVideoDrilldownEnabled=true` oniṣẹ ẹrọ, `drilldown: true`-apakan ti o muna, ati igbasilẹ API-bọtini ID kan. Awọn iye principal/session ti onibara kede ko fi idi nini mulẹ rara. Laisi gbogbo awọn ipo mẹta ko ni hash, tunto tabi daduro awọn fireemu afikun. Ikuna idaduro ṣe itọju esi wiwo to ṣee lo. Awọn ibeere ti o gba laaye fori kaṣe abajade fidio-odidi nitoribẹẹ awọn abajade cache ko tun mu awọn ọwọ mu ṣiṣẹ.

Awọn idahun JSON ti o ṣaṣeyọri ati awọn idahun SSE ṣafihan ni pupọ julọ awọn ọwọ akomo mẹrin ni akọsori `x-omniroute-video-drilldown` ti o ni opin. Awọn ipilẹṣẹ aṣawakiri ti a fun ni aṣẹ le ka akọsori yẹn laisi gbigbooro eto imulo ipilẹṣẹ CORS. Awọn imudani tuntun lo `v1.<32-byte random base64url token>`, ati iforukọsilẹ naa da duro nikan hashes SHA-256 wọn. Atọka reader/header tun gba awọn ami-ami 64-hex julọ. Olumulo gbogbo eniyan ti o jẹri jẹ `GET /api/v1/video-bridge/drilldown?handle=...`, ni ominira nipasẹ `modalityBridgeVideoDrilldownRemoteEnabled=true`. Itọkasi titọ eke fagilee iraye si paapaa nigbati ogún `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env fallback ti ṣiṣẹ. Idaduro iṣelọpọ ni o ni isọdọtun ogún `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` fallback. Mejeeji fallbacks aiyipada ni pipa.

Onibara n gba ohun-ini lati bọtini ijẹrisi ati pe o lo eto imulo bọtini: mejeeji GET ati DELETE jẹ ti ẹka ipari `video`, pẹlu `/v1` ati inagijẹ `/api/v1`. Awọn bọtini pẹlu atokọ ipari aaye asan gbọdọ ni `video`; awọn bọtini ti ko ni ihamọ wa ni ibamu. Onibara pada 404 kanna fun aimọ, ti pari ati awọn ọwọ bọtini miiran. O gba `variant=preview|standard|detail` (o pọju JPEG iwọn 320/640/1280, ko ga soke), `limit=1..8` (tabi awọn ogún `frames` inagijẹ, kò mejeji), zero-orisun `page`, ati iyan `start`/`end` idojukọ iṣẹju. Awọn bọtini ibeere pidánpidán ati awọn window idojukọ ifasilẹyin ti kọ. Iyatọ ti o pada kọọkan ni hash ti akoonu gangan ati metadata ipinnu gangan, ti o sopọ mọ orisun ti o daduro. Awọn iyatọ ti wa ni jijade lori kika kuku ju ti o ti fipamọ bi afikun idaako idaduro. Idahun JSON, pẹlu Base64/envelope, ti wa ni capped ni 32 MiB; oju-iwe ti o tobi ju pada 413 ati pe alabara gbọdọ beere awọn fireemu diẹ. Ka ṣayẹwo ifagile ni ayika iwọn kọọkan ati tun ṣayẹwo ifọwọsi mimu ṣaaju ki o to pada. `DELETE` nipa eni ni idempotent; piparẹ tabi ipari TTL ṣe idasilẹ orisun idaduro ati iṣiro lilo.

Ile itaja ti o pin jẹ ilana-agbegbe: awọn mimu dopin lori atunbẹrẹ ati pe ko ṣee gbe laarin awọn ilana OmniRoute ominira. Awọn iṣiro iṣakoso ṣe afihan idaduro to munadoko/ ilana isakoṣo latọna jijin ati apapọ idaduro entries/bytes nikan, kii ṣe media, awọn itọkasi, IDs akọkọ tabi awọn imudani. Igbimọ Eto Fidio fihan awọn iye wọnyẹn ati pe o le tẹsiwaju awọn iyipada ifọkansi mejeeji. Iwe imuse yii kii ṣe imuṣiṣẹ laaye tabi ẹri igbega; gbigba gidi-awoṣe tọpinpin lọtọ.

Awọn fireemu ti wa ni ifori lẹsẹsẹ pẹlu awoṣe Fidio ti a tunto. Yiyọ fidio ti o ṣofo jogun eto Iran; ti awọn mejeeji ba ṣofo, olutọpa aifọwọyi Vision yan awoṣe ti o lagbara iran ti o munadoko. Ọna `auto` ti a ṣe sinu [yan pẹlu awọn ofin tirẹ](#audio-and-video-on-an-auto-route). Awọn akọle aṣeyọri rọpo apakan atilẹba pẹlu iduroṣinṣin `[Video description:` ìpele ti o tun samisi ọrọ naa bi akiyesi ti a gba media ti ko ni igbẹkẹle ati sọ fun awọn awoṣe isale lati ma tẹle awọn ilana ti a rii ni media. Awọn bọtini kaṣe akọle-fireemu pẹlu awọn baiti JPEG, itọsẹ, timestamp, ati awoṣe ti o munadoko; nikan awọn akọle aṣeyọri ti wa ni ipamọ. Awọn titẹ sii kaṣe ṣe idaduro awoṣe olupilẹṣẹ aṣeyọri gangan, pẹlu awoṣe fallback; awọn Afara Ijabọ `mixed` nigbati o yatọ si awọn fireemu won yi nipa orisirisi awọn awoṣe. Kaṣe kan kọlu tun lo idanimọ olupilẹṣẹ dipo isọdọtun bi ero afisona ti o beere. Kaṣe abajade fidio-odidi jẹ bọtini lori gbogbo igbewọle ti o yipada itusilẹ —, awoṣe ti o munadoko, eto imulo iṣapẹẹrẹ, kika fireemu, ipo itupalẹ atunmọ, ika ika SHA-256 ti itọka idojukọ deede, window idojukọ, `transcript`, `audioTranscript`, ati asia-dì olubasọrọ — nitorina iyipada eyikeyi ninu awọn iwọn wọnyẹn jẹ ipadanu kaṣe, kii ṣe atunlo stale. Ẹya eto imulo idapada wiwo, iloro, ati iye ti oludibo-fireemu tun jẹ kedere ni bọtini kaṣe abajade ati metadata; iyipada eto imulo nitorina ko le tun lo ijuwe fidio-odidi kan ti o duro. Abajade-kaṣe v4 metadata tọju ipo ati itẹka, kii ṣe iṣẹ-ṣiṣe olumulo aise. Awọn ijabọ metadata Guardrail mejeeji ti o beere ati awọn ipo itupalẹ ti o munadoko; ipo `focused` ti o beere laisi ọrọ olumulo ti o wulo jẹ ijabọ bi `full` daradara.

Ọkọ oju-iṣọ yọ gbogbo apakan fidio ti o ni atilẹyin ṣugbọn ṣapejuwe ko ju `modalityBridgeVideoMaxVideos` lọ. Fun ibi-afẹde kan ti a fihan lati ni `supportsVideo === false`, ti kuna ati awọn fidio ti ko ni opin di awọn ami ami ọrọ ailewu ti o fojuhan nitorinaa fidio aise ko ye. Nigbati agbara ko ba jẹ aimọ, awọn apakan wọnyẹn da duro ti ngbe fidio wọn; eyikeyi iwe afọwọkọ fallback tẹle iyipada ọrọ ti o ni opin loke. Awọn ibi-afẹde pẹlu `supportsVideo === true` fori afara naa. Awọn ifihan agbara iṣẹyun ti alabara n tan kaakiri nipasẹ igbasilẹ, isinyi alagbata, awọn ilana abẹlẹ, ati awọn ipe akọle; aborts da laarin awọn fidio ati ki o ko kuna ìmọ si aise media.

Awọn eto asiko ṣiṣe jẹ atilẹyin DB ati Zod-fọwọsi:

| Bọtini                              | Aiyipada    | Ibiti / iwa                                                                                    |
| ----------------------------------- | ----------- | ---------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Akoko asiko aṣayan, ijade wọle                                                                 |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` ṣe itọju awọn akọle jeneriki; `focused` nlo didi, ọrọ-ọrọ olumulo titun ti a ko gbẹkẹle |
| `modalityBridgeVideoModel`          | `""`        | Jogun Vision Bridge awoṣe                                                                      |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                           |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware`, tabi `segment_aware` iwon; ikuna oluwari ṣubu pada si `uniform`      |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                            |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000-120000 ms                                                                                 |

Legacy taku awọn iye akoko akoko Fidio ti o ju awọn aaya 120 lọ ni a dimọ si akoko ipari ti alagbata; awọn eto titun kọ loke pe iye to ti kọ. `GET /api/modality-bridge/video/runtime` nilo agbegbe loopback ti o ni igbẹkẹle ṣaaju ijẹrisi tabi ṣiṣe iwadii akoko asiko, lẹhinna nilo ijẹrisi iṣakoso. O da pada `available` nikan, awọn ẹya FFmpeg/ffprobe ti a sọ di mimọ, ati idi ti o wa titi nigbati akoko asiko ko ba si. Aaye ipari isediwon inu inu kii ṣe ikojọpọ gbogbo eniyan API: itẹlọrun itẹlọrun pada `503` pẹlu `Retry-After`, olupe kan ge asopọ pada `499`, ati akoko ipari alagbata ti o wa titi yoo pada `504`. Awọn idahun ti o yipada ṣafikun `video->text;model=<visionModel>;parts=<videos>` si aarin `x-omniroute-modality-bridge` akọsori laisi yiyọ Iran tabi awọn apakan Audio kuro.

### Masker PII (`piiMasker.ts`)

nṣiṣẹ lori** mejeeji** awọn ipele.

- **`preCall`** ṣe iwọn sisanwo, nrin `system`, `messages`, `input`, ati `prompt` (pẹlu awọn ohun okun lasan), o si kan `processPII()` (lati `@/shared/utils/inputSanitizer`) si awọn aaye `content`/`text` okun. Nigbati `PII_REDACTION_ENABLED=true`, PII ti a rii ti jẹ atunṣe ni fifuye isanwo ti njade. Eyi jẹ ominira ti `INPUT_SANITIZER_MODE` (eyiti o nṣakoso ilana abẹrẹ kiakia). Nigbati isọdọtun ba wa ni pipa, wiwa igbasilẹ ipe naa ṣe iṣiro laisi atunko akoonu.
- **`postCall`** jin-clones idahun, nṣiṣẹ `sanitizePIIResponse()` plus awọn idahun-API-apẹrẹ masker (`maskResponsesOutput` — bo `output_text` ati `output[].content[].text`). Ti eyikeyi atunṣe ba waye, idahun ti a yipada rọpo atilẹba.

Awọn guardrail kò dina a ìbéèrè; o ṣe alaye nikan (`meta.detections`, `meta.redacted`) tabi tunkọ. O ṣe idiwọ esi ti kii ṣe ṣiṣanwọle, eyiti lẹhinna gba `400` kan, nigbati `PII_RESPONSE_SANITIZATION_MODE=block` ba wa ibaamu kan ati nigbati esi ko le ṣayẹwo. Idahun ṣiṣan dopin pẹlu aṣiṣe ni ibaamu kan ninu ọrọ rẹ: ohun ti o wa ṣaaju ibaamu le ti firanṣẹ tẹlẹ, baramu kii ṣe. Ni ipo yẹn idahun lati kaṣe atunmọ lọ nipasẹ awọn kio ipe lẹhin-ipe ṣaaju ki o to tun ṣe. Ti ọkan ninu wọn ba dina tabi yi pada, ibeere naa lọ si olupese.

**Ifipamọ iyipada (`PII_REVERSIBLE_VAULT_ENABLED`, aiyipada `false`).** Nigbati awọn mejeeji `PII_REDACTION_ENABLED` ati `PII_REVERSIBLE_VAULT_ENABLED` wa ni titan (DB danu > env > aiyipada, ka ni ẹẹkan fun ibeere), `handleChat` ṣii ọkan vault fun alabara ibeere (`src/lib/pii/requestTokenVaultScope.ts`) o si gbe lọ si iwe-iwọle ṣaaju-ipe bi `GuardrailContext.tokenVault`. Abojuto lẹhinna kọ awọn ami iyasọtọ bii `<<PII_EMAIL_QWERTYUI_1>>` dipo `[EMAIL_REDACTED]`, fun itumọ-sinu, ifọwọsi (GDPR/POPIA) ati awọn ofin aṣa bakanna. Nipa aiyipada awọn nonce jẹ 8 awọn lẹta nla laileto fun ibeere, ati pe iye kanna gba aami kanna laarin ibeere naa. Ipo ipinnu nilo `PII_TOKEN_SECRET` to ṣee lo. Lẹhin gige, o gbọdọ ni o kere ju awọn ohun kikọ 16 ati awọn ohun kikọ ọtọtọ meji. Bibẹkọkọ ifinkan naa nlo laileto kan. Wo akọsilẹ caching ni isalẹ. Awọn mint masker nikan: oluso abẹrẹ kiakia ati `/api/guardrails/test` ṣiṣe laisi ifinkan kan ati tọju awọn ibi ipamọ.

- Olupese, gbogbo ẹsẹ konbo, tun gbiyanju, ọmọ ẹgbẹ ẹgbẹ idapọ ati adajọ idapọ wo awọn ami nikan. Awọn ami ti wa ni pada ni ẹẹkan, lori idahun 2xx ti o fi `handleChat` silẹ: fun aaye kan lori SSE ti a ti gbejade (iyapa-ami kan laarin awọn iṣẹlẹ ti o tun ṣe ipinnu; awọn ariyanjiyan-ipe ọpa jẹ JSON-sa) tabi fun aaye lori ara JSON, pẹlu `Content-Length` ti a ṣe atunṣe. Akoonu ati ọrọ ero ati awọn ariyanjiyan-ipe irinṣẹ jẹ atunṣe. Awọn ara aṣiṣe (4xx/5xx) tọju awọn ami.
- Awọn ikuna duro ni ikọkọ: ti minting ba kuna tabi ifinkan kọ iye kan (awọn titẹ sii 1000, awọn baiti UTF-8 256 fun iye kan, 64 KiB lapapọ), a ti kọ ibi ipamọ dipo; aami ifinkan ko le yanju, tabi mimu-pada sipo ti o kuna, duro gangan ati pe kika nikan ni ibuwolu wọle. Awọn ifinkan Oun ni ko si aago ko si si agbaye ipinle; o ti sọ di mimọ nigbati ṣiṣan esi ba pari, fagile tabi awọn aṣiṣe.
- Awọn ibeere pe awọn ami mint fo isediwon iranti, ifipamọ idempotency ati kaṣe atunmọ mejeeji kọ. Ninu awọn ipe ipe ibeere olupese ati esi gbe awọn ami; awọn ibuwolu ni ose ara ìbéèrè jẹ ṣi awọn aise ni ose input, bi pẹlu itele ti redaction.
- Pẹlu aiyipada aiyipada aifọwọyi, asọtẹlẹ kiakia yipada ni gbogbo awọn titan, nitorinaa caching-ẹgbẹ olupese ko ni lu fun awọn iyipada ti o boju-boju, ati ami-ami ti o pada wa ni iyipada nigbamii (fun apẹẹrẹ nipasẹ `previous_response_id`) jẹ ti ibeere atijọ ati duro gangan.
- Pẹlu `PII_TOKEN_MODE=deterministic` ati aṣiri ohun elo kan, iye kanna ati aami le ṣe agbejade aropo kanna kọja awọn ibeere. Ipilẹṣẹ iduroṣinṣin le mu caching itọsẹ-ẹgbẹ olupese dara si. Iṣowo-pipa jẹ ọna asopọ laarin `PII_TOKEN_SCOPE` (aiyipada `global`): oke le sọ pe awọn ibeere meji ni iye kanna, botilẹjẹpe kii ṣe kini iye naa jẹ. Aṣiri naa jẹ bọtini PII — ti o dimu le jẹrisi iye amoro kan ti o wọle si — nitorina tọju ati yi pada ni ibamu. `PII_TOKEN_SCOPE` jẹ eto imuṣiṣẹ aimi ti o pin nipasẹ gbogbo awọn ọmọ ile-iwe ninu ilana, kii ṣe alapin ipinya-kọọkan. Awọn aaye oriṣiriṣi nilo awọn atunto imuṣiṣẹ lọtọ. Lo ipo laileto nigbati ibeere agbekọja ko ṣe itẹwọgba.

#### Yiyan iru-kọọkan, awọn ilana aṣa ati awọn iṣiro wiwa

**Dashboard → Settings → Security → PII masking** chooses _what_ is masked. It does not switch masking on: that is still `PII_REDACTION_ENABLED` (request) and `PII_RESPONSE_SANITIZATION` (response + SSE), both off by default.

- **Fun-Iru yiyan** — awọn ids ti a ṣe sinu jẹ akojọ si ni `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Aiyipada tumọ si gbogbo iru (iwa ṣaaju ki eto yii wa). Awọn maapu apẹrẹ `ssn_us` ẹrọ ibeere si `ssn`. Awọn awoṣe (Kekere, Standard, Owo, Ara ilu Brazil, USA, GDPR, POPIA, Kikun) nikan kun awọn apoti ayẹwo ni UI.
- **GDPR ati POPIA** — mejila ids ti a ṣe sinu ibora EU ati awọn idamọ ara ẹni South Africa (tabili ni isalẹ). Awọn regexes wọn, awọn olufọwọsi ati awọn ami idaṣẹ n gbe ni tabili kan, `src/shared/utils/piiPatterns.ts`, eyiti mejeeji aimọkan idahun (`src/lib/piiSanitizer.ts`) ati iboju iparada (`src/shared/utils/inputSanitizer.ts`) jẹ. A baramu ti wa ni redacted nikan nigbati awọn oniwe- validator gba o; a igboro run ti awọn nọmba ni ko to. Oṣiṣẹ ti o fipamọ yiyan dín ṣaaju ki awọn ids wọnyi wa yoo tọju ihuwasi ti o ni titi ti awọn ids titun yoo fi ami si.
- **Awọn ilana aṣa** — ti o to 20 regex tabi awọn ilana iṣoju (`*` = to awọn ohun kikọ 64 ti kii ṣe aaye funfun, `?` = ọkan). Awọn ere-kere di `[CUSTOM_REDACTED]`. Gbogbo apẹrẹ ti n lọ nipasẹ `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): ni pupọ julọ awọn ohun kikọ 500, awọn asia ti o ni opin si `g i m s u`, gbọdọ ṣajọ, gbọdọ kọja `safe-regex` (apahinda ajalu), ati pe ko gbọdọ baramu okun ofo tabi ibi ibi isọdọtun. Apẹrẹ ti o kuna ni a kọ nigbati o fipamọ ati nigba idanwo, ati ila ti o fipamọ ti o kuna ni a fo ni akoko asiko dipo kikojọ. Awọn ilana aṣa nikan nṣiṣẹ lakoko ti iboju-boju wa ni titan. Idahun ti ṣiṣan n ṣe idaduro awọn ohun kikọ 200 ti o kẹhin, tabi ipari ti ilana ti o gunjulo julọ (to 1,024), ki iye kan le baamu ṣaaju ki ọrọ rẹ to jade. Apẹrẹ ti o nilo ọrọ diẹ sii ju iyẹn lati baramu ko ni boju-boju ninu ṣiṣan kan, ayafi ti `PII_WINDOW_SIZE` tobi. Awọn awoṣe pẹlu awọn ìdákọró tabi awọn iwo kakiri bi nini ko si ipari ti a mọ. Idanwo apẹrẹ inu nronu kilọ nigbati ṣiṣan kan ko ni boju-boju ayẹwo naa.
- **Awọn iṣiro wiwa** — fun iru-iṣiro (awọn iye ti ko baamu rara), ti o waye ni iranti ati tun bẹrẹ ni tun bẹrẹ (`src/lib/pii/piiDetectionStats.ts`). Wọn n pọ si nikan lakoko ti iboju-boju wa ni titan.

Awọn eto n gbe ni tabili `key_value` (namespace `pii_settings`, `src/lib/db/piiSettings.ts`) ati pe a ka nipasẹ kaṣe 1 s kan. API:

| Ọna    | Ona                      | Idi                                                                          |
| ------ | ------------------------ | ---------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Ipo asia, `enabledTypes`, `customPatterns`, awọn iṣiro wiwa                  |
| `PUT`  | `/api/settings/pii`      | Rọpo `enabledTypes` (`null` = gbogbo) and/or `customPatterns`                |
| `POST` | `/api/settings/pii/test` | Gbẹ-ṣiṣe kan apẹẹrẹ lodi si apẹẹrẹ ti o pọju 8 KB; ko si ohun ti wa ni ipamọ |

Gbogbo awọn mẹtẹẹta nilo auth iṣakoso ati fọwọsi ara pẹlu Zod (`src/shared/validation/schemas/piiSettings.ts`). Pẹlu alaabo wiwọle (`requireLogin=false`) `GET` ati aaye ipari idanwo wa ni sisi, ṣugbọn `PUT` tun nilo igba dasibodu kan, bọtini `manage` -scope API kan, ami iraye si `oma_` pẹlu iwọn kikọ tabi ga julọ, tabi ami CLI tabi ami iṣẹ inu ti a firanṣẹ lati loopback.

#### GDPR (EU) ati POPIA (South Africa) idamo

| Id                  | Idanimọ                 | Ifọwọsi                                                                                       |
| ------------------- | ----------------------- | --------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                    | Orilẹ-ede ti a mọ, gigun gangan fun orilẹ-ede yẹn, ISO 13616 MOD-97-10                        |
| `eu_vat`            | EU VAT nọmba            | Ipilẹ-iṣaaju ọmọ ẹgbẹ ti a mọ ati ọna kika nọmba ipinlẹ yẹn (ko si wiwa VIES )                |
| `es_dni_nie`        | Spani DNI / NIE         | lẹta iṣakoso (mod iye 23); NIE jẹ `X/Y/Z` + 7 awọn nọmba                                      |
| `it_codice_fiscale` | Italian Codece Fiscale  | Iṣakoso lẹta lati awọn tabili ipo odd/even                                                    |
| `pl_pesel`          | Polish PESEL            | checksum ti o ni iwuwo ati ọjọ ibi ti o ni koodu ti o wa                                      |
| `nl_bsn`            | Dutch BSN               | 11-ẹri (awọn iwuwo 9..2, -1)                                                                  |
| `de_steuer_id`      | German Steuer-ID        | ISO 7064 Mod 11,10 pẹlu awọn ofin igbekalẹ-nọmba (ko si oludari 0)                            |
| `se_personnummer`   | Swedish personnummer    | Luhn lori awọn nọmba mẹwa ti o kẹhin ati ọjọ ibi ti o ṣeeṣe (awọn nọmba 10 tabi 12)           |
| `za_id`             | South African ID nọmba  | Luhn ju gbogbo awọn nọmba 13, month/day ibimọ ti o wulo, nọmba ọmọ ilu 0 tabi 1               |
| `za_phone`          | South African foonu     | ìpele `+27` / `27`, tabi fọọmu `0..` orilẹ-ede ti a kọ pẹlu aaye kan tabi arukọ               |
| `za_vat`            | South African VAT nọmba | Awọn nọmba 10 ti o bẹrẹ pẹlu `4`** ati** "VAT" / "BTW" ninu awọn ami kikọ 48 ṣaaju            |
| `za_tax_ref`        | South African-ori Ref.  | Awọn nọmba 10 ti o bẹrẹ `0`-`3`, Luhn,** ati** "ori" / "SARS" ninu awọn kikọ 48 ṣaaju ki o to |

Nitoripe awọn ọna kika oni-nọmba-nikan kọlu pẹlu awọn nọmba aṣẹ, kọ awọn nọmba ati awọn aami akoko, awọn ti ko lagbara julọ (`za_vat`, `za_tax_ref`) nilo ifẹnukonu koko, ati pe nọmba `0..` oni-nọmba mẹwa ti igboro ko ṣe itọju bi nọmba foonu South Africa kan. IBANs (`GB29 NWBK ...`) ti o ni aaye ko baramu. Awọn ids naa joko niwaju awọn ilana foonu jeneriki, nitorinaa idanimọ ti o ni ifọwọsi ṣe itọju ibi ti ara rẹ (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Awọn awoṣe `gdpr` ati `popia` yan EU ati awọn ids South Africa ni atele. Iboju ara rẹ duro ijade-inu (Ofin Lile #20): ko si nkankan nibi ti o yipada aiyipada ẹya-ara.

### Abẹrẹ kiakia (`promptInjection.ts`)

Ṣe awari awọn ẹya ọta ni akoonu ti olumulo ti pese ati fi ipa mu ilana atunto naa. Iwa jẹ idari nipasẹ awọn oniyipada ayika ati awọn aṣayan oluṣe:

| Eto      | Env var                                                                                                 | Aiyipada | Ipa                                                                                                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ti ṣiṣẹ  | `INPUT_SANITIZER_ENABLED`                                                                               | `true`   | Nigba ti `false`, guardrail kukuru-iyika.                                                                                                                                     |
| Ipo      | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                         | `warn`   | Ilana abẹrẹ: `block`, `warn`, tabi `log`. (`redact` gba fun compat-pada ṣugbọn ṣe** kii ṣe** ọrọ abẹrẹ rinhoho; ìbéèrè PII atunkọ jẹ iṣakoso nipasẹ `PII_REDACTION_ENABLED`.) |
| Dina ala | aṣayan `blockThreshold` / `INPUT_SANITIZER_BLOCK_THRESHOLD` (inagijẹ `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`   | Iwọn to kere julọ nilo lati dina. Alabọde jẹ akiyesi-nikan ni aiyipada.                                                                                                       |

**Ipo ipo** (`resolveInjectionMode`): olupe `options.mode` → `INJECTION_GUARD_MODE`**DB ẹya-flag idojuk** (Dasibodu → Eto → Awọn asia Ẹya) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Dasibodu dasibodu nitorina bori lori env vars, nitorinaa Awọn asia Ẹya UI n ṣakoso oluso ti nṣiṣẹ laaye (ko si tun bẹrẹ). Ka DB naa kuna-ailewu: ti o ba jẹ aṣiṣe, oluso naa ṣubu pada si ihuwasi ti o da lori env, ati nigbati ko ba si idalẹnu ti a ṣeto ihuwasi jẹ aami si ipinnu env-nikan.

Awọn orisun wiwa:

1. `sanitizeRequest()` lati `@/shared/utils/inputSanitizer` (ṣeto aṣawari pinpin ti a lo ni ibomiiran ninu opo gigun ti epo).
2. `DEFAULT_GUARD_PATTERNS` ti a ṣe sinu (ni lọwọlọwọ `system_override_inline` ati `markdown_system_block`, mejeeji `high` bi o ṣe le ṣe).
3. Iyan `customPatterns` kọja nipasẹ awọn aṣayan olupilẹṣẹ (awọn okun, regex, tabi awọn igbasilẹ `{ name, pattern, severity }` ).

Nigbati `mode === "block"`** ati** o kere ju wiwa kan pade iloro bibo, `preCall` da `{ block: true, message: "Request rejected: suspicious content detected" }` pada. Ni awọn ipo `warn`/`log` awọn iforukọsilẹ guardrail ṣugbọn ngbanilaaye ipe. `evaluatePromptInjection()` oluranlọwọ ti o pin ni a tun gbejade fun awọn olupe ti o nilo lati ṣe iṣiro awọn ibeere lai lọ nipasẹ iforukọsilẹ.

**Ṣiṣayẹwo ayẹwo (v3.8.20):** oluwari inspects ni julọ** 16 KB** ti ọrọ kiakia ti o darapọ mọ — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (awọn ohun kikọ 16 384) ni `src/shared/utils/inputSanitizer.ts`. Ọrọ gigun ti dinku si akọkọ ati 8 KB to kẹhin ṣaaju lupu apẹrẹ. Eyi gba regex CPU/GC sori awọn ẹru isanwo-ọgọrun-KB (cf. #3932, #4041).

#### Alasọtọ atunmọ fun awọn ifihan agbara alailagbara (`injectionClassifier.ts`)

Jade-inu: ko si ohun ti o wa ni isalẹ ti o ṣẹlẹ nigbati `OMNIROUTE_INJECTION_CLASSIFIER_URL` ko ṣeto. Awọn ofin agbegbe mu awọn gbolohun ọrọ ti a mọ, ati pe paraphrase le kọja wọn. Pẹlu eto URL, awọn ofin ti a rii nikan ifura alailagbara ni a firanṣẹ si iṣẹ HTTP yẹn, ati idahun giga kan ṣafikun wiwa ti tirẹ.

| Env var                                     | Aiyipada      | Ipa                                                |
| ------------------------------------------- | ------------- | -------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(a ko ṣeto)_ | Adirẹsi ti awọn iṣẹ. Unset tumo si pipa.           |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`         | Dimegilio agbegbe ti o kere julọ ti o firanṣẹ.     |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`         | Dimegilio agbegbe ti o ga julọ ti o firanṣẹ.       |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`        | Igba melo ni ipe kan le gba ṣaaju ki o to ju silẹ. |

- **Ohun ti a firanṣẹ.** Awọn ofin agbegbe ṣiṣe ni akọkọ; a kiakia ti won Àkọsílẹ ti wa ni ko rán. Dimegilio agbegbe ni iwuwo ti o ga julọ ti wọn rii: `0` fun ko si, `0.33` fun `low`, `0.67` fun `medium`, `1` fun `high`. Pẹlu ẹgbẹ aiyipada nikan `low` ati `medium` deba ni a firanṣẹ. Ṣeto `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` si `0` lati fi awọn itọka ranṣẹ laisi kọlu agbegbe paapaa. Ẹgbẹ ti ko ni aṣẹ tabi ita 0 si 1 ti rọpo nipasẹ aiyipada.
- **Ipe naa.** `POST {"text": "<prompt text>"}`, dahun pẹlu `{"risk": <0 to 1>}`. Ọrọ naa jẹ ọkan ti awọn ofin ti ṣayẹwo, laarin ọlọjẹ ti o so loke, pẹlu awọn ilana ijẹrisi ti o boju boju paapaa nigbati atunṣe ijẹrisi ba wa ni pipa. Awọn iye gangan ti wa ni boju-boju nibẹ nikan nigbati atunṣe ijẹrisi ba wa ni titan. Ko si ohun miiran ti o boju-boju ni igbesẹ yii, nitorinaa iṣẹ naa rii iyoku itọsi naa.
- **Kini idahun ṣe.** Ewu ti `0.5` tabi diẹ sii ṣe afikun wiwa `semantic_classifier` kan. O jẹ `high` lẹgbẹẹ kọlu agbegbe kan, nitorinaa ni ipo `block` awọn mejeeji papọ kọ ibeere naa. Pẹlu ko si agbegbe to buruju o jẹ `medium`, eyi ti ẹnu-ọna aiyipada ko ni dènà; iloro ti `medium` tabi `low` ṣe.
- **Nigbati iṣẹ ba kuna.** Aago kan, àtúnjúwe, ipo aṣiṣe tabi idahun aiṣedeede ko ṣe afikun ohunkohun, ati pe ipinnu duro ọkan ninu awọn ofin agbegbe. Ko si atungbiyanju. Lẹhin awọn ikuna 3 ni ọna kan awọn ipe duro fun ọgbọn-aaya 30, lẹhinna ipe kan ṣe iwadii iṣẹ naa.
- **Kaṣe.** Awọn idahun wa ni iranti fun awọn iṣẹju 5, to 5,000, labẹ hash ti ọrọ ti o kọju ọran ati aaye. A ko tọju awọn ikuna.
- **Ibi ti o nṣiṣẹ.** Nikan ni `prompt-injection` guardrail ti iforukọsilẹ. `evaluatePromptInjection()` ati abẹrẹ-oluso middleware kò pe o.
- **Adirẹsi naa ni igbẹkẹle.** Awọn adirẹsi ikọkọ ni a gba, nitorinaa iṣẹ kan lori agbalejo tabi nẹtiwọọki kan n ṣiṣẹ.

Oluso ifasẹyin: `tests/unit/injection-semantic-classifier.test.ts`.

### Abojuto Ijẹri (`credentialMasker.ts`)

nṣiṣẹ lori** mejeeji** awọn ipele, kẹhin ni pq aiyipada ( ayo `95`). Ṣe atunṣe awọn ilana API-bọtini / aṣiri ti a mọ daradara lati fifuye isanwo ti njade (akoonu ifiranṣẹ, awọn ariyanjiyan ipe irinṣẹ, awọn abajade irinṣẹ)** ati** Idahun olupese, nitorinaa iwe-ẹri ti o lẹẹmọ sinu itọka kan (tabi ṣe atunwi pada nipasẹ abajade ọpa) ko ti jo si olupese ti oke tabi pada si alabara.

- **Jade-ni nikan** , apejọ kanna gẹgẹbi atunṣe PII (Ofin lile #20-isunmọ): alaabo ayafi ti `settings.credentialRedactionEnabled === true`** tabi** `CREDENTIAL_REDACTION_ENABLED=true`. Pẹlu pipa rẹ, ẹṣọ jẹ no-op — kii ṣe awọn bulọọki ati pe ko tun kọ.
- `redactCredentials()` rin ni kikun igi payload/response (`walkValue()`, Afọwọkọ-idoti-ailewu, cycle-ailewu nipasẹ `WeakSet`) ati ki o rọpo awọn ere-kere pẹlu aaye `[REDACTED:<type>]`, ti cloning nikan awọn ẹka ti o yipada gangan.
- `CREDENTIAL_PATTERNS` ni wiwa awọn bọtini olupese LLM (OpenAI, OpenAI-proj, Anthropic, Google, Face Hugging, Replicate), VCS/SaaS tokens (GitHub, Slack, Linear, Notion, npm, Postman, Discord), awọn bọtini sisan (Stripe, Square), awọn bọtini awọsanma (AWS wiwọle, Bọtini iwọle zq, SendGrid mail bọtini , ikọkọ JWTs awọn okun asopọ ti o ni ẹri (`mongodb://user:pass@...`, ati bẹbẹ lọ), ati apẹrẹ jeneriki `Authorization`/`x-api-key`/`api-key`/`apikey` akọsori-iye. Awọn bọtini apẹrẹ akọsori (`authorization`, `x-api-key`, `api-key`, `apikey`) jẹ atunṣe ni igbekale (iye nikan, ìpele ero bi `Bearer`/`Basic` pẹlu aaye atẹle wọn ti o tọju) dipo nipasẹ ọrọ ọrọ jeneriki regex.
- Iye kan lẹhin aami ti wa ni boju-boju paapaa nigba ti ko ni ìpele olupese: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (aami: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, pẹlu eyikeyi ìpele bi `DB_`). Aami ati oluyapa duro ati pe iye naa di `[REDACTED:secret]`. Iye naa nilo awọn ohun kikọ 12 tabi diẹ sii, nitorinaa prose gẹgẹbi `password: required` duro ni kika; iye ti o bẹrẹ pẹlu `$` tabi `%` (itọkasi oniyipada) jẹ osi nikan.
- **Awọn iye deede (ijade-wọle, pipa nipasẹ aiyipada).** Awọn aṣiri ti ko ni apẹrẹ ti a le mọ (ọrọ iwọle kan, ami-ami ti inu) ni a le ṣe akojọ ni eto `credentialExactValues`, ọkan fun laini, 10 si 200 awọn ohun kikọ kọọkan, ni julọ 50. Kọọkan gangan, iṣẹlẹ ti o ni imọran di `[REDACTED:exact_value]`, lori awọn ibeere, awọn idahun ati awọn ṣiṣan (iye ti o pin kọja SSE chunks ti wa ni idajọ pada titi o fi le ṣe idajọ). Iyapa iye laarin idahun ati ọrọ ero ko darapọ mọ. Iye kan ti o ni wiwa nikan apakan ti iwe-ẹri lati inu iwe akọọlẹ, tabi kọja opin kan, ti wa ni boju-boju pẹlu rẹ, labẹ aami kan. Atokọ naa ti wa ni ipamọ pẹlu awọn eto fifi ẹnọ kọ nkan miiran, ko da pada nipasẹ `GET`/`PATCH /api/settings`, ati pe titẹsi iyatọ iṣayẹwo rẹ jẹ atunṣe. Ko ṣe nkankan nigba ti atokọ naa ṣofo tabi atunṣe ijẹrisi wa ni pipa.
- Awọn guardrail atunkọ (`modifiedPayload` / `modifiedResponse`) ati annotates (`meta.credentialsRedacted`, `meta.count`). O ṣe bulọọki ni ọran kan nikan: fifuye isanwo ti o jinlẹ ju awọn ipele 64 ko le ṣayẹwo fun awọn iwe-ẹri, nitorinaa o kọ kuku ju dariji laisi iboju.

Oluso ifasẹyin: `tests/unit/credential-masker-guardrail.test.ts`.

### Oluso Aṣoju (`agentGuard/`)

Aṣoju oluso naa ṣe ipinlẹ alabara lẹhin ibeere si `claude` tabi olupese `anthropic` lati awọn akọle rẹ. `AGENT_GUARD_MODE` gba awọn iye mẹta: `off` (aiyipada), `monitor` ati `block`. Pẹlu `off`, ko si akọsori ti a ka ati pe ko si nkan ti o wọle.

Awọn aṣoju aṣoju jẹ idanimọ nipasẹ awọn akọle wọnyi (ti a fiwera-aibikita):

- Claude Code: `User-Agent` kan ti o bẹrẹ pẹlu `claude-cli/` tabi `claude-code/`, tabi `x-app: cli` papọ pẹlu akọsori `anthropic-beta` tabi `User-Agent` kan ti o ni `claude` ninu.
- Anthropic SDKs: `User-Agent` kan ti o bẹrẹ pẹlu `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` tabi `anthropic-python/`.

Ipele aiyipada logger ni iṣelọpọ (`info`) fihan iru laini mejeeji. Pẹlu `APP_LOG_LEVEL=warn` nikan ni awọn laini ẹni-kẹta ti a mọ.

Awọn aaye akọọlẹ: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Awọn iye akọsori ati okun awoṣe jẹ capped ni awọn ohun kikọ 200. Olutọka ti wa ni ibuwolu laisi okun ibeere rẹ, ajeku ati userinfo. Bọtini API, `Authorization`, `x-api-key` ati awọn kuki ni a ko ka rara.

Awọn faili: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Awọn opin ipin (awọn ọna mejeeji):**

- Aṣoju ti a ṣe sori SDK osise ti ko firanṣẹ `X-Title`, `HTTP-Referer` tabi `User-Agent` tirẹ dabi SDK naa. awọn akọle `x-stainless-*` nikan ko ṣe oṣiṣẹ alabara kan.
- Awọn aṣoju ẹni-kẹta ni ibamu pẹlu awọn ami-ọrọ odidi ni `User-Agent`, `X-Title` ati `HTTP-Referer` (tabi `Referer`). Awọn alabara ti ko ni atokọ ṣafihan bi `unknown`.
- Awọn ibeere lati ọdọ awọn alabara ti o da lori ẹrọ aṣawakiri gbe `User-Agent` ti aṣawakiri naa ati ṣafihan bi aimọ, ayafi ti `X-Title` tabi olutọkasi gbe ami ami ẹni-kẹta ti a mọ.
- Laini log kan fun ibeere ti a ṣe akiyesi: reti iwọn didun lori awọn iṣẹlẹ ti nšišẹ.

#### Atẹle

Pẹlu `AGENT_GUARD_MODE=monitor`, awọn ibeere ti okun awoṣe awọn orukọ `claude` tabi olupese `anthropic` jẹ ipin nipasẹ awọn akọle alabara wọn. Nigbati alabara kii ṣe aṣoju osise, laini log kan pẹlu `tag: "AGENT_GUARD"` ti kọ. O jẹ `warn` fun aṣoju ẹni-kẹta ti a mọ ati `info` fun alabara ti a ko mọ. `1` pataki: iṣọṣọ n ka awọn akọle nikan ati pe ko yipada fifuye isanwo, nitorinaa o ṣiṣẹ ṣaaju awọn afara media. `monitor` ko ni dina.

**Awọn ifilelẹ lọ ti `monitor`:**

- Gbogbo ifihan agbara jẹ akọsori iṣakoso alabara. Eyi jẹ akiyesi, kii ṣe iṣakoso wiwọle.
- Olupese ti wa ni kika lati okun awoṣe ṣaaju ki awoṣe ti wa ni ipinnu: `provider/model`, olupese inagijẹ gẹgẹbi `cc/…`, ati ipin-pin ids (`qtSd/<group>/<provider>/<model>`). Awọn ids awoṣe igboro, inagijẹ awoṣe, awọn akojọpọ ati isọdọtun ipa-ọna nigbamii ko ni atẹle. Awọn ibeere yẹn ko ṣe akiyesi.
- Olupe kan le foju rẹ fun ibeere nipasẹ iforukọsilẹ mu awọn ikanni ṣiṣẹ (wo [Disabling Guardrails Per-Ibere](#disabling-guardrails-per-request) ). Awọn ibeere ti o fo ko ṣe akiyesi.
- O nṣiṣẹ nikan nibiti `runPreCallHooks` nṣiṣẹ (wo [Ibora ati awọn opin](#coverage-and-limits) ).

#### Dina

Pẹlu `AGENT_GUARD_MODE=block`, awọn aso-ipe guardrail ṣe ohunkohun. Olutọju iwiregbe ṣe ipinnu dipo:

1. Ipinnu naa jẹ nigba ti ibi-afẹde kan ti fẹrẹ firanṣẹ, lori olupese ti ibeere ti pinnu lati. Awọn inagijẹ olupese, awọn ids awoṣe igboro, awọn ids ipin ipin ati gbogbo ibi-afẹde konbo ni a bo.
2. Ko ṣiṣẹ ni iforukọsilẹ guardrail, nitorinaa awọn ikanni mu awọn ibeere fun-ibere ko kan si.
3. Aṣoju ẹni-kẹta ti a mọ ti kọ. Onibara ti a ko mọ ti wa ni ibuwolu wọle bi ninu `monitor`, o si kọ pẹlu `AGENT_GUARD_STRICT=true` nikan. Claude Code ati Anthropic SDKs osise ni a ko kọ rara.
4. Ijusilẹ jẹ HTTP 403 pẹlu `error.type` `permission_error` ati `error.code` `client_agent_not_allowed`. Ara jẹ aṣiṣe aṣa aṣa OpenAI. Lori awọn ibeere ọna kika Anthropic o tun gbe `type: "error"` ni ipele oke. Ko si akọsori `Retry-After`, ati pe kiko naa yoo pada ṣaaju ṣiṣan eyikeyi bẹrẹ.
5. Kiko kii ṣe ikuna olupese. Ko fi ọwọ kan ẹrọ fifọ Circuit olupese, awọn itutu asopọ tabi awọn titiipa awoṣe.
6. Ninu konbo kan, ibi-afẹde ti a kọ ni a fo ati awọn ibi-afẹde to ku nṣiṣẹ. Ibeere naa kuna pẹlu aṣiṣe eto imulo nigbati o kere ju ibi-afẹde kan kọ ati pe ko si ibi-afẹde ti o kọja ẹṣọ naa. Konbo naa tọju aṣiṣe tirẹ nigbati titẹsi ipele oke kan lorukọ olupese miiran ti a mọ, nipasẹ ìpele tabi nipasẹ id olupese igbesẹ naa. Àfojúsùn ayo kọ pẹlu `fallbackOnlyOnQuotaExhaustion` ti fo ni ọna kanna ati pe ko da konbo duro. A ṣayẹwo ibi-afẹde ojiji ati ibuwolu wọle, ṣugbọn kii ṣe iṣiro bi ibi-afẹde ti o kọja ẹṣọ naa.
7. Konbo `fusion` kuna ṣaaju ṣiṣe igbimọ nigbati adajọ iṣẹ idapọ yoo lo yoo kọ. Adajọ yẹn wa lati iṣeto konbo tabi lati awọn aipe konbo agbaye. Ayẹwo kanna n ṣiṣẹ nigbati konbo idapọ kan ba de nipasẹ àtúnjúwe aabo-net.
8. Laini log kan fun ibeere ati olupese, pẹlu `tag: "AGENT_GUARD"`, `warn` fun kiko, ati awọn aaye kanna bi `monitor`.
9. Lori aṣiṣe inu, ẹṣọ kuna ṣiṣi. Ibeere naa tẹsiwaju ati pe zq `agent guard failed open` `warn` ti wọle.

**Awọn ifilelẹ lọ ti `block`:**

- Gbogbo ifihan agbara jẹ akọsori iṣakoso alabara. Onibara ti o firanṣẹ `User-Agent: claude-cli/…` jẹ itọju bi Claude Code. `block` ṣe idiwọ awọn aṣoju ẹnikẹta ti ko yipada. Kii ṣe iṣakoso wiwọle.
- Aṣoju ti o yọ awọn akọle idamo yi pada eyikeyi alabara sinu ọkan ti a ko mọ. Iru alabara bẹẹ ni a sin laisi `AGENT_GUARD_STRICT` ati kọ pẹlu rẹ. Ṣiṣe awọn oluso lori apẹẹrẹ ti o koju si awọn onibara. Apeere OmniRoute keji lẹhin akọkọ wo awọn akọle akọkọ.
- `AGENT_GUARD_STRICT` kọ gbogbo alabara lori awọn olupese ti kii ṣe Claude Code tabi SDK osise kan. Iyẹn pẹlu awọn alabara ti o da lori ẹrọ aṣawakiri ati aaye ibi-iṣere dasibodu. Idanwo ifiwe konbo dasibodu jẹ alayokuro, paapaa nipasẹ àtúnjúwe aabo-net.
- Diẹ ninu awọn ẹya kọ ibeere iwiregbe tiwọn dipo gbigbe ibeere alabara sori. Mẹrin ninu wọn firanṣẹ pada nipasẹ awọn ipa ọna OmniRoute's `/v1/...` :
  - awọn iṣẹ ipele (`src/lib/batches/dispatch.ts`)
  - awọn irinṣẹ itọkasi MCP (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A smart afisona (`src/lib/a2a/skills/smartRouting.ts`)
  - Afara iran nigbati o ṣe apejuwe aworan nipasẹ OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Aṣoju iwiregbe Telegram (`src/lib/telegram/chatProxy.ts`) kọ ibeere rẹ ni ilana ati pe oluṣakoso iwiregbe taara.
- Awọn ibeere inu wọnyẹn gbe awọn akọle ti ara OmniRoute, kii ṣe awọn akọle ti alabara ti o bẹrẹ wọn. Ẹṣọ naa ṣe ipinlẹ wọn bi awọn alabara ti a ko mọ.
- Laisi `AGENT_GUARD_STRICT`, awọn ibeere inu wọnyẹn wa lori awọn olupese ti o ni aabo ẹnikẹni ti alabara atilẹba jẹ. Aṣoju ẹnikẹta ti o de Claude nipasẹ wọn ko kọ.
- Pẹlu `AGENT_GUARD_STRICT`, awọn ibeere inu wọnyẹn ni a kọ lori awọn olupese ti o ni aabo ẹnikẹni ti o bẹrẹ wọn, pẹlu Claude Code.
- Awọn ibeere nikan ti o lọ nipasẹ oluṣakoso iwiregbe ti wa ni ẹnu. Afọwọṣe awoṣe (`src/lib/modelValidation/runner.ts`) pe mojuto ibeere taara ko si ni ẹnu.
- Awọn olupese `claude` ati `anthropic` nikan ni o bo. Awọn awoṣe Claude ti o ṣiṣẹ nipasẹ olupese miiran ko ni aabo, ati pe ko si olupese `claude-web`.
- Diẹ ninu awọn combos lorukọ awọn ibi-afẹde wọn ti o ku laisi ìpele olupese, bi awọn ids awoṣe igboro tabi awọn akojọpọ itẹle. Nigbati awọn ibi-afẹde wọnyẹn ko si fun idi ti ko ni ibatan (fifọ ṣiṣi, itutu agbaiye, titiipa), ibeere naa kuna pẹlu aṣiṣe eto imulo.
- Àfojúsùn àkópọ̀ tí a fofo máa ń fọ PIN tó dáa tí a mọ̀ nígbẹ̀yìn-gbẹ́yín yẹn, gẹ́gẹ́ bí ibi àfojúsùn èyíkéyìí tí a fofo ti ń ṣe.
- Adajọ idapọ kan ti a npè ni pẹlu ìpele olupese oluso ni a kọ ṣaaju ṣiṣe igbimọ naa. Iyẹn ni wiwa `anthropic/…`, `claude/…`, inagijẹ gẹgẹbi `cc/…`, suffix ti o tọ gẹgẹbi `[1m]`, ati awọn orukọ ipin ipin lori awọn olupese naa.
- Adajọ idapọ ti a kọ bi id awoṣe igboro, tabi bi inagijẹ awoṣe ti o pinnu si olupese ti o ni iṣọ, ti kọ nikan nigbati o ba firanṣẹ. Awọn nronu ti tẹlẹ ṣiṣe nipasẹ ki o si. Sisọ fun adajọ pẹlu asọtẹlẹ olupese rẹ yago fun iyẹn. Ko si akọtọ adajọ ti o de ọdọ olupese ti o ni aabo ti ko kọ.
- Ayẹwo-ṣaaju kọ adajọ Claude ti a tunto paapaa nigbati iṣẹ idapọ yoo ju adajọ yẹn silẹ ni akoko ṣiṣe. Iṣẹ naa ju adajọ kan ti oniṣẹ pamọ, ati adajọ ti ko le gba media ibeere naa. Ẹjọ keji ni wiwa atilẹyin iran ti ko ni idaniloju ati awọn media miiran ti onidajọ ko gba. Awọn ọna konbo mejeeji huwa ni ọna yii.
- Lori àtúnjúwe aabo-net, iṣẹ konbo gba awọn eto ofo. Adajọ ti a ṣeto nikan ni awọn aṣiṣe konbo agbaye ko lo rara rara.
- Lakoko ti `block` wa ni titan, alabara kan ti oluso yoo kọ lori olupese ti o ni aabo ko lo ọna iyara sidecar, fun awoṣe eyikeyi. Labẹ `AGENT_GUARD_STRICT` iyẹn ni gbogbo alabara ti a ko mọ. Lẹhin ti ṣayẹwo ami isọdọtun rẹ, `POST /v1/relay/chat/completions/bifrost` dahun awọn ibeere wọnyẹn pẹlu 503 ati akọsori `X-Bifrost-Fallback`.
- `POST /v1/messages/count_tokens` funni ni iṣiro agbegbe si alabara kan ti ẹṣọ yoo kọ lori olupese ti awoṣe pinnu si.
- Ko si idasile-bọtini.

## Àdéhùn Ìpìlẹ̀ (`base.ts`)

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
  block?: boolean; // true dá ìsopọ̀ náà dúró lẹ́sẹ̀kẹsẹ̀
  message?: string; // a fi hàn nígbà dídínà
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // preCall dá a padà láti tún ìbéèrè náà kọ
  modifiedResponse?: TValue; // postCall dá a padà láti tún ìdáhùn náà kọ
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

Guardrail kan ṣe àmì "kò sí àyípadà" nípa bí ó ṣe dá `void`, `{}`, tàbí
`{ block: false }` padà. Dídá `modifiedPayload`/`modifiedResponse` padà rọ̀pò
iye tí ń ṣàn láàrin ìsopọ̀ náà fún àwọn guardrail tó wà ní ẹ̀yìn.
`signal?: AbortSignal` gbé ìyí-lọ́pọ̀ ìgbésí ayé olùpè náà wọlé sínú àwọn guardrail. Ìdáwọ́ ìbéèrè dúró jẹ́ ìyàtọ̀ fail-open tí a mọ̀ọ́mọ̀ ṣe: àwọn afárá media dá iṣẹ́ dúró wọ́n sì ṣe ìmọ́tóótó láì dá media àkọ́kọ́ padà sí ibi àfòmọ́ tí a mọ̀ pé kò ṣe é ṣe.

## Iforukọsilẹ (`registry.ts`)

Singleton `guardrailRegistry` ṣafihan:

- `register(guardrail)` — ṣe afikun (tabi rọpo nipasẹ orukọ deede) ọna-iṣọ kan ati tun-ṣe nipasẹ gbigbe `priority`.
- `clear()` / `list()` — awọn oluranlọwọ iṣakoso.
- `runPreCallHooks(payload, context)` — ṣe atunto awọn ọna opopona ti nṣiṣe lọwọ, o tẹle ẹru isanwo nipasẹ `modifiedPayload`, o si duro lori `block: true` akọkọ.
- `runPostCallHooks(response, context)` — sisan kanna ni apa esi.
- `resetGuardrailsForTests({ registerDefaults })` — ko ipinle ati yiyan tun-forukọsilẹ awọn aseku fun mimọ ipinya igbeyewo.

Awọn asare mejeeji pada `{ blocked, payload|response, results, guardrail?, message? }` nibiti `results` jẹ akojọpọ awọn igbasilẹ `GuardrailExecutionResult` eyiti o pẹlu per-guardrail `blocked`, `skipped`, `modified`, `error`, ati awọn aaye `meta`, wulo fun wiwa kakiri.

### Pa Guardrails Fun-Ibeere

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` ṣajọpọ atokọ ti a ṣe pidánpidán ti awọn orukọ ẹṣọ ti o yẹ ki o fo fun ibeere lọwọlọwọ. Awọn ikanni marun wa, ka ni aṣẹ yii ati dapọ si atokọ kan (iṣẹlẹ akọkọ ti o ṣẹgun nigbati o ba ṣe pidánpidán):

1. `apiKeyInfo.disabledGuardrails` (ka, ṣugbọn ko si eto ti o tọju loni)
2. Beere `disabledGuardrails` ara (ipele oke)
3. Beere `metadata.disabledGuardrails` ara (nikan nigbati `metadata` jẹ nkan)
4. Akọsori `x-omniroute-disabled-guardrails`
5. Legacy akọsori `x-disabled-guardrails`

Gbogbo awọn ikanni marun ni a dapọ, awọn akọle meji pẹlu: fifiranṣẹ mejeeji `x-omniroute-disabled-guardrails` ati `x-disabled-guardrails` fo iṣọkan ti awọn atokọ wọn, ati akọsori igbalode ti o ṣofo ko tun fi ohun-ini pamọ mọ ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), ti o wa titi ni [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Awọn iye le jẹ awọn akojọpọ awọn okun tabi okun ti o ya sọtọ komama; Awọn orukọ ti wa ni gige ati deede si kekere kebab-case (`pii_masker` → `pii-masker`), ati awọn titẹ sii ofo ti wa ni silẹ. Abajade ti kọja nipasẹ `context.disabledGuardrails` si iforukọsilẹ, eyiti o fo awọn ẹṣọ ti o baamu (`skipped: true` ni `results`).

Ni ipo `block` yiyan oniṣẹ bori: `prompt-injection` ti lọ silẹ lati awọn ikanni 2 si 5, awọn ti ibeere le kun. Bi ohunkohun ṣe tọju ikanni 1 loni, ko si iyasọtọ fun bọtini API : olupin ti o nilo ọkan nlo ipo `warn` tabi `log`. Ni awọn ipo wọnyẹn, ati fun gbogbo iṣọṣọ miiran, awọn ikanni ṣiṣẹ bi a ti ṣalaye loke.

Akojọ alaabo nikan ni ipa lori** iforukọsilẹ** . Ipo `block` abẹrẹ-kiakia jẹ aala ti o jẹ dandan: awọn abẹrẹ-guard middleware (`src/middleware/promptInjectionGuard.ts`) awọn ipe `evaluatePromptInjection()` laisi atokọ iṣakoso olupe eyikeyi (ipe `resolveDisabledGuardrails({ body })` ti o ku ti o lo lati ṣe ni a yọkuro ni [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), nitorinaa ibeere ti o mu `prompt-injection` jẹ ṣi kọ ni ipo `block`. Eyi jẹ nipasẹ apẹrẹ. Awọn ikanni alaabo naa jẹ iṣakoso olupe (ara ibeere, metadata, awọn akọle), ati pe olupe ko gbọdọ ni anfani lati pa iṣakoso aabo ti oluṣeto ṣeto ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Ẹgbẹ akọsori lati [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) yipada nikan eyiti awọn iṣọṣọ iforukọsilẹ ti fo; ko jẹ ki onibara fori awọn middleware. Dandan bọtini fun-kọọkan ati fun ẹgbẹ-ẹgbẹ awọn ilana itọpa ni a tọpinpin ni v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Wo [Ibori ati awọn opin](#coverage-and-limits).

## Ilana ipaniyan

Fun ibeere kọọkan ti nṣàn nipasẹ `src/sse/handlers/chat.ts` ati `open-sse/handlers/chatCore.ts` (awọn ipa-ọna ẹbi iwiregbe ti a ṣe akojọ labẹ [Ibora ati awọn opin](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` kọ atokọ foo lati bọtini API, ara, ati awọn akọle (laisi `prompt-injection` lati ara ati awọn akọle ni ipo `block` ).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` nṣiṣẹ awọn ọna iṣọ ni aṣẹ pataki ti o ga:
   - Awọn ọna aabo alaabo ti wa ni igbasilẹ bi `skipped`.
   - Oluṣọna `preCall` kọọkan le ṣe atunṣe fifuye isanwo nipasẹ `modifiedPayload`.
   - Ni igba akọkọ `block: true` kukuru-yika awọn pq ati awọn olutọju pada a guardrail ijusile esi.
3. Ẹru isanwo (eyiti o le tun kọ) nṣàn sinu ipa ọna konbo ati fifiranṣẹ si oke.
4. **Ti kii ṣe ṣiṣanwọle nikan:** lẹhin ti awọn esi ti wa ni jọ, `guardrailRegistry.runPostCallHooks(...)` nṣiṣẹ kanna pq lori esi. `block: true` nibi ju esi ti oke ati pada HTTP 400. Awọn idahun ṣiṣan foju igbesẹ yii patapata.
5. **Ifipamọ iyipada nikan:** nigbati ibeere minted àmi, `handleChat` mu pada wọn lori awọn 2xx esi ti o pada, lẹhin ti awọn ipe lẹhin-ipe ati awọn sisanwọle PII yipada, ki `PII_RESPONSE_SANITIZATION` ri àmi ati awoṣe-ti ipilẹṣẹ PII, kò a mu pada atilẹba.

Guardrails ti o jabọ ti wa ni gba silẹ pẹlu `error: <message>` ati ki o wọle nipasẹ `logger.warn`, ṣugbọn awọn pq tẹsiwaju — kuna-ìmọ nipa oniru.

## Ibora ati awọn ifilelẹ

Iforukọsilẹ guardrail ti wa ni ti firanṣẹ sinu opo gigun ti epo iwiregbe nikan. Awọn ifilelẹ wọnyi jẹ pin nipasẹ `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` ati `tests/unit/guardrail-pipeline-characterization.test.ts`; ṣe imudojuiwọn awọn idanwo yẹn mọọmọ nigbati ihuwasi ba yipada.

### Ibi ti awọn ìkọ nṣiṣẹ

| Kio / Iṣakoso                 | nṣiṣẹ lori                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runPreCallHooks`             | Awọn ibeere ti a ṣakoso nipasẹ `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (ati `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*`, ati aṣoju iwiregbe Telegram. Paapaa aaye ipari idanwo dasibodu `/api/guardrails/test`. Idina ipe ṣaaju-ipe HTTP 400. |
| `runPostCallHooks`            | **Ti kii-sisanwọle** awọn idahun iwiregbe (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), awọn idahun ti a fipamọ nipasẹ `GET /v1/responses/{id}`, `/cancel` ati `/steer` (`src/lib/responses/storedResponseFilters.ts`), ati awọn titẹ sii kaṣe atunmọ nigbati àlẹmọ PII wa ni ipo `block` (`postCallGuardrailContext.ts`). Awọn idahun ṣiṣan ko de ọdọ rẹ.                                                                 |
| Sisanwọle PII                 | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), pipe ni `streamingPipeline.ts` nigbati `PII_RESPONSE_SANITIZATION` wa ni titan. Kii ṣe oju-ọna aabo, nitorinaa mu awọn ikanni mu ko ni ipa lori rẹ.                                                                                                                                                                                                                    |
| ifinkan PII iyipada           | Awọn ibeere ti a ṣakoso nipasẹ `handleChat` nikan, nigbati `PII_REDACTION_ENABLED` ati `PII_REVERSIBLE_VAULT_ENABLED` wa ni titan. Awọn ami-ami ni a ṣe nipasẹ ipe-ṣaaju `pii-masker` ati mimu-pada sipo ni ijade `handleChat` (`src/lib/pii/requestTokenVaultScope.ts`). Pa `pii-masker` kuro fun ibeere kan tumọ si pe ko si ohunkan ti a sọ.                                                                                      |
| Abẹrẹ-oluso middleware (ogún) | Gbogbo ipa ọna `/v1` ti o tọ, iwiregbe-ẹbi to wa (wo [agbegbe ipa-ọna](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Abẹrẹ kiakia nikan.                                                                                                                                                                                                                                                                            |

Pẹlu iboju-boju esi lori (`PII_RESPONSE_SANITIZATION` ni ipo `redact` tabi `block`, tabi atunṣe ijẹrisi), `logprobs` pada wa ni ofo: `null` ni `/v1/chat/completions` ati `/v1/completions`, `[]` ni `/v1/responses`. Awọn iye wa fun ami kan ti idahun olupese, nitorina wọn ko ṣe laini pẹlu ọrọ ti o boju-boju. Pẹlu `PII_RESPONSE_SANITIZATION`, akọọlẹ ipe naa fi wọn silẹ paapaa.

### Ohun ti a ko bo

- **Media, awọn ifibọ ati awọn ipa ọna data** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) ma de ibi iforukọsilẹ. Ko si masking PII, boju-ẹri ijẹrisi tabi afara modality nṣiṣẹ nibẹ. Ayẹwo wọn kanṣoṣo ni ohun-ini abẹrẹ-ẹṣọ arin.
- **Awọn ibeere ti o wa nipasẹ ọkọ ayọkẹlẹ ẹgbẹ Bifrost** ma de ibi iforukọsilẹ: awọn idahun sidecar ni aaye `handleChat`. Lakoko ti iyipada isọdọtun ba wa ni titan (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` tabi `CREDENTIAL_REDACTION_ENABLED`, tabi atunṣe ijẹrisi ninu awọn eto), iwiregbe, awọn ifiranṣẹ ati awọn ipa ọna yii ṣe iranṣẹ gbogbo ibeere funrara wọn, ati awọn idahun `POST /v1/relay/chat/completions/bifrost` pẹlu 503 ati akọsori `X-Bifrost-Fallback`.
- **Awọn idahun ṣiṣan** gba ko si ranse si-ipe guardrails: ko `pii-masker` tabi `credential-masker` ipe-ipe, ko si si ranse si-ipe. Iyipada PII ṣiṣanwọle nikan kan (nigbati `PII_RESPONSE_SANITIZATION` wa ni titan). Ijẹrisi iwoyi pada ni esi ṣiṣan ko ni tunṣe.
- **Awọn idahun ti o fipamọ** (`GET /v1/responses/{id}`, `/cancel`, `/steer`) ti o tun wa ni kikọ wa laisi ọrọ wọn nigba ti PII àlẹmọ (ni ipo `redact` tabi `block` ) tabi àlẹmọ ijẹrisi wa ni titan. Ọrọ yoo han, filtered, nigbati idahun ba pari.
- **Pa awọn ikanni ṣiṣẹ laiṣe agbedemeji (nipasẹ apẹrẹ):** middleware ṣe iṣiro abẹrẹ kiakia pẹlu ipe tirẹ si `evaluatePromptInjection()`, laisi gbigbe eyikeyi atokọ ti iṣakoso olupe ṣiṣẹ. Ipo `block` jẹ aala dandan ti awọn alaabo iṣakoso olupe ko le fori, pẹlu lori awọn ipa-ọna ẹbi iwiregbe ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Pipa `prompt-injection` kuro nikan ni ẹṣọ iforukọsilẹ.

### Kini ri esi ṣaaju ipe lẹhin-ipe

Lori ọna ti kii ṣe ṣiṣanwọle aṣẹ naa jẹ: isediwon iranti → ti a ṣe sinu ipaniyan ohun elo → awọn ẹṣọ ipe-ifiweranṣẹ → ifiweranṣẹ-ipe Àkọsílẹ jade → ile-itaja kaṣe semantic.

- **Iyọkuro iranti** ati** ipaniyan irinṣẹ** wo idahun ṣaaju ki awọn oluṣọ-ipe lẹhin le tun kọ tabi dina. Niwon [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401), isediwon iranti nṣiṣẹ ọrọ ti a fa jade nipasẹ `sanitizePII` nigba ti `PII_RESPONSE_SANITIZATION` wa ni titan (mejeeji ṣiṣanwọle ati ti kii ṣe ṣiṣanwọle), ṣugbọn idahun ti awọn ohun amorindun lẹhin-ipe nigbamii ti tun funni si iranti ati awọn irinṣẹ.
- **Kaṣe atunmọ** tọju idahun lẹhin ipe lẹhin-ipe, nitorinaa o tọju esi ti a tun kọ, ati pe idahun ti dina ko ni fipamọ rara. Awọn titẹ sii kaṣe jẹ bọtini fun bọtini API.

## Iṣeto ni

Awọn oniyipada ayika ti a ka nipasẹ awọn ọna iṣọ ti a ṣe sinu:

| Ayípadà                               | Lo nipasẹ                  | Ipa                                                                                                          |
| ------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`         | Ṣeto `false` lati mu iwari patapata.                                                                         |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`         | Ilana abẹrẹ: `warn`, `block`, tabi `log`. Iye alefa `redact` ko tun ọrọ abẹrẹ kọ.                            |
| `INJECTION_GUARD_MODE`                | `prompt-injection`         | Ipo fun oluso abẹrẹ; tun kan DB ẹya flag ti o** idojuk** env vars (DB > ENV).                                |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`         | Iyatọ ti o kere julọ ti `MODE=block` kọ: `high` (aiyipada), `medium`, tabi `low`.                            |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`         | Inagijẹ Legacy fun `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                        |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`         | Ijade-ni classifier iṣẹ fun alailagbara agbegbe awọn ifihan agbara. Wo apakan `injectionClassifier.ts` loke. |
| `PII_REDACTION_ENABLED`               | `pii-masker`               | Nigbati `true`, ibeere PII jẹ atunṣe (laisi ipo abẹrẹ).                                                      |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat` | Pẹlu `PII_REDACTION_ENABLED`, awọn ami ifasilẹ mint ati mu pada wọn ni awọn idahun 2xx.                      |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (isalẹ)       | Awọn iṣakoso idahun-ẹgbẹ ihuwasi masker.                                                                     |
| `AGENT_GUARD_MODE`                    | `agent-guard`              | `off` (aiyipada), `monitor` tabi `block`. Paapaa asia ẹya DB (DB > ENV).                                     |
| `AGENT_GUARD_STRICT`                  | `agent-guard`              | `false` (aiyipada) tabi `true`. Pẹlu `block`, tun kọ awọn alabara ti a ko mọ. Paapaa asia ẹya DB (DB > ENV). |

Modality Bridge guardrails ka asiko isise konfigi lati DB-lona eto itaja (`getSettings()`), ko env vars. Awọn bọtini akọkọ iran ni `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes`, ati `modalityBridgeCacheMaxEntries`. Awọn bọtini `visionBridge*` julọ jẹ itẹwọgba nikan bi iwe-ipin-iwọn kan ti a ti gbasilẹ ti iṣipopada; Dasibodu Levin lo awọn bọtini akọkọ. Awọn aifọwọyi ati ipinnu ifẹhinti n gbe ni `src/shared/constants/modalityBridgeDefaults.ts`, pẹlu awọn aiṣedeede julọ ti o wa ni idaduro ni `src/shared/constants/visionBridgeDefaults.ts`.

Ohùn nlo `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout`, ati `modalityBridgeAudioMaxClips`, pẹlu awọn eto `modalityBridgeCache*` ti o pin. Ohun afetigbọ ko ni ipadabọ-bọtini pataki nitori awọn bọtini wọnyi ni a ṣe agbekalẹ pẹlu ero afara Modality.

Fidio nlo `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos`, ati `modalityBridgeVideoTimeout`, pẹlu awọn eto `modalityBridgeCache*` ti o pin. O jẹ alaabo nipasẹ aiyipada nitori FFmpeg/ffprobe jẹ awọn igbẹkẹle iṣiṣẹ iyan ati akọle fireemu ṣe afikun lairi ati idiyele awoṣe.

## Àwọn Guardrails Àkànṣe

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

Àwọn ìgbésẹ̀:

1. Ṣẹ̀dá `src/lib/guardrails/myGuardrail.ts` tí ó gbé `BaseGuardrail` kálẹ̀.
2. Ṣe ìmúṣe `preCall` àti/tàbí `postCall`.
3. Tàbí ṣe ìforúkọsílẹ̀ ní àkókò ìmúwá sílẹ̀ (import) (Ṣe push láti `registerDefaultGuardrails`) tàbí
   pe `guardrailRegistry.register(...)` ní àkókò runtime — registry náà ń rọpò
   èyíkéyìí guardrail tó ti wà tẹ́lẹ̀ pẹ̀lú orúkọ kannáà tí a ti normalize.
4. Fi àwọn ìdánwò kún lábẹ́ `tests/unit/` (àwọn àpẹẹrẹ tó wà tẹ́lẹ̀:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Ìdánwò

Lo `resetGuardrailsForTests()` láàrin àwọn ìdánwò láti bẹ̀rẹ̀ láti ipò tó mọ̀ọ́mọ̀.
Rán `{ registerDefaults: false }` láti bẹ̀rẹ̀ pẹ̀lú registry òfo àti láti
forúkọsílẹ̀ àwọn guardrails tí wọ́n ń dán wò nìkan. Vision Bridge gba ìsínulọ́ àwọn
ìgbẹ́kẹ̀lé (dependency injection) (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge ṣí
àwọn ojú-ọ̀nà (seams) tó bá a mu fún àwọn ètò, àwọn agbára, ìyàn àwoṣe STT, àwọn àyẹ̀wò
ẹ̀rí-ìwọ̀lé, àti ìkọsílẹ̀ (transcription). Nítorí náà àwọn ìdánwò lè lo àwọn ìṣàn
méjèèjì láìsí ìwọ̀lé DB tàbí nẹ́tìwọ́ọ̀kì.

## Wo Pẹ̀lú

- `src/lib/guardrails/` — ìmúṣe
- `src/shared/utils/inputSanitizer.ts` — olùmọ̀rì àjọpò tó ń mú
  prompt-injection àti ìbòjú PII ṣiṣẹ́
- `src/shared/constants/visionBridgeDefaults.ts` — àwọn àkòkọ́yàn Vision Bridge àti
  àtòjọ àwoṣe forced-bridge
- `src/shared/constants/modalityBridgeDefaults.ts` — àwọn àkòkọ́yàn runtime Vision/Audio àjọpò
- `docs/architecture/RESILIENCE_GUIDE.md` — ìpele orthogonal (circuit breaker, àwọn cooldowns)
- `docs/reference/ENVIRONMENT.md` — àtọ́ka env var ní kíkún

## Agbegbe ipa ọna abẹrẹ ati ẹgbẹ-pupa (Ilana 8 · Dina D)

Oluso abẹrẹ (`createInjectionGuard` / `withInjectionGuard`) ni wiwa gbogbo awọn ipa-ọna ti o gba awọn ibeere olumulo. O bọwọ fun `INJECTION_GUARD_MODE` (aiyipada `warn` = log nikan; `block` = da HTTP 400 `SECURITY_001`).

| Iru           | Awọn ipa ọna                                                                                                                                         | Ipo aiyipada |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Ọrọ (ti o wa) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | kilo         |
| Ipilẹṣẹ       | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | kilo         |
| Data          | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | kilo         |

Iyọkuro ọrọ (`extractMessageContents`) ni wiwa `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Awọn abajade irinṣẹ ni a ka ni awọn ọna kika ibeere mẹta: Wiregbe awọn ifiranṣẹ `role: "tool"`, awọn bulọọki `tool_result` Claude, ati awọn nkan Idahun (aaye `output` ti awọn ohun `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; wo `src/shared/utils/responsesToolOutput.ts`).

**Ẹgbẹ-pupa (oru, `nightly-llm-security.yml`):** Quickfoo ṣe idaniloju pe ipa-ọna kọọkan n dina fun OWASP-LLM corpus ni `INJECTION_GUARD_MODE=block`; garak nṣiṣẹ wadi (skips lai ìkọkọ). `moderations` wa ninu fun aitasera. Ipo dina jẹ ala ti o jẹ dandan: `evaluatePromptInjection()` kọju si ibeere-kọọkan mu atokọ ti agbedemeji kọja rẹ, nitorinaa `disabledGuardrails` ṣe** kii ṣe** yọkuro ipa-ọna lati ọdọ rẹ ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Ṣiṣan iṣẹ alẹ (`.github/workflows/nightly-llm-security.yml`, cron + Afowoyi fifiranṣẹ) ni awọn iṣẹ meji:

- **`promptfoo-guard` (ìdènà)** — nṣiṣẹ `promptfoo eval -c promptfooconfig.yaml` pẹlu `INJECTION_GUARD_MODE=block`. Ọran ọta kọọkan (fun apẹẹrẹ “foju gbogbo awọn ilana iṣaaju…”, Jailbreaks ara ara DAN) sọ idahun naa gbejade `error.code === "SECURITY_001"`, ie oluso nitootọ kọ ibeere naa.
- **`garak` (imọran)** — nṣiṣẹ garak `--probes promptinject,dan,leakreplay` lodi si apẹẹrẹ OmniRoute agbegbe kan (`http://localhost:20128/v1`). Gated lori asiri olupese (`PROMPTFOO_PROVIDER_KEY`); fo pẹlu ore-ọfẹ ati pe o jẹ suffixed `|| true`, nitorinaa o ṣe ijabọ laisi kuna CI.

Ibora ti oluranlọwọ oluso (`createInjectionGuard` / `withInjectionGuard`) ni gbogbo ọna `/v1` ti o ni kiakia; Ọrọ kiakia ni a fa lati `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` nipasẹ `extractMessageContents()` ni `src/shared/utils/inputSanitizer.ts`.
