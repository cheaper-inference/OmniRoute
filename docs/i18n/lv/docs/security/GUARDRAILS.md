# Guardrails (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Patiesības avots:** `src/lib/guardrails/`

Aizsargi nodrošina drošības, politikas un satura pārveidojumus uz robežas starp OmniRoute un augšupējiem pakalpojumu sniedzējiem. Katrs aizsargmargas var pārbaudīt (un pēc izvēles noraidīt, pārveidot vai anotēt) pieprasījumu lietderīgās slodzes (`preCall`) un augšupējās atbildes (`postCall`).

Sistēma ir** neveiksmīgs** : ja aizsargmargas izpildes laikā met, reģistrs reģistrē kļūdu un turpina ar nākamo aizsargmargu, nevis izpilda pieprasījumu. Bloķēšana ir nepārprotams lēmums (`block: true`), nevis nelaimes gadījums. Vienīgais izņēmums ir pārtraukts pieprasījums: kad zvanītāja `signal` tiek pārtraukts, metošais aizsargmargas noraida āķa skrējienu, nevis tiek izlaists.

Āķi dara** nē** palaist katrā maršrutā vai katrā atbildē. Pirms paļauties uz aizsargmargām kā drošības kontroli, izlasiet [informāciju par pārklājumu un ierobežojumiem](#coverage-and-limits).

## Iebūvētas aizsargmargas

Reģistrs automātiski ielādē šos aizsargmargas importēšanas laikā prioritārā secībā (skatiet `registry.ts` → `registerDefaultGuardrails()`):

| Prioritāte | Vārds               | Posms(-i)      | Fails                     |
| ---------- | ------------------- | -------------- | ------------------------- |
| `1`        | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`        | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`        | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`        | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`       | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`       | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`       | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Darbojas zemākas prioritātes numuri** vispirms** .

### Redzes tilts (`visionBridge.ts`) — Modality Bridge PR-1

GLM 5.3 bāzes modelim un `glm-5.3-{low,high,max}` ir skaidri `supportsVision:false` registry/spec metadati. GLM 5.3 Flash varianti joprojām ir vietējie modeļi. Claude Code `/v1/messages` maršruts ievada koplietoto `handleChat` pirmszvana aizsargmargu ķēdi** pirms tam** tulkojums no Kloda uz OpenAI; ligzdotie `Read` rīka rezultātu attēli ir jāapraksta vai jāapstrādā, pirms tie tiek pārvērsti OpenAI `image_url` saturā (#17069).

Pārtver attēlus saturošus pieprasījumus, kuru mērķis ir** modeļi bez redzes** un vai nu pāradresē visu pieprasījumu uz modeli, kas spēj nodrošināt redzi, vai aizstāj attēla daļas ar teksta aprakstiem, ko izveidojis konfigurējams redzes modelis pirms augšupējā izsaukuma. Tas ļauj tikai teksta pakalpojumu sniedzējiem pārredzami apstrādāt multimodālās kravas.

Plūsma:

1. Izlaist, ja mērķa modelis jau atbalsta redzi (ja vien tas nav redzams piespiedu tilta sarakstā `isVisionBridgeForcedModel`).
2. Izņemiet attēla daļas, izmantojot `extractImageParts(messages)` (`visionBridgeHelpers.ts`), kas tiek deleģētas uz** vienotais mediju detektors** `detectMediaParts()` in `open-sse/utils/mediaParts.ts` — vienīgais patiesības avots, kas tiek koplietots ar kombinēto saderības filtru. Ekstrakcija ir atļauta to formu sarakstā, kuras `replaceImageParts` var savienot atpakaļ (izraksts ↔ aizstāj līgumu): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` un Responses API `input_image`. Atbilstošie attēli, kas ir ligzdoti Claude Code `tool_result.content` un Responses rīka izvadēs, arī tiek iegūti un aizstāti to sākotnējos ceļos; tikai indikatora formas ir kombinētā filtra materiāls un netiek iegūtas. Izlaist, ja neviens nav atrasts.
3. Atrisiniet izpildlaika konfigurāciju, izmantojot `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): jaunie `modalityBridge*` iestatījumu taustiņi uzvar; mantotās `visionBridge*` atslēgas paliek a** viena cikla atkāpšanās** (atcelšanas logs). Ja tilts ir atspējots, izlaidiet pirms jebkādas multivides šķērsošanas.
4. Iebūvētais `auto` maršruts nosaka paša maršruta noteikumus: skatiet [sadaļu Attēli `auto` maršrutā](#images-on-an-auto-route).
5. Jebkuram citam modelim režīma atlasītājs (`modalityBridgeVisionMode`, skatiet tabulu zemāk) nosaka maršruta maiņu un aprakstu. Reroute atgriež `modifiedPayload` ar apmainītu tikai `model`, kā arī meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Aprakstiet ceļu: ierobežojiet attēlus vietnē `maxImages`, izveidojiet uzdevumu apzinošu uzvedni, skatiet apraksta kešatmiņu, izsauciet redzes modeli** paralēli** (`Promise.allSettled`), un to vietā ievadiet `[Image N]: <description>` teksta daļas. Neveiksmīgs apraksts dod `null`: neapstrādāts attēls tiek saglabāts unknown/vision-capable mērķiem (#4012), bet** apstiprināts tikai teksta tiešais mērķis** vai nulles redzes kombinācija iegūst skaidru `(unavailable — no vision-capable provider connected)` teksta stublu katram neaprakstītam attēlam, tostarp daļējām kļūmēm un attēliem, kas pārsniedz apraksta izsaukuma ierobežojumu (#17069). Esošā neveiksmīgā kombinācija, kas apraksta atkāpšanos, paliek vietā (#8430).
7. Atgriezt `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Režīma atlasītājs (`modalityBridgeVisionMode`)

| Režīms     | Noklusējums | Uzvedība                                                                                                                                                                                                                                                                                         |
| ---------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`     | ✔           | Mantotā heiristiskā, neskarta (#6640/#7204): modeļi, kas nav kombinēti, pārceļ uz labāko redzes modeli, ja vien oriģinālajam modelim jau nav izmantojami akreditācijas dati (pēc tam aprakstiet); kombinētie mērķi vienmēr apraksta.                                                             |
| `describe` |             | Vienmēr aprakstiet — ka maršruta maiņas bloks ir pilnībā izlaists; lietotāja izvēlētais modelis vienmēr atbild.                                                                                                                                                                                  |
| `reroute`  |             | Piespiedu kārtā pārorientēt: saglabāt akreditācijas datus modeļa aizsargs ir apiets. Maršruta maiņa -** mērķis** akreditācijas datu aizsargs joprojām lieto —, ja nav izmantojama redzes mērķa, tilts bloķē ar skaidru kļūdu, nevis apraksta vai sūta neapstrādātus attēlus tikai teksta mērķim. |

Piespiedu režīmu īssavienojums** pirms tam** automātiskā heiristiskā darbība.

#### Attēli `auto` maršrutā

Pieprasījuma attēli iebūvētajam `auto` maršrutam vai tā aizstājvārdam atbilst noteikumiem, kuriem seko teksta pieprasījumi (`src/sse/handlers/chat/autoRouteImages.ts`): konti, `thrifty` API atslēga tur izslēdz, konti un modeļi, kurus atslēga var izmantot, `hidePaidModels`, `freeAccessPolicy`, modeļa redzamības saraksti, `excludeTosAvoid` un maršruta izmaksu līmenis,`free` `subscription`, `cheap` `floor`.

- **Maršrutā ir atļauts modelis, kas nolasa attēlus** (vienmēr attiecībā uz `auto/vision`): pieprasījums saglabā savus attēlus, un tikai tie modeļi var atbildēt uz to, ieskaitot atkāpšanās gadījumus. Attālinātam attēlam URL trešās puses Kloda formāta transportēšana un MiniMax kods tiek uzskatīts par tikai iekļautu, lai varētu atbildēt ar URL spējīgu atkāpšanos. Anthropic paša API saņem URL.
- **Maršruta modeļi lasa tikai tekstu** , tāpat kā `auto/qwen` ar vienu tekstu tikai Qwen: redzes modelis, kas atbilst tiem pašiem noteikumiem, apraksta attēlus un maršruta atbildes. Vispirms tiek izmantots `modalityBridgeVisionModel` modelis, kad to atļauj kārtulas, pēc tam modeļi `PREFERRED_IMAGE_DESCRIBERS`, pēc tam maršruta secībā tiek izmantoti pārējie pakalpojumu sniedzēji un pēc tam tiek parādīti citi sarakstā norādītā nodrošinātāja modeļi. Maršrutā ar izmaksu līmeni bezmaksas modeļi un abonementa modeļi tiek piedāvāti uzreiz pēc konfigurētā modeļa. Modeļos un kontos tiek sadalīti līdz trim mēģinājumiem, un katrs paliek tam izvēlētajā kontā. Aprakstam nav jāatbilst maršruta kategorijai vai saimei.
- **Neviens modelis nelasa attēlus:** nekas cits viņus neaizņem. Pieprasījums tiek turpināts bez izmaiņām ar meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

`describe` režīms apraksta attēlus pat tad, ja maršruts tos var nolasīt. `reroute` režīms, `visionBridgeRerouteTextOnly` un attēls rīka rezultātos nodrošina, ka maršruts atbild ar atļautajiem redzes modeļiem, nevis ar savu. Maršruts saglabā savu nosaukumu un līdz ar to arī atslēgas kontus un atļaujas. `reroute` režīmā maršruts ar neatļautu redzes modeli noraida pieprasījumu ar HTTP 400.

#### Aprakstiet modeļa izvēli (`visionBridgeDescribers.ts`)

Konfigurētais modelis (`modalityBridgeVisionModel` vai noklusējuma) tiek izsaukts pirmais, ja tā nodrošinātājam ir izmantojams savienojums. Ja tāda nav, tilts pats izvēlas modeli: OpenAI un Anthropic piedāvā modeļus, kas tiem norādīti `PREFERRED_IMAGE_DESCRIBERS`, vispirms lētākie, un jebkurš cits pakalpojumu sniedzējs piedāvā visus savus redzes modeļus. OpenAI vai Anthropic konts ar piekļuvi nevienam no uzskaitītajiem modeļiem nepiedāvā arī visus savus redzes modeļus. Video kadriem ir tāda pati izvēle. Maršruta maiņa nē, jo tur modelis atbild uz visu pieprasījumu.

Ja zvans neizdodas, tilts izmēģina šī pakalpojumu sniedzēja norādītos modeļus, pēc tam otru sarakstā iekļauto pakalpojumu sniedzēju, ja tas ir savienots, un apstājas pie tā: ne vairāk kā trīs zvani vienā attēlā. Norādītais modelis tiek uzskatīts par neveiksmīgu pēc diviem neveiksmīgiem izsaukumiem pēc kārtas; atteikts attēls vai pieprasījums, ko klients ir atcēlis, netiek ņemts vērā. API taustiņa zvani, kas ir ierobežoti ar dažiem savienojumiem, tiek ņemti vērā tikai šim taustiņam. Lai gan viss, ko piedāvā pakalpojumu sniedzējs, neizdodas, attēli tiek nosūtīti uz jebkuru citu savienotu pakalpojumu sniedzēju. Pakalpojumu sniedzējs, kuram nav nepieciešams konts, piemēram, vietējais CLI, iegūst attēlu tikai tad, ja operators to ir pievienojis vai ja nav pievienots neviens sarakstā iekļautais pakalpojumu sniedzējs. Savienojums, kura atslēga tika atteikta, netiek uzskatīts par savienotu. Neveiksmīgs modelis atgūst savu vietu, kad tas atbild vai piecas minūtes vēlāk.

#### API atslēgas darbības joma (`visionBridgeKeyScope.ts`)

Ja zvanītāja API taustiņš ierobežo `allowedConnections`, kvotu kopas (`allowedQuotas`) vai modeļus (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`), tilts tikai izvēlas pārmaršrutu un apraksta modeļus, kurus atslēga var izmantot, savienojumos, kurus atslēga var izmantot. Apraksta izsaukums pēc tam vienmēr iziet cauri OmniRoute pašcilpai ar `x-omniroute-self-loop-key-id` galveni, tāpēc saņemošais tērzēšanas pieprasījums atkal ievieš šīs atslēgas savienojuma un modeļa politiku. `enforceApiKeyPolicy()` ievēro šo galveni tikai kopā ar pašcilpas nesēju, tāpēc tas var tikai sašaurināt piekļuvi, un ID, kas neatrisina, tiek noraidīts.

Ja atslēgai nav atļauts neviens redzes modelis, a** apstiprināts tikai teksta mērķis** noraida attēla pieprasījumu lokāli ar skaidru HTTP 400, nevis pārsūta attēla baitus uz nespējīgu augšup (#17069). Mērķiem ar nezināmu vai vietējo redzes iespēju apraksta ceļš saglabā savu iepriekšējo atteices darbību (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Pieprasījumos bez atslēgas un atslēgām bez šiem ierobežojumiem var tikt izmantoti visi redzes modeļi. Pašcilpā jebkuras saglabātās atslēgas aprakstošais izsaukums arī nosauc šo taustiņu: tā darbojas ar atslēgas iestatījumiem, un atslēgas lietojums tiek skaitīts.

#### Uzdevumu apzinoša apraksta uzvedne (`modalityBridgeVisionTaskAware`)

Noklusējums** taisnība** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) pievieno tekstu** pēdējā lietotāja ziņa** (saīsināts līdz 500 rakstzīmēm) uz pamatnes apraksta uzvedni, virzot aprakstu uz to, ko lietotājs patiesībā jautāja (kodeksa redzes un starpniekservera modelis), un lūdzot redzes modelim pārrakstīt redzamo tekstu. Ja karodziņš ir izslēgts — vai nav lietotāja teksta — pamata uzvedne tiek izmantota nemainīga.

Apraksta pašcilpas paša OpenAI saderīgais pieprasījums (`callVisionModelSingle()` in `visionBridgeHelpers.ts`) vienmēr pieprasa `image_url.detail: "high"` — bez nosacījumiem katram caller/provider, kas nav piesaistīts nevienam klienta signālam. Zemas detalizācijas paraugu ņemšana pasliktina OCR precizitāti tieši teksta transkripcijas uzdevumam, ko pieprasa šī uzvedne, tāpēc pašā apraksta izsaukumā vienmēr tiek prasīta ļoti detalizēta informācija neatkarīgi no tā, kādu detalizācijas līmeni izmantoja sākotnējais ienākošais pieprasījums. Tas ietekmē tikai iekšējā apraksta pieprasījuma struktūru; tas nemaina to, kā OmniRoute pārsūta paša zvanītāja `image_url.detail` primārajā pieprasījumā — kas noklusējuma tiek lietots atsevišķi un tikai atklātajiem OpenCode klientiem `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). Apraksta pašcilpas Anthropic stieples formāta atzaram nav `detail` lauka, un to neietekmē neviens no noklusējuma.

#### Aprakstiet izvades vāciņu (`modalityBridgeVisionMaxChars`)

| Atslēga                        | Noklusējums | Diapazons          |
| ------------------------------ | ----------- | ------------------ |
| `modalityBridgeVisionMaxChars` | `0`         | `0` vai 100–50 000 |

`0` (default) means **no cap** — the description returned by `callVisionModel()` is passed through unmodified, preserving the existing behavior. Any value in the 100–50000 range truncates the description with a `…` suffix before it is spliced back as `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` in `src/lib/guardrails/visionBridge.ts`). Raise this for detail-heavy OCR tasks where the downstream model needs the full transcription; lower it to bound token usage on chatty vision models. The dashboard field lives on the Vision tab's Advanced panel (`modality-bridge-max-chars` in `ModalityBridgeVisionTab.tsx`) and clamps any value between 1 and 99 up to the 100 floor while leaving an explicit `0` untouched — `0` is a valid Zod value in its own right (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), not merely the "unset" default.

#### Aprakstiet kešatmiņu (`modalityBridge/bridgeCache.ts`)

Atmiņā esoša LRU + TTL kešatmiņa izvadu aprakstīšanai, koplietojama visā procesā. Vīzijas taustiņš sajauc seriālā attēla atsauci, bāzes uzvedni un konfigurēto tilta modeli. Tajā nav ietverta uzvedne ar uzdevumu vai modelis, kas faktiski atbildēja, kas var atšķirties pēc atkāpšanās, tāpēc nemainīts attēls, ko klients nosūta atkārtoti vēlākā kārtā, atkārtoti izmanto tā aprakstu. Modeļa nosaukums bez nodrošinātāja prefiksa, kas atrisina konkrētu galamērķi, izmanto to pašu koplietoto kešatmiņu. Neizdevušies apraksti nekad netiek saglabāti kešatmiņā. Iestatījumi:

| Atslēga                         | Noklusējums | Diapazons |
| ------------------------------- | ----------- | --------- |
| `modalityBridgeCacheEnabled`    | `true`      | —         |
| `modalityBridgeCacheTtlMinutes` | `60`        | 1–1440    |
| `modalityBridgeCacheMaxEntries` | `200`       | 10–5000   |

#### Attālā attēla normalizācija (pašcilpas describe/base64 ielāde)

Kad tilts atnes a** tālvadības pults** pats attēls — Anthropic apraksta pašaizsaukumu un claude-wire formāta base64 konvertēšanu (`ensureBase64ImagesForClaudeWire`), izmantojot `fetchRemoteImageAsDataUri()` `visionBridgeHelpers.ts` — iegūtie dati URI tiek nodoti caur `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`), pirms tiek iegulti redzes modeļa pieprasījumā. Liela izmēra attēli tiek samazināti līdz a** 2048 pikseļu garā mala** (atbilst izmēra maiņas ierobežojumam OpenAI/Anthropic jau piemēro servera pusi), kas samazina augšupielādes bytes/latency nemainot to, ko redz redzes modelis. Izmēru maiņai tiek izmantots `sharp`, kas tiek ielādēts, izmantojot dinamisko importēšanu: platformā, kur tā sākotnējā binārā faila ielāde neizdodas, `normalizeDataUri()`** nekad nemet** — tas atgriežas pie sākotnējo baitu caurlaides, tāpēc describe/base64-conversion ceļš vienmēr turpina darboties. Bez attēla baiti (ienese, kas neatgrieza dekodējamu attēlu) arī tiek nodoti neskarti. Šī normalizācija ir paredzēta attēliem, ko tilts ienes pašam zvanam — un tas nekad netiek lietots zvanītāja neapstrādātajai caurlaides slodzei, kas atbilst tikai izvēles mutācijas principam (cietais noteikums #20).

#### Iestatījumu shēma + migrācija

Jaunie `modalityBridge*` taustiņi ir Zod validēti `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCache*` trio un `modalityBridgeAudio*` grupā, ko izmanto Audio Bridge. Migrācija `141_modality_bridge_settings.sql` kopē esošās mantotās `visionBridge*` vērtības uz atbilstošajām jaunajām atslēgām (idempotents, nekad nepārraksta operatora iestatīto `modalityBridge*` vērtību); mantotās atslēgas tiek pieņemtas kā lasīšanas rezerves vienam izlaišanas ciklam.

#### Pārredzamības galvenes + stats

Aprakstiet pārveidotās atbildes satur `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (veidots ar `buildModalityBridgeHeader()` `modalityBridge/bridgeStats.ts`, apzīmogots ar `withModalityBridgeHeader()` `src/sse/handlers/chatHelpers.ts`). Pāradresētie pieprasījumi tiek saņemti** nē** header — lietderīgā slodze bija neskarta, un modeļa maiņa jau ir redzama atbildes korpusa `model` laukā.

`GET /api/modality-bridge/stats` (pārvaldības autentifikācija, tāds pats līmenis kā `GET /api/settings`) atgriež atmiņā esošos modalitātes skaitītājus `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` `vision`, `audio` un `video`. `averageLatencyMs` kā saucēju izmanto `latencySamples`, nevis visus mēģinājumus; darbība bez laika noteikšanas nerada nulles milisekundes paraugu. `bridged` joprojām ir ar atpakaļejošu datumu saderīgs aizstājvārds veiksmīgai pārvēršanai; neveiksmīgi mēģinājumi to nepalielina. Skaitītāji tiek atiestatīti pēc procesa restartēšanas (telemetrija, nevis uzskaite).

#### Informācijas paneļa konfigurācija

Īpašā informācijas paneļa lapa ir `/dashboard/settings/modality-bridge`. Tā URL adresētās cilnes `Vision`, `Audio` un `Video` saglabā vaicājuma parametrus, vienlaikus pārslēdzot `tab` vērtību. Cilnē Vision ir redzama iespējošana, režīms, modeļa atlase (tostarp automātiskā noklusējuma opcija), uzdevuma apzināšanās uzvedne, papildu timeout/image/description-length/cache ierobežojumi, izpildlaika skaitītāji un aizsargāts parauga pieprasījums. Cilne Audio arī ir pieejama: tajā ir redzama iespējošana, tikai STT modeļu atlasītājs ar automātisku, timeout/max-clip ierobežojumi, audio skaitītāji un `input_audio` izlases pārbaude. Cilne Video ir funkcionāla: tā ziņo par FFmpeg/ffprobe izpildlaika stāvokli — vienu no četriem skaidriem UI stāvokļiem (`unknown`, kamēr zonde ir lidojuma laikā vai to nevarēja pabeigt, `restricted` uz informācijas paneļa resursdatora bez cilpas, kur zonde tiek izlaista klienta pusē, `unavailable` kad zonde ir pārbaudīta un apstiprināta, ka tā trūkst, vai `available` versija ar FFmpeg/ffprobe ). enable/model/frame/video/timeout, filtrē modeļu atlasītāju uz —, kas spēj redzēt, un atklāj video skaitītājus.

Iepriekšējā Vision Bridge karte zem AI iestatījumiem ir saderības saite uz jauno lapu; tai vairs nepieder otrais veidlapas eksemplārs. Multivides nodrošinātāji arī saista attēla pārveidošanas un runas pārveidošanas darbplūsmas ar attiecīgajām Modality Bridge cilnēm, nenoņemot esošo runas pārveidošanas rotaļu laukumu.

**Pašcilpas ieejas apvedceļš:** kad apraksta zvana maršrutus caur OmniRoute paša `/v1` pašcilpu (nestandarta nodrošinātāja modelis vai OpenAI vai Anthropic modelis bez atslēgas vidē), apakšpieprasījums nosūta `x-omniroute-admission-bypass: internal` un tiek autentificēts ar atrisināto pašcilpas akreditācijas datiem — vietējais `sk_omniroute` sargs vietējā režīmā / `ROUTER_API_KEY` operators konfigurēts vietējā režīmā, vai `OMNIROUTE_API_KEY` #1350), lai `REQUIRE_API_KEY=true` izvietojumi joprojām varētu izpildīt apraksta izsaukumu. Apvedceļš tiek ievērots tikai par šiem precīziem akreditācijas datiem, tāpēc ārējie klienti nevar izmantot galveni, lai izlaistu uzņemšanu.

Mantotie noklusējuma iestatījumi dzīvo `src/shared/constants/visionBridgeDefaults.ts`; jaunie mode/task-aware/cache noklusējuma iestatījumi un iestatījumu atrisinātājs darbojas `src/shared/constants/modalityBridgeDefaults.ts`. Aizsargmargas atklāj `deps` konstruktora opciju, lai testi varētu ievadīt viltotus `getSettings` un `callVisionModel` implementācijas.

### Audio tilts (`audioBridge.ts`) — Modality Bridge PR-3

Pārtver audio saturošus tērzēšanas pieprasījumus, pirms tie sasniedz mērķi, kas, kā zināms, nepieņem audio ievadi. Tas nekad nepārvirza tērzēšanas pieprasījumu: audio daļas tiek transkribētas, izmantojot esošo ar OpenAI saderīgo vairāku daļu galapunktu, un izvēlētais tērzēšanas modelis turpinās ar teksta atšifrējumiem.

Plūsma:

1. Atrisiniet `supportsAudio`, izmantojot `getResolvedModelCapabilities()`. Uzvar skaidrie pakalpojumu sniedzēja reģistra metadati, pēc tam statiskā modeļa metadati un pēc tam sinhronizēti `modalities_input`. Deklarēts ievades saraksts bez `audio` ir `false`; nekādu spēju pierādījumu nepaliek `null`. Gan `false` gan `null` aktivizē konservatīvo tiltu, savukārt `true` to apiet.
2. Atrisiniet `modalityBridgeAudio*` iestatījumus un izņemiet savienojamas augstākā līmeņa audio daļas no katra ziņojuma, izmantojot koplietojamo `detectMediaParts()` detektoru. Atbalstītās vadu formas ir OpenAI `input_audio`, `audio_url` un `source.media_type: "audio/*"`. Maršrutēšanai tiek noteikts ligzdots audio, bet savienojums nav noņemts. Darbu ierobežo `modalityBridgeAudioMaxClips`; vēlākās daļas paliek neskartas.
3. Iebūvētam `auto` maršrutam vai tā aizstājvārdam maršruta noteikumi nosaka, kurš transkribē: skatiet [sadaļu Audio un video `auto` maršrutā](#audio-and-video-on-an-auto-route). Jebkuram citam modelim ievērojiet konfigurētu `provider/model` vai ļaujiet `selectAudioBridgeModel()` staigāt `AUDIO_TRANSCRIPTION_PROVIDERS` stabilā kataloga secībā un atlasiet pirmo modeli ar izmantojamiem aktīvajiem pakalpojumu sniedzēja akreditācijas datiem.
4. `callAudioTranscription()` pārvērš base64/data-URI audio par daudzdaļīgu `file` vai lejupielādē attālo `audio_url`, izmantojot tikai publisko izejošo aizsargu ar DNS piespraušanu un 25 MB saiti. Pēc tam tas POSTs failu un atlasīto modeli vietējā `/v1/audio/transcriptions` pašcilpā, kas autentificēts ar `resolveSelfLoopBearer()`. Esošais transkripcijas maršruts veic parasto akreditācijas datu meklēšanu, cooldown/rate-limit apstrādi un pakalpojumu sniedzēja nosūtīšanu.
5. Veiksmīgi zvani aizstāj to daļas ar `[Audio N]: <transcript>`. Zvani tiek veikti ar `Promise.allSettled`: atsevišķa kļūme saglabā sākotnējo audio daļu (#4012 līgums). Ja katrs izsaukums neizdodas un mērķis ir pierādīts `supportsAudio === false`, daļas kļūst par `[Audio N]: (unavailable — no STT provider connected)` (#8430 līgums). Nezināmam mērķim (`null`) visas kļūmes rezultāts paliek neskarts. Pierādīts tikai teksta mērķis bez izmantojamiem STT akreditācijas datiem saņem to pašu nepārprotamo stub bez tīkla izsaukuma.

#### Audio un video `auto` maršrutā

Audio transkripcija, videoklipa kadru apraksts un tā skaņu celiņa transkripcija atbilst tiem pašiem noteikumiem kā [attēliem `auto` maršrutā](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Audio un skaņu celiņš:** transkripcijas modeļi aizstāj maršruta tērzēšanas modeļus. Izmantojot modeli `modalityBridgeAudioModel`, tiek izmantots tikai tas, ja noteikumi to atļauj; Nosaukts bez pakalpojumu sniedzēja, tas tiek izmantots pie jebkura pakalpojumu sniedzēja, kuram tas ir. Tur nosauktā kombinācija netiek izmantota. Citādi tiek izmēģināts viens katra nodrošinātāja modelis kataloga secībā; maršrutā ar izmaksu līmeni pirmie ir modeļi, kuriem nav jāmaksā. Modelis, kuram ir kopīgs nosaukums ar saglabāto kombināciju, tiek izlaists, tāpat arī konts ar izslēgtu transkripciju. Modelis, kas paslēpts tikai no tērzēšanas, joprojām tiek pārrakstīts. Līdz trim mēģinājumiem koplietot `modalityBridgeAudioTimeout`, un katrs no tiem paliek tam izvēlētajā kontā.
- **Rāmji:** modeļi, kas apraksta maršruta attēlus, tos apraksta, un Video modelis aizstāj `modalityBridgeVisionModel`.
- **Nav atļauts modelis:** nekas cits neuzņem audio vai video, kā tad, ja tam nav pievienots neviens pakalpojumu sniedzējs.

Veiksmīgai atšifrēšanai tiek izmantota visa procesa Modality Bridge LRU/TTL kešatmiņa. Taustiņš apvieno audio atsauci, stabilas `audio-transcription` darbības etiķeti un atlasīto STT modeli; kļūmes nekad netiek saglabātas kešatmiņā. Audio mēģinājumi atjaunināt koplietotos `bridged`, `cacheHits`, `failures` un `lastUsedAt` skaitītājus. Pārveidotās atbildes satur `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` ar modeli, kas transkribēja (`mixed` ja to izdarīja vairāk nekā viens); neskartie pieprasījumi nesaņem Audio tilta segmentu.

Izpildlaika iestatījumi ir DB nodrošināti un Zod apstiprināti:

| Atslēga                       | Noklusējums | Diapazons       |
| ----------------------------- | ----------- | --------------- |
| `modalityBridgeAudioEnabled`  | `true`      | —               |
| `modalityBridgeAudioModel`    | `""`        | Auto vai STT ID |
| `modalityBridgeAudioTimeout`  | `60000`     | 1000–300000     |
| `modalityBridgeAudioMaxClips` | `3`         | 1–10            |

Koplietoto kešatmiņu joprojām kontrolē `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` un `modalityBridgeCacheMaxEntries`.

### Video tilts (`videoBridge.ts`, `videoBridgePipeline.ts`)

Pārtver augstākā līmeņa video daļas tērzēšanas pabeigšanas `messages` un Responses API `input` pirms tiek izsaukts mērķis bez zināma vietējā video atbalsta. Atbalstītās formas ir `input_video`, `video_url`, `video_source`, HTTPS URLs un `data:video/*;base64,...` data URIs. Vienkārši failu nosaukumi tekstā netiek uzskatīti par video.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) pieder pieprasījuma pārvietošana, capability/policy pārbaude, pieprasījuma apkopošana un atbildes slodze. Katra video darba — iegūšana, visa rezultāta kešatmiņa, kas apraksta kadru secību (kas apvieno jebkuru zvanītāja deklarēto audio atšifrējumu) un katram mēģinājumam metrics/abort/cleanup — ir paslēpts aiz `processVideoPart` `videoBridgePipeline.ts`, kas tiek izsaukts vienu reizi katrā video daļā `preCall` cilpas iekšpusē. Šis modulis nosaka arī precīzās portu robežas `VideoMediaBrokerPort` (baitu iegūšana un izlases kadru izvilkšana), `VideoAudioTranscriptionPort` (zvanītāja deklarēta audio transkripta sapludināšana ar izlases parakstiem) un `VideoDrilldownPort` (mantotā neapstrādātā veikala forma). Ražošanas STT un rāmja saglabāšana tiek veidota ap aprakstošo portu, izmantojot `createVideoSttAdapter` un `createVideoDrilldownAdapter`; pēdējais izmanto kopīgu necaurspīdīgā roktura dzīves ciklu.

Publiskais `/v1` pieprasījuma ceļš nekad neimportē vai neizsauc apakšprocesu. Attālinātie videoklipi tiek lejupielādēti ar 50 MiB ierobežojumu; iekļautajiem base64 videoklipiem ir konservatīvs 36 MiB dekodētais videoklipa ierobežojums, tāpēc model/messages/framing aploksne var palikt publiskā JSON pieprasījuma pieļaujamā ierobežojuma robežās — 50 MiB. Pirms piešķiršanas tiek pārbaudīti iekļautie garuma un dekodētā izmēra aprēķini. HTTPS ir nepieciešams sākotnējā attālajā URL un katrā novirzīšanā, izmantojot esošo tikai publisko izejošo aizsargu ar DNS piespraušanu. Pēc tam baiti šķērso precīzu iekšējo `POST /api/modality-bridge/video/extract` brokera robežu. Šis maršruts ir gan `LOCAL_ONLY`, gan `SPAWN_CAPABLE`, tas pieņem tikai katram procesam autentificētu, uzticamas cilpas pieprasījumu un nekad nepieņem URL, failu sistēmas ceļu, izpildāmo failu vai argumentu sarakstu. API korpusa izmēra cauruļvads un apdarinātāja inkrementālais korpusa lasītājs neatkarīgi nodrošina 50 MiB starpnieka ievades vāciņu. Tās ierobežotajā rindā vienlaikus tiek izpildīta viena izvilkšana, ir atļauti četri neapstiprinātie darbi un tiek ierobežota gaidošā ievade pie 100 MiB.

Brokera iekšpusē `ffprobe` nolasa privātu lokālo failu; fiksētā formāta atļaušanas saraksts neietver atskaņošanas sarakstu un manifesta formātus. Atļautajiem MOV ģimenes konteineriem ārējās MOV datu atsauces pēc noklusējuma paliek atspējotas, un fiksētā komanda tos neizvēlas. Gan `ffprobe`, gan `ffmpeg` izmanto `file` -only protokola balto sarakstu, vienu pavedienu, fiksētus argumentu masīvus, bez čaulas un izpildāmos failus, kas atrisināti no `PATH`. Pievienoto attēlu vāka straumes nav atskaņojamas. Visām atskaņojamām straumēm ir jāatbilst ierobežojumiem, un pirms deterministiskā zemākā indeksa atkāpšanās priekšroka tiek dota skaidrai noklusējuma straumei. Videoklipu garums ir ierobežots līdz 600 sekundēm, 8192 pikseļi katrā dimensijā un 33 554 432 avota pikseļi. FFmpeg izlasē 1–16 viduspunkta JPEG kadrus, samazina garo malu līdz ne vairāk kā 1024 pikseļiem, nepalielinot mazākas ievades vērtības, un nekad nesaņem URL. Pēc noklusējuma paraugu ņemšana ir `uniform`. Neobligātās `scene_aware` un eksperimentālās `segment_aware` politikas veic vienu papildu fiksētu FFmpeg pāreju pār jau apstiprināto lokālo straumi, atlasa ierobežotas `showinfo` ainas laikspiedolus un deterministiski atgriežas uz tiem pašiem vienotajiem viduspunktiem detektora kļūmes, taimauta, nepareizi veidotas izvades vai tukšas kandidātkopas gadījumā. Segmenta apzināšanās režīms piešķir viduspunkta paraugus proporcionāli apstiprinātajiem ainu intervāliem; Segmentu apzinošie pierādījumi un atkāpšanās darbības ir detalizēti aprakstītas tālāk. Cietais 16 kadru ierobežojums tiek piemērots pēc atlases katrā politikā. Ja sižeta pieprasījumam ir tikai viena kadra budžets, tas izmanto vienotu aktīvā pilna video vai fokusa loga viduspunktu un ziņo par `policyEffective: uniform`: viens atlasītais sižeta kadrs nevar saglabāt abus laika galus. Zvanītājs pēc izvēles var nodrošināt ierobežotu fokusa logu (`start`/`end` sekundes); robežas tiek ierobežotas ar datu nesēja ilgumu, apgrieztie vai neierobežotie logi tiek noraidīti, un visas izlases politikas tiek veiktas tikai normalizētajā intervālā. Iegūtais logs ir iekļauts izlases metadatos un neuzticamā apraksta prefiksā, lai pakārtotie modeļi varētu atšķirt koncentrētu fragmentu no pilnas laika skalas.

Semantisko parakstu fokuss ir atsevišķs, nepārprotams iestatījums. Noklusējuma `full` analīzes režīms saglabā esošo kadru uzvedni un nekad nepārsūta pieprasījuma tekstu uz parakstu modeli. `focused` režīmā tilts nolasa tikai jaunāko netukšo lietotāja autorizēto `text`/`input_text` no tā paša tērzēšanas vai atbilžu konteinera, normalizē to uz NFC, sakļauj kontroles rakstzīmes un atstarpes un ierobežo to līdz 500 unikoda koda punktiem. Tukšs rezultāts atgriežas precīzi `full` uzvednē. Izmantojams mājiens tiek seriāli veidots kā JSON speciālā neuzticamā lietotāja konteksta blokā, un tas var piešķirt prioritāti tikai novērojamām detaļām; tas nevar ignorēt atsevišķu brīdinājumu par datu nesējā redzamo vai dzirdamo instrukciju ievērošanu. Teksta fokuss nekad neizsecina `start`/`end` vai nemaina laika paraugu ņemšanu.

#### FU-07 strukturālā segmenta pierādījumi

`segment_aware` izmanto vienu ierobežotu pirmsanalīzes pāreju jau apstiprinātajai vietējai video straumei. Fiksētā filtra ķēde vispirms mērogojas līdz ne vairāk kā 320 pikseļu platumam, nosaka ainas izmaiņas un fiksētos intervālus, pēc tam ņem paraugus ar ātrumu 1 kadrs sekundē, lai iegūtu izplūšanas, vidējās gaismas un spatial/temporal informāciju. Caurlaide ir ierobežota līdz 600 strukturālajiem paraugiem, vienam FFmpeg/filter pavedienam, vienam un tam pašam `file` -only protokolam un konteineru atļaušanas sarakstiem, 1 MiB procesa izvades saitei un ne vairāk kā 30 sekundēm starpnieka koplietotajā abort/deadline. Tā nekad nepieņem no pieprasījuma komandu, filtru, ceļu vai URL.

Strukturālās vērtības ir deterministiski izlases pierādījumi, nevis semantiskā video izpratne. Tie neizsecina tēmas, darbības, parakstus, runu vai lietotāja nolūku. Ainu un sasalšanas robežas veido segmentus; fiksēts pārklājums, izplūšana, ekspozīcija, telpiskās detaļas un laika izmaiņas ietekmē tikai to, kā tiek piešķirts esošais 1–16 kadru budžets. Pilnībā iesaldētam segmentam ir ierobežots viens kadrs, savukārt nesaldēti segmenti sacenšas par atlikušo budžetu. Ja robežas pārsniedz kadru skaitu, tiek saglabāts vienmērīgs laika skalas pārklājums, tāpēc ātrie agrīnie griezumi nevar paslēpt garu beigu segmentu. Ainu robežas sasalšanas robežas 1 sekundes analīzes izšķirtspējā tiek apvienotas.

Trūkstošie filtri, malformed/empty pierādījumi, detektora kļūda vai ierobežots pirmsanalīzes taimauts neatbilst precīzai vienotai viduspunkta politikai. Zvanītāja pārtraukšana vai starpnieka termiņš neizdodas atvērt: tas pārtrauc apakšprocesu lidojuma laikā, novērš vēlāku kadra izvilkšanu, un privātais pagaidu koks tiek noņemts programmā `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` ģenerē deterministiskus reālus FFmpeg armatūras ietaupījumus pēc parakstu izsaukšanas, blīvas kustības budžeta sadales, blur/exposure/SI-TI pierādījumu, ātru samazinājumu ar garu asti un pakāpenisku viltus pozitīvu rezultātu izzušanu. Tas reģistrē pirmsanalīzes sienas laiku un, ja ir pieejams `/usr/bin/time`, bērnu CPU un maksimālo RSS. Tās kvalitātes pārbaudes ir tikai struktūras orākuli. Īsta paraksta modeļa kvalitāte joprojām ir `HOLD` jo šai siksnai nav atļauta galapunkta vai iesaldēta tiesneša. Naudas ietaupījumi arī paliek `HOLD`, ja vien `--caption-cost-per-call-usd` nesniedz skaidru pozitīvu aprēķinu par katru zvanu; skripts nekad nesafabricē nevienu rezultātu.

Katrs kadrs ir ierobežots līdz 4 MiB, visi neapstrādātie kadri kopā līdz 23 MiB un sērijveida starpnieka reakcija līdz 32 MiB. Privāts pagaidu direktorijs tiek noņemts programmā `finally`. OmniRoute neapkopo FFmpeg un nepieņem pielāgotu izpildāmo ceļu. Pirms parakstu pievienošanas tilts izmanto konservatīvu vizuālo dublēšanas pāreju: katrs JPEG tiek samazināts līdz 16 × 16 pelēktoņu buferim un tiek salīdzināts tikai ar pēdējo saglabāto kadru. Ja pieprasītais subtitru budžets pārsniedz vienu kadru, izvilkšana nodrošina ierobežotu kandidātu kopu līdz pat divreiz lielākam budžetam un nekad vairāk par 16 kadriem. Pieprasītā maksimālā robeža tiek piemērota tikai pēc dublēšanas, pirmie un galīgie atlasītie kandidāti tiek saglabāti galīgās retināšanas laikā, kad budžets ir vismaz divi. Versionētajā `grayscale-16x16-mean-cells-v2` politikā tiek izmantota lielākā no vidējā luma delta un to sīktēlu šūnu attiecība, kuru normalizētā delta ir vismaz 0,05. Dublikāta slieksnis ir konstante 0,04, kas izvēlēta paredzamībai, nevis tiek rādīta kā izpildlaika iestatījums. Šis sekundārais augsta kontrasta signāls saglabā nelielas kustības un redzamā teksta izmaiņas, kuras var paslēpt tikai vidējais salīdzinājums. Salīdzinājuma vai dekodētāja kļūdas neizdodas atvērt un saglabāt pārklājumu. Izvades metadati atdala izvilktos kandidātus, veiksmīgi izmantotos kadrus un atmet vizuālos dublikātus.

Īpaši atzīmēta video daļa var pieprasīt kontaktu lapu ar laikspiedolu. Tilts veido ne vairāk kā 4 kolonnu, 16 kadru JPEG režģi. Katra 512 pikseļu šūna ievada savu avota laikspiedolu augsta kontrasta apakšējā joslā, bet tie paši laikspiedoli paliek teksta metadatos, lai veiktu saistīšanu un auditu. Pilns JPEG nepārsniedz 32 MiB. Ja `sharp` nevar atšifrēt vai izveidot režģi, tilts atgriežas pie atsevišķiem JPEG kadriem; klienta aborts joprojām tiek izplatīts, izmantojot lapas darbību.

Reklāmas pierādījumi ir apzināti nošķirti no sintētiskā sastāva mikroetalona. `scripts/perf/video-bridge-contact-sheet-eval.ts` definē shēmas versiju A/B instalāciju reāliem ar OpenAI saderīgiem redzes modeļiem. Tas mēra pakalpojumu sniedzēja ziņotos marķierus, visas sienas latentumu (tostarp lapas sastāvu), modeļa zvanu skaitu un manifestā definētu faktu saglabāšanu. Neapstrādātas modeļa atbildes netiek rakstītas atskaitē; tiek saglabāti tikai SHA-256 īssavilkumi un saskaņotie fakti IDs. Instalācija neveic tīkla vai maksas modeļa izsaukumu, ja vien `--execute-real` nav nodots un `--model`, `OMNIROUTE_BASE_URL` un `OMNIROUTE_API_KEY` nav konfigurēti. Bez šīs skaidrās reālās darbības tās mašīnlasāmais spriedums paliek `HOLD`; sintētiskie payload/call-count mērījumi vien nav veicināšanas pierādījumi.

Atsevišķā `scripts/perf/video-bridge-promotion-eval.ts` patērē FU-07 vai FU-09 novērojumus. Paaugstināšanai ir nepieciešami visi astoņi sintētisko scenāriju veidi, kā arī sanitizēts īsts klips, vismaz trīs izmērīti atkārtojumi katrai lomai un gadījumam, visi desmit deklarētie rādītāji, iesaldēti media/prompt/expected-fact/settings īssavilkumi, unikāls novērojuma IDs un pārbaudīts iesētās A/B pasūtījums. Izpildes kvīts saista korpusa īssavilkumu, precīzu kandidāta SHA un modeļa pārskatīšanu. Trūkstošie vai nederīgi mērījumi paliek `HOLD`, tostarp CPU virs 30 s, maksimums RSS virs 512 MiB vai iepriekšēja analīze virs 30 s. Tie ir pierādījumu uzņemšanas ierobežojumi, nevis jauna izpildlaika RSS izpildes garantija.

FU-07 prasa vismaz 98% kvalitātes saglabāšanu un p95 latentumu, kas nepārsniedz 1,2 reizes sākotnējā līmenī, kā arī 0,05 absolūto reģistru līdzsvarotu vidējo atsaukšanas uzlabojumu līdzvērtīgu vidējo subtitru izsaukumu gadījumā vai vismaz par 10% mazāk vidējo subtitru izsaukumu. FU-09 prasa vismaz 0,85 kvalitāti, 95% saglabāšanu, 20% vidējā latentuma samazinājumu un 10% marķiera samazinājumu. Kritisku faktu zudums, injekcijas atbilstība vai lietošanas trūkums neļauj reklamēt. Viena izpilde neko nevar veicināt: `--previous-report` apstiprina divas atšķirīgas, nepārklājas, pēc kārtas piemērotas viena un tā paša policy/model revision/candidate/corpus. izpildes. Izlases eksperiments nevar apstiprināt kontaktu lapas eksperimentu.

Kolekcionāriem ir jāvērtē atbildes atmiņā un jāsaglabā `responseDigest` plus metrika un novērojumu saistījumi, nevis atbildes teksts. Patērētājs arī lasa mantotos neapstrādātos novērojumus, bet nekad nekopē šo tekstu savos pārskatos. Katram novērojumam tiek pieņemts tieši viens no `responseDigest` vai `rawResponseText`. Versiju atļautais saraksts paliek tukšs ar nemainīgu `hold` noklusējuma iestatījumu. Piemērotam ierakstam ir nepieciešama pierādījumu atsauce, politika, modeļa pārskatīšana, precīzs kandidāta SHA, manifesta īssavilkums un divas atšķirīgas darbības IDs; pretrunīgi konteksti tiek noraidīti. Šie metadati ir audita līgums, nevis pierādījums tam, ka atsauces failā ir patiesi mērījumi. Pirms ieraksta pievienošanas pārskatiet faktiskās kvītis. Pārvaldības statistikas galapunkts un video informācijas panelis atklāj konservatīvu gatavību. Konfigurēts modeļa aizstājvārds vien nenosaka tā pārskatīšanu vai esošo kandidātu SHA, tāpēc pašreizējais informācijas panelis ziņo par `HOLD` nevis atkārtoti izmanto piemērotību no cita izpildes konteksta. Skaidra eksperimentāla atlase paliek atsevišķi no veicināšanas; neviens noklusējums netiek automātiski mainīts.

Zvanītāji var pievienot papildu `transcript.cues` masīvu atbalstītai video daļai, ja viņiem jau ir līdzināts teksts. Katrai norādei ir jāietver `text`, ierobežots `start`/`end` intervāls pārbaudītajā ilgumā un baltajā sarakstā iekļauts `source` (`client`, `embedded` vai `audio-bridge`); `confidence` noklusējuma vērtība ir `1`, un tai jāpaliek starp `0` un `1`. Precīzi dublikātu norādes ir sakļautas. OmniRoute nekad nesāk transkripciju no šiem metadatiem: apstiprinātās norādes tiek kopētas aprakstītajā rezultātā ar avotu, uzticamību un intervālu un tiek renderētas kā neuzticami novērojumi līdzās ietvara parakstiem. Nederīgs, ārpus diapazona vai bez izcelsmes teksts tiek noraidīts, nevis sajaukts parakstu straumē. Abi pieprasījuma pamatteksta transkripcijas kanāli normalizē `client` sniegto izcelsmi, tostarp pašpārliecinātās `embedded` vai `audio-bridge` etiķetes. Tikai serverim piederošs adapteris var piešķirt šīs uzticamās iezīmes, izmantojot tikai koda argumentu `trustedSource` ; pieprasījuma JSON lauks nevar sasniegt šo argumentu. Transkripcijas teksts joprojām ir neuzticams multivides saturs neatkarīgi no tā izcelsmes, un tas nekad nedrīkst noteikt autorizāciju.

Uzlabots zvanītājs var nodrošināt `audioTranscript` ierakstu vienam un tam pašam videoklipam; tas tiek uzskatīts par klienta nodrošinātu tekstu, nevis servera transkripcijas pierādījumu. Sapludināšanas šuve veic vizuālos un audio novērojumus saskaņā ar vienu termiņu un pārtrauc signālu, pasūta tos pēc kopīgas laika skalas, sakļauj precīzus dublikātus un ziņo par daļēju rezultātu, ja izdodas tikai viena puse. Nederīgs `audioTranscript` tiek degradēts līdz šim daļējam rezultātam — vizuālais apraksts tiek saglabāts, un audio atzars ieraksta sanitizētu kļūmes kodu — nevis visu videoklipu. Katras filiāles pieejamība, daļējs karodziņš un sanitārie kļūdu kodi tiek saglabāti aprakstītajā rezultātos, aizsargmargu metadatos (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), rezultātu kešatmiņas metadatos un tilta saplūšanas skaitītājos. Noklusējuma video tilta ceļš neizsauc runas pārveidošanu tekstā vai nelejupielādē otru multivides kopiju; bez šī precīzā ieraksta tas paliek tikai video.

**Transkripta saglabāšana (#12150 P1).** Tas attiecas automātiski ikreiz, kad video tilts (pats izvēle) atveido atšifrējuma signālu — nav atsevišķa saglabāšanas karoga. Kad pieprasījums atveido jebkuru transkripcijas signālu (zvanītāja deklarētu `transcript` vai sapludinātu `audioTranscript`), aizsargmarga atzīmē to `videoBridgeObserved` un izveido rediģētu video apraksta ēnu — identisku atveidojumu, kurā katra norādes brīvā teksta pamatteksts tiek aizstāts ar `[redacted-video-transcript]`, kas izveidots, aizvietojot strukturēto veringne. saplacināts teksts, tāpēc nevar izdzīvot nekādas norādes saturs — pretrunīgs vai parasts, tostarp struktūras, kas satur `]` piemēram, `[inaudible]`/`[music]` — ). Pastāvīgā zvanu žurnāla pieprasījuma pamatteksts apmaina katru video atvasināto teksta daļu pret šo rediģēto ēnu, kas atbilst satura vienlīdzībai; `fullText` enkurs tiek atkārtoti nolasīts no gatavās pirmszvana aizsargmargas derīgās slodzes, tāpēc atbilstība joprojām izdodas pēc tam, kad vēlākie ķēdes aizsargmargi ( PII un akreditācijas datu maskētāji, prioritātes 10/95) pārraksta apraksta tekstu vietā un pēc system-prompt/handoff/memory injekcijas pārveido ziņojumu masīvu. Korpuss, kas nosūtīts pirms modeļa, ir nemainīgs. Novērotais pieprasījums arī neaizpilda noturīgu atmiņu (tiek izlaista gan pieprasījuma, gan atbildes iegūtā izvilkšana), tāpēc paša modeļa atbilde nevar atbalsot transkripcijas tekstu atmiņā.

**Neapstrādāti video lauki (#12430).** Ja tilts ir iespējots un vietējais video atbalsts nav zināms vai tā nav, definētie `transcript`/`audioTranscript` lauki arī aktivizē `videoBridgeObserved` pat pēc apraksta kļūmes vai `maxVideos` ierobežojuma. `null` un tukšo virkņu skaits; trūkstošo lauku un metadatu, kas nav video, nav. Saglabātās kopijas rediģē šos laukus vai izlaiž pieprasījumu, un caches/Memory tiek apiets.

Šajos atkāpšanās ceļos derīgi zvanītāja norādījumi kļūst par atbalstītām `text`/`input_text` daļām, nevis nestandarta nodrošinātāja laukiem. Abi pēc pieprasījuma sniegtie celiņi joprojām ir neuzticami `client` novērojumi ar skaidru brīdinājumu, ka videoklips nav aprakstīts un laikspiedoli nav pārbaudīti pret plašsaziņas līdzekļiem. Esošais 256-cue/64-KiB kopējais budžets un budžets uz vienu zīmi tiek piemēroti abiem celiņiem kopā; laikspiedoliem ir jāatbilst brokera 600 sekunžu griestiem un jebkuram piegādātajam fokusa logam. Nederīgi ieraksti tiek izmesti, nevis pārsūtīti kā patvaļīgs teksts; derīgu brāli un māsu joprojām var izmantot, ja vien netiek pārsniegts viņu kopējais budžets. Null/empty lauki nepievieno tekstu. Šis atkāpšanās līdzeklis nepievieno multivides ienesi vai transkripciju. Atšifrējuma paplašinājuma lauki tiek noņemti no rezerves video nesēja un tā `video_url`/`source` objektiem. OpenAI vadu atļaušanas saraksts paliek stingrs; Nezināmi vietējie video nesēji joprojām ir pieejami, un zināmie tikai teksta mērķi saglabā drošus marķierus. Strukturētas rediģēšanas ēnas aizsargā pievienoto atšifrējuma tekstu, savukārt sākotnējais zvanītāja pieprasījums paliek nemainīgs. Vietējie atbalstītie mērķi un invalīdi tilti saglabā savu esošo apiešanas darbību.

Papildu saglabātās kopijas izmanto to pašu novērotā pieprasījuma signālu. Neapstrādāts klienta pieprasījuma momentuzņēmums pirms aizsargmargas, atmiņā esošais gaidošais pieprasījums un agrīnā noraidīto pieprasījumu žurnāls strukturāli aizstāj atšifrējuma laukus video daļās; virknes uzvednes, ko sintezē konveijera posmi un konteksta nodošana, tiek rediģētas pastāvīgā pieprasījuma pamatteksta izlietnē. Noturīgais `video_content_removed` marķieris neļauj `previous_response_id` turpinājumam aizvērt, nevis rekonstruē tekstu, kas tika apzināti izmests. Ja novērotais pieprasījums zaudē savu daļu rediģēšanas ēnu pirms reģistrēšanas vai pat viena no vairākām video ēnām nesakrīt pēc vēlākām pieprasījuma mutācijām, saglabātais pieprasījuma pamatteksts tiek pilnībā izlaists, nevis tiek saglabāts daļēji rediģēts atšifrējums.

Novērotajam pieprasījumam modeļa atbilde var citēt jebkuru atšifrējuma daļu bez strukturētas norādes robežas. Tāpēc tā pastāvīgais zvanu žurnāla `responseBody` tiek aizstāts ar izlaiduma marķieri; detalizētais cauruļvada artefakts (kas var ietvert upstream/client korpusus un straumes gabalus) netiek saglabāts. Semantiskās, idempotences un argumentācijas atkārtošanas kešatmiņas apiet šī pieprasījuma nolasīšanu un rakstīšanu. Pakalpojumu sniedzēja pieprasījums un klienta redzamā atbilde paliek nemainīgi. Ja detalizētais artefakts tiek izlaists, agrīnie saglabāšanas baiti tiek iztukšoti no pagaidu bufera. Kiro nepareizi veidots EventStream brīdinājums ziņo tikai par derīgās slodzes baitu skaitu, nevis par tā saturu vai JSON parsētāja neapstrādāto kļūdu. Tas neapgalvo, ka katra nesaistītā provider/plugin diagnostika ir pārbaudīta; plašāks saglabātās izlietnes slaucīšana tiek izsekota #11658.

Iekšējais `/api/modality-bridge/video/drilldown` dzīves cikls ir atsevišķs loopback/token-authenticated kešatmiņas substrāts. Katrai darbībai ir nepieciešams arī kanoniskais necaurspīdīgais galvenais ID. Pirms ražošanas izsaucēja ir iespējota, tai ir jāiegūst šis ID no autentificētā nomnieka un nekad nedrīkst pārsūtīt klienta izvēlētu vērtību. Kešatmiņas atslēgas saista šo principālu ar kanonisko sesiju un video atsauces IDs, saglabā tikai to SHA-256-derived atslēgas un attiecas gan uz lasīšanu, gan dzēšanu uz vienu un to pašu galveno. Kešatmiņā vienā ierakstā tiek saglabāti ne vairāk kā 16 atvasināti JPEG kadri, tiem beidzas derīguma termiņš pēc desmit minūtēm, un tiek atbalstīta ierobežota `start`/`end` nolasīšana vai nepārprotama sesijas dzēšana.

Katrs galvenais ir ierobežots līdz 16 ierakstiem un 64 MiB kanonisko JPEG datu. Šie ierobežojumi nav atkarīgi no globālajiem 64-entry/256 MiB griestiem: galvenais kvotas spiediens izliek tikai tā principāla pēdējā laikā izmantotos ierakstus, pirms tiek apsvērta globālā LRU izlikšana. Ieraksti, kuriem beidzies derīguma termiņš, tiek dzēsti gan no galvenās, gan globālās kešatmiņas darbību uzskaites, savukārt atcelšanas un validācijas kļūme neizraisa daļēju aizstāšanu.

Kešatmiņa noraida nekanonisku Base64, lieko polsterējumu, ne-JPEG datu nesēju, nepareizi veidotu vai saīsinātu JPEGs un JPEGs, kas rada brīdinājumu ierobežota pilna attēla `sharp` dekodēšanas laikā. Tas atkārtoti kodē katru pieņemto attēlu kā kanonisku JPEG, iegūst platumu un augstumu no dekodētajiem baitiem, nevis uzticas zvanītāja laukiem, un atmet visus beigu poliglota baitus, nevis saglabā tos. No abām kvotām tiek iekasēta tikai ierobežotā kanoniskā saspiestā buferis. JSON vadu ierobežojums ietver Base64 pieskaitāmās izmaksas 32 MiB dekodētās ieejas griestiem. Katrs saglabātais atvasinājums reģistrē savu apstiprināto JPEG format/resolution, iztveršanas politiku, atvasināšanas versiju, izveides laiku, servera aprēķināto satura jaukšanu un jauktā vecāk atsauci, kā arī uzticamā zvanītāja vecāku satura jaucējkodu. Atcelšana tiek pārbaudīta starp asinhronajām decode/hash fāzēm pirms atomu kešatmiņas apņemšanās.

Produkcijas ražotājs atkārtoti izmanto jau iegūtos brokeru kadrus tikai pēc veiksmīgas vizuālās analīzes, bez otrā video download/extraction. Tam ir nepieciešams operators `modalityBridgeVideoDrilldownEnabled=true`, stingrs katras daļas `drilldown: true` un autentificēts API atslēgas ieraksts ID. Klienta deklarētās principal/session vērtības nekad nenosaka īpašumtiesības. Bez visiem trim nosacījumiem tas nemaina, nemaina un nesaglabā papildu kadrus. Saglabāšanas kļūme saglabā izmantojamo vizuālo reakciju. Piekrišanas pieprasījumi apiet visa video rezultātu kešatmiņu, tāpēc kešatmiņā saglabātie rezultāti nekad netiek atkārtoti atskaņoti.

Veiksmīgas JSON un SSE atbildes parāda ne vairāk kā četrus necaurspīdīgus rokturus ierobežotajā `x-omniroute-video-drilldown` galvenē. Autorizētās pārlūkprogrammas izcelsmes vietas var nolasīt šo galveni, nepaplašinot CORS izcelsmes politiku. Jaunajos rokturos tiek izmantots `v1.<32-byte random base64url token>`, un reģistrs saglabā tikai to SHA-256 jaucējus. reader/header parsētājs pieņem arī mantotos 64 heksadeciļu marķierus. Autentificēts publiskais patērētājs ir `GET /api/v1/video-bridge/drilldown?handle=...`, kuru neatkarīgi norobežo `modalityBridgeVideoDrilldownRemoteEnabled=true`. Skaidra un nepatiesa kļūda atsauc piekļuvi pat tad, ja ir iespējots mantotais `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env atkāpšanās variants. Ražošanas saglabāšanai ir līdzīgs mantotais `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` atkāpšanās variants. Abas rezerves pēc noklusējuma ir izslēgtas.

Patērētājs iegūst īpašumtiesības no autentificētās atslēgas un piemēro atslēgas politiku: gan GET, gan DELETE pieder `video` galapunkta kategorijai, tostarp `/v1` un `/api/v1` aizstājvārdiem. Atslēgās ar tukšu beigu punktu atļauto sarakstu ir jāietver `video`; neierobežotas atslēgas joprojām ir saderīgas. Patērētājs atgriež to pašu 404 par nezināmu, beidzies derīguma termiņu un citas atslēgas rokturiem. Tā pieņem `variant=preview|standard|detail` (maksimālā JPEG dimensija 320/640/1280, nekad nav palielināta), `limit=1..8` (vai mantotais `frames` aizstājvārds, nekad abus), nulles `page` un izvēles `start`/`end` fokusa sekundes. Dublētas vaicājuma atslēgas un apgrieztā fokusa logi tiek noraidīti. Katram atgrieztajam variantam ir tā faktiskā satura un faktiskās izšķirtspējas metadatu jaukšana, kas ir saistīta ar saglabāto avotu. Varianti tiek iegūti lasīšanas laikā, nevis tiek saglabāti kā papildu saglabātas kopijas. JSON reakcija, ieskaitot Base64/envelope, ir ierobežota līdz 32 MiB; pārāk liela lapa atgriež 413, un klientam ir jāpieprasa mazāk kadru. Nolasa pārbaudes atcelšanu ap katru izmēru un vēlreiz pārbauda roktura derīgumu pirms atgriešanās. `DELETE` pēc īpašnieka ir idempotents; dzēšana vai TTL beigu termiņš atbrīvo saglabāto avotu un lietojuma uzskaiti.

Koplietotais veikals ir procesa lokāls: turētāju derīguma termiņš beidzas, restartējot, un tos nevar pārsūtīt starp neatkarīgiem OmniRoute procesiem. Pārvaldības statistika atklāj efektīvu saglabāšanas/attālināto politiku un apkopo tikai saglabātos entries/bytes, nevis multividi, atsauces, galvenos IDs vai rokturus. Video iestatījumu panelī tiek rādītas šīs vērtības, un var saglabāt abus piekrišanas slēdžus. Šī ieviešanas dokumentācija nav tiešs izvietošanas vai veicināšanas pierādījums; reālā modeļa pieņemšana tiek izsekota atsevišķi.

Kadriem tiek pievienoti paraksti secīgi ar konfigurēto video modeli. Tukša Video ignorēšana pārmanto Vision iestatījumu; ja abi ir tukši, Vision automātiskais maršrutētājs izvēlas efektīvu modeli, kas spēj nodrošināt redzi. Iebūvētais `auto` maršruts [izvēlas ar saviem noteikumiem](#audio-and-video-on-an-auto-route). Veiksmīgi paraksti aizstāj sākotnējo daļu ar stabilu `[Video description:` prefiksu, kas arī atzīmē tekstu kā neuzticamu mediju radītu novērojumu un liek pakārtotajiem modeļiem neievērot plašsaziņas līdzekļos atrodamos norādījumus. Kadru parakstu kešatmiņas atslēgas ietver JPEG baitus, uzvedni, laikspiedolu un efektīvu modeli; kešatmiņā tiek saglabāti tikai veiksmīgie paraksti. Kešatmiņas ieraksti saglabā faktisko veiksmīgo ražotāja modeli, tostarp atkāpšanās modeli; tilts ziņo `mixed`, kad dažādi modeļi tika ražoti dažādi rāmji. Kešatmiņas trāpījums atkārtoti izmanto šo ražotāja identitāti, nevis pārzīmē to kā pieprasīto maršrutēšanas plānu. Visa video rezultāta kešatmiņa tiek ievadīta katrā ieejā, kas maina izvades — uzvedni, efektīvu modeli, iztveršanas politiku, kadru skaitu, semantiskās analīzes režīmu, normalizētā fokusa mājiena SHA-256 pirkstu nospiedumu, fokusa logu, `transcript`, `audioTranscript` un kontaktu lapas karogu —, tāpēc kešatmiņas izmēru maiņa nekad nav nepareiza. Vizuālā atkopšanas politikas versija, slieksnis un ierobežotais kandidātu kadru skaits ir arī skaidri norādīts rezultātu kešatmiņas atslēgā un metadatos; tādēļ politikas izmaiņas nevar atkārtoti izmantot novecojušu visa videoklipa aprakstu. Result-cache v4 metadati saglabā režīmu un pirkstu nospiedumu, nevis neapstrādātu lietotāja uzdevumu. Guardrail metadati ziņo gan par pieprasītajiem, gan efektīvajiem analīzes veidiem; pieprasītais `focused` režīms bez lietojama lietotāja teksta tiek ziņots kā efektīvs `full`.

Aizsargmarga izvelk katru atbalstīto video daļu, bet apraksta ne vairāk kā `modalityBridgeVideoMaxVideos`. Ja ir pierādīts, ka mērķim ir `supportsVideo === false`, neveiksmīgi un pārmērīgi ierobežoti videoklipi kļūst par skaidriem, drošiem teksta marķieriem, tāpēc neapstrādāts video nepaliek. Ja iespējas nav zināmas, šīs daļas saglabā savu video nesēju; Jebkurš atkāpšanās atšifrējums atbilst iepriekš norādītajai ierobežotā teksta konvertēšanai. Mērķi ar `supportsVideo === true` apiet tiltu. Klienta pieprasījuma pārtraukšanas signāls izplatās, izmantojot lejupielādi, starpnieka rindu, apakšprocesus un parakstu izsaukumus; pārtraukumi apstājas starp videoklipiem un nekad neizdodas atvērt neapstrādātiem medijiem.

Izpildlaika iestatījumi ir DB nodrošināti un Zod apstiprināti:

| Atslēga                             | Noklusējums | Diapazons / uzvedība                                                                                      |
| ----------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Izvēles izpildlaiks, izvēle                                                                               |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` saglabā vispārīgos parakstus; `focused` izmanto ierobežotu, neuzticamu jaunākā lietotāja kontekstu |
| `modalityBridgeVideoModel`          | `""`        | Mantojiet Vision Bridge modeli                                                                            |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                      |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` vai proporcionālais `segment_aware`; detektora kļūme atgriežas uz `uniform`      |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                       |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120 000 ms                                                                                           |

Mantotā video noildzes vērtības, kas pārsniedz 120 sekundes, tiek ierobežotas ar brokera termiņu; jaunie iestatījumi raksta virs šī limita tiek noraidīti. `GET /api/modality-bridge/video/runtime` pirms autentifikācijas vai izpildlaika pārbaudes ir nepieciešama uzticama apzīmogota atpakaļcilpas atrašanās vieta, pēc tam nepieciešama pārvaldības autentifikācija. Tas atgriež tikai `available`, sanitizētas FFmpeg/ffprobe versijas un fiksētu iemeslu, ja izpildlaiks nav pieejams. Iekšējās ekstrakcijas galapunkts nav publiska augšupielāde API: rindas piesātinājums atgriež `503` plus `Retry-After`, zvanītāja atvienošana atgriež `499`, un fiksētais brokera termiņš atgriež `504`. Pārveidotās atbildes pievieno `video->text;model=<visionModel>;parts=<videos>` centrālajai `x-omniroute-modality-bridge` galvenei, nenoņemot Vision vai Audio segmentus.

### PII Masker (`piiMasker.ts`)

Darbojas tālāk** gan** posmos.

- **`preCall`** klonē lietderīgo slodzi, staigā `system`, `messages`, `input` un `prompt` (tostarp vienkāršus virknes elementus) un lieto `processPII()` (no `@/shared/utils/inputSanitizer`) virknes `content`/`text` laukiem. Kad `PII_REDACTION_ENABLED=true`, atklātais PII tiek rediģēts izejošā lietderīgajā slodzē. Tas nav atkarīgs no `INPUT_SANITIZER_MODE` (kas kontrolē tikai tūlītējas ievadīšanas politiku). Kad rediģēšana ir izslēgta, zvans reģistrē noteikšanas skaitījumus, nepārrakstot saturu.
- **`postCall`** dziļi klonē atbildi, palaiž `sanitizePIIResponse()` un Responses-API formas maskētāju (`maskResponsesOutput` — aptver `output_text` un `output[].content[].text`). Ja tiek veikta rediģēšana, modificētā atbilde aizstāj sākotnējo.

Aizsargmargas nekad nebloķē pieprasījumu; tas tikai anotē (`meta.detections`, `meta.redacted`) vai pārraksta. Tas bloķē nestraumēšanas atbildi, kas pēc tam saņem `400`, kad `PII_RESPONSE_SANITIZATION_MODE=block` atrod atbilstību un atbildi nevar pārbaudīt. Straumēšanas atbilde beidzas ar kļūdu tās tekstā: tas, kas ir pirms spēles, iespējams, jau ir nosūtīts, bet atbilstība nav. Šajā režīmā atbilde no semantiskās kešatmiņas iziet cauri pēczvana āķiem, pirms tā tiek atskaņota. Ja kāds no tiem to bloķē vai maina, pieprasījums tiek nosūtīts pakalpojumu sniedzējam.

**Atgriezeniskā velve (`PII_REVERSIBLE_VAULT_ENABLED`, noklusējuma `false`).** Kad ir ieslēgti gan `PII_REDACTION_ENABLED`, gan `PII_REVERSIBLE_VAULT_ENABLED` (DB ignorē > env > noklusējuma, nolasa vienu reizi katrā pieprasījumā), `handleChat` atver vienu glabātuvi katram klienta pieprasījumam (`src/lib/pii/requestTokenVaultScope.ts`) un nodod to pirmszvana caurlaidei kā `GuardrailContext.tokenVault`. Pēc tam maskētājs raksta surogātmarķierus, piemēram, `<<PII_EMAIL_QWERTYUI_1>>`, nevis `[EMAIL_REDACTED]`, gan iebūvētajiem, gan apstiprinātajiem (GDPR/POPIA) un pielāgotajiem noteikumiem. Pēc noklusējuma nonce ir 8 nejauši lielie burti katrā pieprasījumā, un viena un tā pati vērtība pieprasījumā saņem to pašu marķieri. Deterministiskajam režīmam ir nepieciešams lietojams `PII_TOKEN_SECRET`. Pēc apgriešanas tajā jāsatur vismaz 16 rakstzīmes un divas atšķirīgas rakstzīmes. Pretējā gadījumā glabātuve izmanto nejaušu nonce. Skatiet zemāk esošo kešatmiņas piezīmi. Tikai makskeresana mints: prompt-injekcijas aizsargs un `/api/guardrails/test` darbojas bez velves un patur vietturus.

- Pakalpojumu sniedzējs, katrs kombinētais posms, atkārtotais mēģinājums, saplūšanas komisijas dalībnieks un saplūšanas tiesnesis redz tikai marķierus. Marķieri tiek atjaunoti vienu reizi 2xx atbildē, kas atstāj `handleChat`: katram laukam parsētajā SSE (marķieris, kas sadalīts pa notikumiem, joprojām tiek atrisināts; rīka izsaukuma argumenti tiek atslēgti no JSON) vai katram laukam JSON pamattekstā ar pārrēķinātu `Content-Length`. Tiek atjaunoti satura un argumentācijas teksta un rīka izsaukuma argumenti. Kļūdu korpusi (4xx/5xx) saglabā marķierus.
- Kļūmes paliek privātas: ja kalšana neizdodas vai glabātuve atsaka vērtību (1000 ieraksti, 256 UTF-8 baiti vienā vērtībā, kopā 64 KiB ), tā vietā tiek rakstīts vietturis; marķieris, ko glabātuve nevar atrisināt, vai atjaunošana, kas neizdodas, paliek burtiska un tiek reģistrēts tikai skaits. Velvē nav taimera un globālā stāvokļa; tas tiek notīrīts, kad atbildes straume beidzas, tiek atcelta vai rodas kļūdas.
- Pieprasa, lai monētu marķieri izlaistu atmiņas izvilkšanu, idempotences saglabāšanu un abas semantiskās kešatmiņas rakstīšanas. Zvanu žurnālos pakalpojumu sniedzēja pieprasījums un atbilde veic marķierus; reģistrētais klienta pieprasījuma pamatteksts joprojām ir neapstrādāta klienta ievade, tāpat kā ar vienkāršu rediģēšanu.
- Izmantojot noklusējuma nejaušo nonce, uzvednes prefikss mainās katrā pagriezienā, tāpēc nodrošinātāja puses uzvedņu kešatmiņa netiek izmantota maskētiem pagriezieniem, un marķieris, kas tiek atgriezts vēlākā pagriezienā (piemēram, izmantojot `previous_response_id`), pieder vecam pieprasījumam un paliek burtisks.
- Izmantojot `PII_TOKEN_MODE=deterministic` un izmantojamu noslēpumu, viena un tā pati vērtība un etiķete var radīt vienu un to pašu aizstājēju visiem pieprasījumiem. Stabils prefikss var uzlabot pakalpojumu sniedzēja puses uzvedņu kešatmiņu. Kompromiss ir saistāmība `PII_TOKEN_SCOPE` iekšienē (noklusējuma `global`): augšējais pieprasījums var noteikt, ka divos pieprasījumos ir viena un tā pati vērtība, taču tā nav tā vērtība. Noslēpums ir PII atslēga — ikviens, kam tā ir, var apstiprināt uzminēto vērtību, salīdzinot ar reģistrētajiem surogātajiem — tāpēc saglabājiet un attiecīgi pagrieziet to. `PII_TOKEN_SCOPE` ir statisks izvietošanas iestatījums, ko kopīgi izmanto visi procesa dalībnieki, nevis katra pieprasījuma izolācijas robeža. Dažādiem tvērumiem ir nepieciešamas atsevišķas izvietošanas konfigurācijas. Izmantojiet izlases režīmu, ja nav pieņemama savstarpēja pieprasījuma savienojamība.

#### Atlase pēc veida, pielāgoti modeļi un noteikšanas skaitītāji

**Informācijas panelis → Iestatījumi → Drošība → PII maskēšana** izvēlas _kas_ ir maskēts. Tas neieslēdz maskēšanu: tas joprojām ir `PII_REDACTION_ENABLED` (pieprasījums) un `PII_RESPONSE_SANITIZATION` (atbilde + SSE), abi pēc noklusējuma ir izslēgti.

- **Atlase pēc veida** — iebūvētie ID ir norādīti `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Atiestatīts nozīmē visus veidus (darbība pirms šī iestatījuma pastāvēšanas). Pieprasījuma programmas `ssn_us` modelis tiek kartēts uz `ssn`. Veidnes (minimālais, standarta, finanšu, brazīļu, USA, GDPR, POPIA, pilna) aizpilda tikai izvēles rūtiņas laukā UI.
- **GDPR un POPIA identifikatori** — divpadsmit iebūvētie ID, kas aptver EU un Dienvidāfrikas personas identifikatorus (tabula tālāk). Viņu regexes, validatori un jurisdikcijas atzīmes atrodas vienā tabulā `src/shared/utils/piiPatterns.ts`, ko patērē gan atbildes dezinfekcijas līdzeklis (`src/lib/piiSanitizer.ts`), gan pieprasījuma maskētājs (`src/shared/utils/inputSanitizer.ts`). Atbilstība tiek rediģēta tikai tad, kad tās pārbaudītājs to pieņem; ar tukšu ciparu rindu nekad nepietiek. Operators, kurš saglabāja sašaurinātu atlasi pirms šo ID pastāvēšanas, saglabā savu darbību, līdz tiek atzīmēti jaunie ID.
- **Pielāgoti modeļi** — līdz 20 regulāras izteiksmes vai aizstājējzīmju modeļiem (`*` = līdz 64 rakstzīmēm, kas nav atstarpes, `?` = viens). Sērkociņi kļūst par `[CUSTOM_REDACTED]`. Katrs raksts iet cauri `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): ne vairāk kā 500 rakstzīmes, karodziņi ir ierobežoti ar `g i m s u`, ir jākompilē, jāiztur `safe-regex` (katastrofāla atkāpšanās), un tas nedrīkst atbilst tukšai virknei vai rediģēšanas vietturim. Saglabājot un pārbaudot, modelis, kas neizdodas, tiek noraidīts, un saglabātā rinda, kas neizdodas, izpildlaikā tiek izlaista, nevis kompilēta. Pielāgotie modeļi darbojas tikai tad, kad ir ieslēgta maskēšana. Straumētajā atbildē tiek aizturētas pēdējās 200 rakstzīmes vai garākā iespējotā raksta garums (līdz 1024), lai vērtība varētu sakrist, pirms tās teksts pazūd. Raksts, kuram ir nepieciešams vairāk teksta, lai tas atbilstu, netiek maskēts straumē, ja vien `PII_WINDOW_SIZE` nav lielāks. Raksti ar enkuriem vai apskates vietām tiek uzskatīti par tādiem, kuriem nav zināms garums. Modeļa pārbaude panelī brīdina, ja straume nevar maskēt paraugu.
- **Atklāšanas skaitītāji** — skaits katram tipam (vērtības nekad nav saskaņotas), tiek saglabātas atmiņā un atiestatītas restartējot (`src/lib/pii/piiDetectionStats.ts`). Tās tikai palielinās, kamēr ir ieslēgta maskēšana.

Iestatījumi atrodas `key_value` tabulā (nosaukumtelpa `pii_settings`, `src/lib/db/piiSettings.ts`) un tiek lasīti 1 s kešatmiņā. API:

| Metode | Ceļš                     | Mērķis                                                                                 |
| ------ | ------------------------ | -------------------------------------------------------------------------------------- |
| `GET`  | `/api/settings/pii`      | Karoga stāvoklis, `enabledTypes`, `customPatterns`, noteikšanas skaitītāji             |
| `PUT`  | `/api/settings/pii`      | Aizstāt `enabledTypes` (`null` = all) and/or `customPatterns`                          |
| `POST` | `/api/settings/pii/test` | Sausā darbība ar vienu modeli pret paraugu, kas nepārsniedz 8 KB; nekas netiek glabāts |

Visiem trim ir nepieciešama vadības autentifikācija un ķermeņa apstiprināšana ar Zod (`src/shared/validation/schemas/piiSettings.ts`). Ja pieteikšanās ir atspējota (`requireLogin=false`), `GET` un pārbaudes galapunkts ir atvērti, taču `PUT` joprojām ir nepieciešama informācijas paneļa sesija, `manage` -scope API atslēga, `oma_` piekļuves pilnvara ar rakstīšanas tvērumu vai augstāku vai CLI pilnvara vai iekšējā pakalpojuma pilnvara, kas nosūtīta no atpakaļcilpas.

#### GDPR (EU) un POPIA (Dienvidāfrika) identifikatori

| Id                  | Identifikators              | Validācija                                                                          |
| ------------------- | --------------------------- | ----------------------------------------------------------------------------------- |
| `iban`              | IBAN                        | Zināma valsts, precīzs garums šai valstij, ISO 13616 MOD-97-10                      |
| `eu_vat`            | EU VAT numurs               | Zināms dalībvalsts prefikss un šīs valsts numura formāts (bez VIES uzmeklēšanas)    |
| `es_dni_nie`        | spāņu DNI / NIE             | Kontroles burts (vērtība mod 23); NIE ir `X/Y/Z` + 7 cipari                         |
| `it_codice_fiscale` | Itāļu Codice Fiscale        | Kontroles burts no odd/even pozīciju tabulām                                        |
| `pl_pesel`          | poļu PESEL                  | Svērtā kontrolsumma un kodēts dzimšanas datums, kas pastāv                          |
| `nl_bsn`            | Holandiešu BSN              | 11 izturīgs (svars 9..2, -1)                                                        |
| `de_steuer_id`      | Vācu Steuer-ID              | ISO 7064 Mod 11,10 plus ciparu struktūras noteikumi (bez 0 sākuma)                  |
| `se_personnummer`   | Zviedru personnummer        | Luhn pāri pēdējiem desmit cipariem un ticamu dzimšanas datumu (10 vai 12 cipari)    |
| `za_id`             | Dienvidāfrikas ID numurs    | Luhn pāri visiem 13 cipariem, derīga dzimšanas month/day, pilsonības cipars 0 vai 1 |
| `za_phone`          | Dienvidāfrikas tālrunis     | `+27` / `27` prefikss vai valsts `0..` forma, kas rakstīta ar atstarpi vai defisi   |
| `za_vat`            | Dienvidāfrikas VAT numurs   | 10 cipari, kas sākas ar `4`** un** "VAT" / "BTW" 48 rakstzīmēs iepriekš             |
| `za_tax_ref`        | Dienvidāfrikas nodokļu ref. | 10 cipari, kas sākas `0`-`3`, Luhn,** un** "tax" / "SARS" 48 rakstzīmēs iepriekš    |

Tā kā tikai ciparu formāti saduras ar pasūtījuma numuriem, būvējuma numuriem un laikspiedoliem, vājākajiem (`za_vat`, `za_tax_ref`) ir nepieciešams atslēgvārds cue, un tukšs desmit ciparu `0..` numurs netiek uzskatīts par Dienvidāfrikas tālruņa numuru. Atstarpes IBANs (`GB29 NWBK ...`) nav saskaņotas. ID atrodas pirms vispārīgajiem tālruņu modeļiem, tāpēc apstiprinātajam identifikatoram ir savs vietturis (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Veidnēs `gdpr` un `popia` tiek atlasīti attiecīgi EU un Dienvidāfrikas ID. Pati maskēšana paliek izvēles iespēja (Hard Rule #20): nekas šeit nemaina funkcijas karoga noklusējuma vērtību.

### Ātra injekcija (`promptInjection.ts`)

Atklāj pretrunīgas struktūras lietotāja nodrošinātajā saturā un ievieš konfigurēto politiku. Uzvedību nosaka vides mainīgie un konstruktora opcijas:

| Iestatījums          | Env var                                                                                               | Noklusējums | Efekts                                                                                                                                                                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iespējots            | `INPUT_SANITIZER_ENABLED`                                                                             | `true`      | Kad `false`, aizsargmargas īssavienojumi.                                                                                                                                                                                    |
| Režīms               | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                       | `warn`      | Injekcijas politika: `block`, `warn` vai `log`. (`redact` ir pieņemts, lai izmantotu back-compat, taču tas tiek darīts** nē** sloksnes injekcijas teksts; PII pārrakstīšanas pieprasījumu kontrolē `PII_REDACTION_ENABLED`.) |
| Bloķēšanas slieksnis | `blockThreshold` opcija / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`      | Bloķēšanai nepieciešama minimālā smaguma pakāpe. Vide pēc noklusējuma ir tikai novērojama.                                                                                                                                   |

**Režīmu prioritāte** (`resolveInjectionMode`): zvanītājs `options.mode` → `INJECTION_GUARD_MODE`**DB funkcijas karoga ignorēšana** (Informācijas paneļa → iestatījumi → funkciju karodziņi) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Tāpēc informācijas paneļa ignorēšana uzvar pār env vars, tāpēc funkciju karodziņi UI kontrolē darbības aizsargu tiešraidē (bez restartēšanas). DB nolasīšana ir droša: ja rodas kļūdas, aizsargs atgriežas pie env balstītas darbības, un, ja nav iestatīta ignorēšana, darbība ir identiska tikai env izšķirtspējai.

Atklāšanas avoti:

1. `sanitizeRequest()` no `@/shared/utils/inputSanitizer` (kopīgs detektoru komplekts, ko izmanto citur cauruļvadā).
2. Iebūvēts `DEFAULT_GUARD_PATTERNS` (šobrīd `system_override_inline` un `markdown_system_block`, abiem `high` smaguma pakāpe).
3. Izvēles `customPatterns` ir nodota, izmantojot konstruktora opcijas (virknes, regex vai `{ name, pattern, severity }` ierakstus).

Kad `mode === "block"`** un** vismaz viena noteikšana atbilst nopietnības slieksnim, `preCall` atgriež `{ block: true, message: "Request rejected: suspicious content detected" }`. Režīmos `warn`/`log` aizsargmargas reģistrē, bet atļauj zvanu. Koplietotais palīgs `evaluatePromptInjection()` tiek eksportēts arī zvanītājiem, kuriem ir jānovērtē uzvednes, neizejot cauri reģistram.

**Skenēšana saistīta (v3.8.20):** detektors pārbauda ne vairāk kā** 16 KB** no apvienotā uzvednes teksta — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16 384 rakstzīmes) `src/shared/utils/inputSanitizer.ts`. Garāks teksts tiek samazināts līdz pirmajam un pēdējam 8 KB pirms raksta cilpas. Tas ierobežo regulāro izteiksmi CPU/GC vairāku simtu KB lietderīgās slodzes (sal. #3932, #4041).

#### Semantiskais klasifikators vājiem signāliem (`injectionClassifier.ts`)

Pieteikšanās: nekas tālāk nenotiek, kamēr `OMNIROUTE_INJECTION_CLASSIFIER_URL` ir atiestatīts. Vietējie noteikumi aptver zināmas frāzes, un parafrāze var būt tiem garām. Ja URL ir iestatīts, šim HTTP pakalpojumam tiek nosūtīta uzvedne, ka kārtulas tiek uzskatītas par vāji aizdomīgām, un augsta atbilde pievieno savu noteikšanu.

| Env var                                     | Noklusējums     | Efekts                                                     |
| ------------------------------------------- | --------------- | ---------------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(atiestatīts)_ | Pakalpojuma adrese. Neiestatīts nozīmē izslēgts.           |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`           | Zemākais vietējais rādītājs, kas nosūtīts.                 |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`           | Augstākais vietējais rādītājs, kas nosūtīts.               |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`          | Cik ilgi var paiet viens zvans, pirms tas tiek pārtraukts. |

- **Kas tiek nosūtīts.** Vietējie noteikumi darbojas vispirms; uzvedne, ko viņi bloķē, nekad netiek nosūtīta. Vietējais rezultāts ir visaugstākais konstatētais smagums: `0` nav, `0.33` `low`, `0.67` `medium`, `1` `high`. Izmantojot noklusējuma joslu, tiek nosūtīti tikai `low` un `medium` trāpījumi. Iestatiet `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` uz `0`, lai nosūtītu uzvednes arī bez vietējā trāpījuma. Josla, kas nav kārtībā vai atrodas ārpus 0 līdz 1, tiek aizstāta ar noklusējuma joslu.
- **Zvans.** `POST {"text": "<prompt text>"}`, atbildēja ar `{"risk": <0 to 1>}`. Teksts ir kārtulu skenētais teksts iepriekš noteiktā skenēšanas ietvaros, un akreditācijas datu modeļi ir maskēti pat tad, ja akreditācijas datu rediģēšana ir izslēgta. Precīzas vērtības tiek maskētas tikai tad, kad ir ieslēgta akreditācijas datu rediģēšana. Šajā darbībā nekas cits netiek maskēts, tāpēc pakalpojums redz pārējo uzvedni.
- **Ko dara atbilde.** `0.5` vai vairāk risks palielina `semantic_classifier` noteikšanu. Tas ir `high` blakus vietējam trāpījumam, tāpēc `block` režīmā abi kopā noraida pieprasījumu. Ja nav lokāla trāpījuma, tas ir `medium`, ko noklusējuma slieksnis nebloķē; `medium` vai `low` slieksnis to dara.
- **Kad pakalpojums neizdodas.** Taimauts, novirzīšana, kļūdas statuss vai nepareizi veidota atbilde neko nepievieno, un lēmums paliek viens no vietējiem noteikumiem. Nav atkārtota mēģinājuma. Pēc 3 kļūmēm pēc kārtas zvani apstājas uz 30 sekundēm, pēc tam viens zvans zondē servisu.
- **Kešatmiņa.** Atbildes tiek glabātas atmiņā 5 minūtes (līdz 5000 minūtēm) zem teksta jaukšanas, kas ignorē reģistru un atstarpes. Neveiksmes netiek saglabātas.
- **Kur tas iet.** Tikai reģistra `prompt-injection` aizsargmargās. `evaluatePromptInjection()` un injekcijas aizsarga starpprogrammatūra to nekad nesauc.
- **Adrese ir uzticama.** Privātas adreses tiek pieņemtas, tāpēc pakalpojums tajā pašā resursdatorā vai tīklā darbojas.

Regresa aizsargs: `tests/unit/injection-semantic-classifier.test.ts`.

### Credential Masker (`credentialMasker.ts`)

Darbojas tālāk** gan** posmi, pēdējais noklusējuma ķēdē (prioritāte `95`). Rediģē labi zināmos API atslēgu/slepeno marķieru modeļus no izejošās lietderīgās slodzes (ziņojuma saturs, rīka izsaukuma argumenti, rīka rezultāti)** un** nodrošinātāja atbildi, tāpēc uzvednē ielīmētie akreditācijas dati (vai rīka rezultātos atbalsoti) netiek nopludināti augšupējam pakalpojumu sniedzējam vai atpakaļ klientam.

- **Tikai pieteikšanās** , tāda pati vienošanās kā PII rediģēšana (Cietais noteikums #20- blakus): atspējots, ja vien `settings.credentialRedactionEnabled === true`** vai** `CREDENTIAL_REDACTION_ENABLED=true`. Ja tas ir izslēgts, aizsargmargas ir bezdarbīgas — tās nekad nebloķē un nepārraksta.
- `redactCredentials()` iziet pilnu payload/response koku (`walkValue()`, prototype-pollution-safe, cycle-safe, izmantojot `WeakSet`) un aizstāj atbilstības ar `[REDACTED:<type>]` vietturi, klonējot tikai tos zarus, kas faktiski mainījušies.
- `CREDENTIAL_PATTERNS` aptver LLM nodrošinātāja atslēgas (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate ), VCS/SaaS marķierus (GitHub, Slack, Linear, Notion, npm, Pastnieks, Discord), maksājumu atslēgas (Square, Key,AWS, zwilio key, Strkpe). SendGrid, Mailgun), privātās atslēgas / JWTs, akreditācijas datu savienojumu virknes (`mongodb://user:pass@...` utt.) un vispārīgu `Authorization`/`x-api-key`/`api-key`/`apikey` galvenes vērtību modeli. Galvenes formas taustiņi (`authorization`, `x-api-key`, `api-key`, `apikey`) tiek rediģēti strukturāli (tikai vērtība, shēmas prefikss, piemēram `Bearer`/`Basic` kā arī tiek saglabāta sekojošā atstarpe), nevis izmantojot vispārīgo teksta regulāro izteiksmi.
- A value behind a label is masked even when it has no provider prefix: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (labels: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, with any prefix such as `DB_`). The label and separator stay and the value becomes `[REDACTED:secret]`. The value needs 12 or more characters, so prose such as `password: required` stays readable; a value that starts with `$` or `%` (a variable reference) is left alone.
- **Precīzas vērtības (izvēlēties, pēc noklusējuma izslēgts).** Noslēpumus bez atpazīstamas formas (ieejas frāze, iekšējais marķieris) var uzskaitīt `credentialExactValues` iestatījumā, pa vienai katrā rindiņā, 10–200 rakstzīmes katrā, ne vairāk kā 50. Katrs precīzs, reģistrjutīgs gadījums pēc pieprasījumiem, atbildēm un straumēm kļūst `[REDACTED:exact_value]`(vērtība, kas sadalīta pa SSE daļām, tiek aizturēta, līdz to var novērtēt). Vērtība, kas sadalīta starp atbildi un argumentācijas tekstu, nav apvienota. Vērtība, kas aptver tikai daļu akreditācijas datu no kataloga vai šķērso vienu tā galu, tiek maskēta kopā ar to zem vienas etiķetes. Saraksts tiek saglabāts šifrēts ar citiem šifrētajiem iestatījumiem, `GET`/`PATCH /api/settings` to nekad neatgriež, un tā audita atšķirības ieraksts tiek rediģēts. Tas neko nedara, kamēr saraksts ir tukšs vai akreditācijas datu rediģēšana ir izslēgta.
- Aizsargmarga pārraksta (`modifiedPayload` / `modifiedResponse`) un anotē (`meta.credentialsRedacted`, `meta.count`). Tas tiek bloķēts tikai vienā gadījumā: kravai, kas ligzdota dziļāk par 64 līmeņiem, nevar pārbaudīt akreditācijas datus, tāpēc tā tiek atteikta, nevis pārsūtīta atmaskota.

Regresa aizsargs: `tests/unit/credential-masker-guardrail.test.ts`.

### Aģents sargs (`agentGuard/`)

Aģentu aizsargs klasificē klientu aiz pieprasījuma `claude` vai `anthropic` nodrošinātājam no tā galvenēm. `AGENT_GUARD_MODE` ņem trīs vērtības: `off` (noklusējums), `monitor` un `block`. Izmantojot `off`, neviena galvene netiek lasīta un nekas netiek reģistrēts.

Oficiālie aģenti tiek atpazīti pēc šīm virsrakstiem (salīdzinājumā ar reģistriem nejutīgi):

- Claude Code: `User-Agent` kas sākas ar `claude-cli/` vai `claude-code/`, vai `x-app: cli` kopā ar `anthropic-beta` galveni vai `User-Agent`, kas satur `claude`.
- Anthropic SDKs: `User-Agent` kas sākas ar `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` vai `anthropic-python/`.

Reģistrētāja noklusējuma līmenis ražošanā (`info`) parāda abu veidu līnijas. Izmantojot `APP_LOG_LEVEL=warn` paliek tikai zināmās trešo pušu līnijas.

Baļķu lauki: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Galvenes vērtībām un modeļa virknei ir 200 rakstzīmju ierobežojums. Referents tiek reģistrēts bez vaicājuma virknes, fragmenta un lietotāja informācijas. Taustiņš API, `Authorization`, `x-api-key` un sīkfaili nekad netiek nolasīti.

Faili: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Klasifikācijas ierobežojumi (abi režīmi):**

- Aģents, kas izveidots uz oficiāla SDK, kas nesūta `X-Title`, `HTTP-Referer` vai savu `User-Agent` izskatās kā SDK. `x-stainless-*` galvenes vien nepadara klientu oficiālu.
- Trešo pušu aģentiem atbilst visu vārdu marķieri `User-Agent`, `X-Title` un `HTTP-Referer` (vai `Referer`). Sarakstā neiekļautie klienti tiek rādīti kā `unknown`.
- Uz pārlūkprogrammu balstītu klientu pieprasījumiem ir pašas pārlūkprogrammas `User-Agent`, un tie tiek rādīti kā neidentificēti, ja vien `X-Title` vai novirzītājs nesatur zināmu trešās puses pilnvaru.
- Viena žurnāla rinda katram novērotajam pieprasījumam: sagaidiet apjomu aizņemtajos gadījumos.

#### Monitors

Izmantojot `AGENT_GUARD_MODE=monitor`, pieprasījumi, kuru modeļa virknes nosaukumi ir `claude` vai `anthropic` nodrošinātājs, tiek klasificēti pēc to klientu galvenēm. Ja klients nav oficiālais aģents, tiek ierakstīta viena žurnāla rinda ar `tag: "AGENT_GUARD"`. Tas ir `warn` zināmam trešās puses aģentam un `info` neidentificētam klientam. Prioritāte `1`: aizsargmarga nolasa tikai galvenes un nekad nemaina lietderīgo slodzi, tāpēc tā darbojas pirms multivides tilta. `monitor` nekad nebloķē.

**`monitor` ierobežojumi:**

- Katrs signāls ir klienta kontrolēta galvene. Tā ir novērošana, nevis piekļuves kontrole.
- Pakalpojumu sniedzējs tiek nolasīts no modeļa virknes pirms modeļa atrisināšanas: `provider/model`, nodrošinātāja aizstājvārds, piemēram `cc/…`, un kvotas koplietošanas id (`qtSd/<group>/<provider>/<model>`). Netiek ievēroti tukšā modeļa ID, modeļu aizstājvārdi, kombinācijas un vēlāka maršrutēšanas normalizācija. Šīs prasības netiek ievērotas.
- Zvanītājs var to izlaist pēc pieprasījuma, izmantojot reģistra atspējošanas kanālus (skatiet [sadaļu Guardrails atspējošana pēc pieprasījuma](#disabling-guardrails-per-request) ). Izlaistie pieprasījumi netiek ievēroti.
- Tas darbojas tikai tur, kur darbojas `runPreCallHooks` (skatiet [sadaļu Aptvērums un ierobežojumi](#coverage-and-limits) ).

#### Bloķēt

Izmantojot `AGENT_GUARD_MODE=block`, pirmszvana aizsargmargas neko nedara. Tā vietā lēmumu pieņem tērzēšanas apstrādātājs:

1. Lēmums tiek pieņemts, kad mērķis ir drīzumā nosūtīts, pakalpojumu sniedzējam, kuram pieprasījums tika atrisināts. Tiek aptverti nodrošinātāja aizstājvārdi, tukši modeļu ID, kvotu koplietošanas ID un visi kombinētie mērķi.
2. Tas nedarbojas aizsargmargu reģistrā, tāpēc uz to neattiecas atspējošanas kanāli pēc pieprasījuma.
3. Zināms trešās puses aģents tiek atteikts. Neidentificēts klients tiek reģistrēts tāpat kā `monitor` un atteikts tikai ar `AGENT_GUARD_STRICT=true`. Claude Code un oficiālais Anthropic SDKs nekad netiek atteikts.
4. Atteikums ir HTTP 403 ar `error.type` `permission_error` un `error.code` `client_agent_not_allowed`. Pamattekstā ir OpenAI stila kļūda. Antropiskā formāta pieprasījumos tas nodrošina arī `type: "error"` augstākajā līmenī. Nav `Retry-After` galvenes, un atteikums tiek atgriezts pirms straumes sākuma.
5. Atteikums nav pakalpojumu sniedzēja kļūme. Tas neskar pakalpojumu sniedzēja ķēdes pārtraucēju, savienojuma atdzišanu vai modeļa bloķēšanu.
6. Kombinācijā noraidītais mērķis tiek izlaists un atlikušie mērķi skrien. Pieprasījums neizdodas politikas kļūdas dēļ, kad tika noraidīts vismaz viens mērķis un neviens mērķis netika garām sargam. Kombinācija saglabā savu kļūdu, ja augstākā līmeņa ierakstā tiek nosaukts cits zināms nodrošinātājs, izmantojot prefiksu vai darbības nodrošinātāja ID. Atteikts prioritātes mērķis ar `fallbackOnlyOnQuotaExhaustion` tiek izlaists tāpat un neaptur kombināciju. Ēnu mērķis tiek pārbaudīts un reģistrēts, taču tas nekad netiek uzskatīts par mērķi, kas ir ticis garām aizsargam.
7. `fusion` kombinācija neizdodas pirms komisijas darba, kad tiesnesis, ko izmantos kodolsintēzes dienests, tiks atteikts. Šis tiesnesis nāk no kombinācijas konfigurācijas vai globālajiem kombinācijas noklusējuma iestatījumiem. Tāda pati pārbaude tiek veikta, kad, izmantojot drošības tīkla novirzīšanu, tiek sasniegta saplūšanas kombinācija.
8. Viena žurnāla rindiņa katram pieprasījumam un nodrošinātājam ar `tag: "AGENT_GUARD"`, `warn` atteikumam un tiem pašiem laukiem kā `monitor`.
9. Iekšējas kļūdas gadījumā aizsargs netiek atvērts. Pieprasījums tiek izpildīts, un tiek reģistrēta viena `warn` līnija `agent guard failed open`.

**`block` ierobežojumi:**

- Katrs signāls ir klienta kontrolēta galvene. Klients, kas nosūta `User-Agent: claude-cli/…` tiek uzskatīts par Claude Code. `block` attur nemodificētus trešo pušu aģentus. Tā nav piekļuves kontrole.
- Starpniekserveris, kas noņem identificējošās galvenes, pārvērš jebkuru klientu par neidentificētu klientu. Tāds klients tiek apkalpots bez `AGENT_GUARD_STRICT` un atteikts ar to. Palaidiet aizsargu instancē, kas ir vērsta pret klientiem. Otrajā OmniRoute instancē, kas atrodas aiz pirmās, tiek parādītas pirmās galvenes.
- `AGENT_GUARD_STRICT` atsakās no visiem klientiem tajos pakalpojumu sniedzējus, kas nav Claude Code vai oficiāls SDK. Tas ietver pārlūkprogrammas klientus un informācijas paneļa rotaļu laukumu. Informācijas paneļa kombinētā tiešraides pārbaude ir atbrīvota, arī izmantojot drošības tīkla novirzīšanu.
- Dažas funkcijas veido savu tērzēšanas pieprasījumu, nevis nodod tālāk klienta pieprasījumu. Četri no viņiem to nosūta atpakaļ, izmantojot OmniRoute `/v1/...` maršrutus:
  - pakešu darbi (`src/lib/batches/dispatch.ts`)
  - MCP secinājumu rīki (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A viedā maršrutēšana (`src/lib/a2a/skills/smartRouting.ts`)
  - redzes tilts, kad tas apraksta attēlu caur OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- Telegram tērzēšanas starpniekserveris (`src/lib/telegram/chatProxy.ts`) veido savu pieprasījumu procesā un tieši izsauc tērzēšanas apdarinātāju.
- Šie iekšējie pieprasījumi satur paša OmniRoute galvenes, nevis tā klienta galvenes, kas tos sācis. Apsargs viņus klasificē kā neidentificētus klientus.
- Bez `AGENT_GUARD_STRICT` šie iekšējie pieprasījumi tiek apkalpoti apsargātajiem pakalpojumu sniedzējiem neatkarīgi no tā, kurš bija sākotnējais klients. Trešās puses aģents, kas caur viņiem sasniedz Claude netiek atteikts.
- Izmantojot `AGENT_GUARD_STRICT`, šie iekšējie pieprasījumi tiek noraidīti apsargātajiem pakalpojumu sniedzējiem, kas tos ir uzsākuši, ieskaitot Claude Code.
- Tiek ierobežoti tikai tie pieprasījumi, kas tiek nosūtīti caur tērzēšanas apdarinātāju. Modeļa validācija (`src/lib/modelValidation/runner.ts`) tieši izsauc pieprasījuma kodolu, un tā nav ierobežota.
- Tiek segti tikai `claude` un `anthropic` pakalpojumu sniedzēji. Claude modeļiem, kurus apkalpo cits pakalpojumu sniedzējs, tas neattiecas, un tas neattiecas arī uz `claude-web` nodrošinātāju.
- Dažas kombinācijas atlikušos mērķus nosauc bez nodrošinātāja prefiksa kā tukša modeļa ID vai ligzdotas kombinācijas. Ja šie mērķi nav pieejami nesaistīta iemesla dēļ (atvērts slēdzis, dzesēšana, bloķēšana), pieprasījums neizdodas, jo rodas politikas kļūda.
- Izlaists kombinētais mērķis notīra šī mērķa pēdējo zināmo labo tapu, kā to dara jebkurš izlaists mērķis.
- Savienojuma tiesnesim, kas nosaukts ar apsargātu pakalpojumu sniedzēja prefiksu, tiek atteikts pirms kolēģijas darbības sākuma. Tas attiecas uz `anthropic/…`, `claude/…`, aizstājvārdu, piemēram `cc/…`, konteksta sufiksu, piemēram, `[1m]`, un šo pakalpojumu sniedzēju kvotu koplietošanas nosaukumus.
- Kodolsintēzes tiesnesis, kas rakstīts kā tukšs modeļa ID vai kā modeļa aizstājvārds, kas tiek piešķirts apsargātam pakalpojumu sniedzējam, tiek atteikts tikai tad, kad tas ir nosūtīts. Līdz tam laikam panelis jau ir darbojies. Nosaucot tiesnesi ar tā sniedzēja prefiksu, no tā tiek izvairīties. Neviena tiesneša pareizrakstība nesasniedz apsargātu pakalpojumu sniedzēju bez atteikuma.
- Iepriekšējā pārbaude noraida konfigurētu Claude tiesnesi pat tad, ja kodolsintēzes dienests šo tiesnesi izpildes laikā atlaiž. Dienests atlaiž tiesnesi, ko operators slēpa, un tiesnesi, kas nevar pieņemt pieprasījuma medijus. Otrā lieta attiecas uz neapstiprinātu redzes atbalstu un citiem medijiem, kurus tiesnesis nepieņem. Abi kombinētie ceļi darbojas šādi.
- Drošības tīkla novirzīšanā kombinētais pakalpojums saņem tukšus iestatījumus. Tiesnesis, kas iestatīts tikai globālajos kombinētos noklusējuma iestatījumos, nekad netiek izmantots.
- Kamēr `block` ir ieslēgts, klients, kuru apsargs atteiktu apsargātā pakalpojumu sniedzēja gadījumā, neizmanto blakusvāģa ātro ceļu nevienam modelim. Saskaņā ar `AGENT_GUARD_STRICT` tas ir katrs neidentificēts klients. Pēc releja marķiera pārbaudes `POST /v1/relay/chat/completions/bifrost` atbild uz šiem pieprasījumiem ar 503 un `X-Bifrost-Fallback` galveni.
- `POST /v1/messages/count_tokens` sniedz lokālo aprēķinu klientam, kuram apsargs atteiktos no pakalpojumu sniedzēja, kuru modelis izvēlas.
- Atbrīvojuma par katru atslēgu nav.

## Bāzes līgums (`base.ts`)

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
  block?: boolean; // true pārtrauc ķēdi
  message?: string; // tiek parādīts bloķējot
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // preCall to atgriež, lai pārrakstītu pieprasījumu
  modifiedResponse?: TValue; // postCall to atgriež, lai pārrakstītu atbildi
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

Guardrail signālu "bez izmaiņām" nodod, atgriežot `void`, `{}` vai
`{ block: false }`. `modifiedPayload`/`modifiedResponse` atgriešana aizstāj
vērtību, kas plūst pa ķēdi uz turpmākajiem guardrail.
`signal?: AbortSignal` pārnes izsaucēja dzīvesciklu uz guardrail. Pieprasījuma pārtraukšana ir apzināts fail-open izņēmums: multivides tilti pārtrauc darbu un veic tīrīšanu, neatjaunojot neapstrādāto multividi mērķim, par kuru zināms, ka tas to neatbalsta.

## Reģistrs (`registry.ts`)

Vienvietīgais `guardrailRegistry` atklāj:

- `register(guardrail)` — pievieno (vai aizstāj ar normalizētu nosaukumu) aizsargmargu un pārkārto, izmantojot augošu `priority`.
- `clear()` / `list()` — administratīvie palīgi.
- `runPreCallHooks(payload, context)` — atkārto aktīvās aizsargmargas, izvada lietderīgo kravu caur `modifiedPayload` un apstājas pirmajā `block: true`.
- `runPostCallHooks(response, context)` — tā pati plūsma atbildes pusē.
- `resetGuardrailsForTests({ registerDefaults })` — notīra stāvokli un pēc izvēles atkārtoti reģistrē noklusējuma iestatījumus tīrai testa izolācijai.

Abi skrējēji atgriež `{ blocked, payload|response, results, guardrail?, message? }` kur `results` ir `GuardrailExecutionResult` ierakstu masīvs, kas ietver katra aizsargmarga `blocked`, `skipped`, `modified`, `error` un `meta` laukus, kas ir noderīgi izsekošanai.

### Aizsargu atspējošana pēc pieprasījuma

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` apkopo dublēto aizsargmargu nosaukumu sarakstu, kas pašreizējā pieprasījuma gadījumā ir jāizlaiž. Ir pieci kanāli, kas tiek lasīti šādā secībā un apvienoti vienā sarakstā (atceļot dublikātu, uzvar pirmais gadījums):

1. `apiKeyInfo.disabledGuardrails` (lasīt, bet neviens iestatījums šodien to nesaglabā)
2. Pieprasīt body `disabledGuardrails` (augšējais līmenis)
3. Pieprasīt pamattekstu `metadata.disabledGuardrails` (tikai tad, ja `metadata` ir objekts)
4. Virsraksts `x-omniroute-disabled-guardrails`
5. Mantotā galvene `x-disabled-guardrails`

Visi pieci kanāli ir sapludināti, ieskaitot abas galvenes: nosūtot gan `x-omniroute-disabled-guardrails`, gan `x-disabled-guardrails` tiek izlaists to sarakstu apvienojums, un tukša mūsdienu galvene vairs neslēpj mantoto ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), fiksēts [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Vērtības var būt virkņu masīvi vai ar komatu atdalīta virkne; nosaukumi tiek apgriezti un normalizēti ar mazajiem kebaba burtiem (`pii_masker` → `pii-masker`), un tukšie ieraksti tiek atmesti. Rezultāts tiek nosūtīts caur `context.disabledGuardrails` uz reģistru, kas izlaiž atbilstošās aizsargmargas (`skipped: true` in `results`).

`block` režīmā uzvar operatora izvēle: `prompt-injection` tiek atmests no 2. uz 5. kanāliem, tiem, kurus var aizpildīt ar pieprasījumu. Tā kā šodien nekas neglabā 1. kanālu, nav izņēmuma katrai API atslēgai: serveris, kuram tas ir nepieciešams, izmanto `warn` vai `log` režīmu. Šajos režīmos un katrā citā aizsargmargā kanāli darbojas, kā aprakstīts iepriekš.

Atspējošanas saraksts ietekmē tikai** reģistrs** . Ātrās injekcijas `block` režīms ir obligāta robeža: injekcijas aizsarga starpprogrammatūra (`src/middleware/promptInjectionGuard.ts`) izsauc `evaluatePromptInjection()` bez zvanītāja kontrolēta atspējošanas saraksta (mirušais `resolveDisabledGuardrails({ body })` izsaukums, ko tas izmantoja, tika noņemts [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), tāpēc pieprasījums, kas atspējo `prompt-injection` joprojām tiek noraidīts `block` režīmā. Tas ir pēc dizaina. Atspējošanas kanālus kontrolē zvanītājs (pieprasījuma pamatteksts, metadati, galvenes), un zvanītājs nedrīkst izslēgt operatora iestatīto drošības kontroli ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Galvenes savienība no [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) maina tikai to, kuras reģistra aizsargmargas tiek izlaistas; tas neļauj klientam apiet starpprogrammatūru. Obligātās katras atslēgas un katras grupas aizsargmargu politikas tiek izsekotas v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Skatiet [Aptvērums un ierobežojumi](#coverage-and-limits).

## Izpildes rīkojums

Katram pieprasījumam, kas plūst caur `src/sse/handlers/chat.ts` un `open-sse/handlers/chatCore.ts` (tērzēšanas ģimenes maršruti, kas norādīti sadaļā [Pārklājums un ierobežojumi](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` veido izlaižamo sarakstu no API taustiņa, pamatteksta un galvenēm (bez `prompt-injection` no pamatteksta un galvenēm `block` režīmā).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` vada aizsargmargas augošā prioritātes secībā:
   - Invalīdu aizsargmargas tiek reģistrētas kā `skipped`.
   - Katra aizsargmarga `preCall` var pārrakstīt lietderīgo slodzi, izmantojot `modifiedPayload`.
   - Pirmais `block: true` īssavieno ķēdi, un apdarinātājs atgriež aizsargmargu noraidīšanas atbildi.
3. (Iespējams, pārrakstītā) lietderīgā slodze ieplūst kombinētajā maršrutēšanā un augšupējā nosūtīšanā.
4. **Tikai bez straumēšanas:** pēc atbildes salikšanas `guardrailRegistry.runPostCallHooks(...)` vada to pašu atbildes ķēdi. `block: true` šeit atmet augšējo atbildi un atgriež HTTP 400. Straumētās atbildes pilnībā izlaiž šo darbību.
5. **Tikai atgriezeniskā glabātuve:** kad pieprasījumā ir izveidoti marķieri, `handleChat` tos atjauno 2xx atbildē, ko tas atgriež pēc zvana āķiem un straumēšanas PII transformācijas, tāpēc `PII_RESPONSE_SANITIZATION` redz marķierus un modeļa ģenerētu PII, nevis atjaunotu oriģinālu.

Aizsargmargas, kas met, tiek reģistrētas ar `error: <message>` un reģistrētas, izmantojot `logger.warn`, taču ķēde pēc konstrukcijas turpina darboties — atteices režīmā.

## Aptvērums un ierobežojumi

Aizsargmargu reģistrs ir pievienots tikai tērzēšanas cauruļvadam. Šīs robežas nosaka `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` un `tests/unit/guardrail-pipeline-characterization.test.ts`; apzināti atjauniniet šos testus, kad mainās uzvedība.

### Kur āķi skrien

| Āķis / vadība                                             | Darbojas tālāk                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runPreCallHooks`                                         | Pieprasījumi, ko apstrādā `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (un `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` un Telegram tērzēšanas starpniekserveris. Arī informācijas paneļa testa galapunkts `/api/guardrails/test`. Pirmszvana bloks atgriež HTTP 400. |
| `runPostCallHooks`                                        | **Nestraumēšana** tērzēšanas atbildes (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), saglabātās atbildes, kas tiek nolasītas `GET /v1/responses/{id}`, `/cancel` un `/steer` (`src/lib/responses/storedResponseFilters.ts`), un semantiskās kešatmiņas ieraksti, kad PII filtrs ir `block` režīmā (`postCallGuardrailContext.ts`). Straumētās atbildes to nekad nesasniedz.                                                                   |
| Straumēšana PII                                           | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), tiek ievadīts `streamingPipeline.ts`, kad `PII_RESPONSE_SANITIZATION` ir ieslēgts. Tā nav aizsargmarga, tāpēc atspējošanas kanāli to neietekmē.                                                                                                                                                                                                                                          |
| Atgriezeniska PII velve                                   | Pieprasījumus apstrādā tikai `handleChat`, kad ir ieslēgti `PII_REDACTION_ENABLED` un `PII_REVERSIBLE_VAULT_ENABLED`. Žetoni tiek izkalti ar `pii-masker` iepriekšēju zvanu un atjaunoti pie `handleChat` izejas (`src/lib/pii/requestTokenVaultScope.ts`). `pii-masker` atspējošana pieprasījumam nozīmē, ka nekas netiek kalts.                                                                                                                      |
| Iesmidzināšanas aizsardzības starpprogrammatūra (mantota) | Katrs uzvednes `/v1` maršruts, iekļauta tērzēšanas ģimene (skatiet [maršruta pārklājumu](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Tikai tūlītēja injekcija.                                                                                                                                                                                                                                                                      |

Ja atbildes maska ir ieslēgta (`PII_RESPONSE_SANITIZATION` `redact` vai `block` režīmā vai akreditācijas datu rediģēšana), `logprobs` tiek rādīts tukšs: `null` `/v1/chat/completions` un `/v1/completions`, `[]` `/v1/responses`. Vērtības ir norādītas uz pakalpojumu sniedzēja atbildes marķieri, tāpēc tās nesakrīt ar maskēto tekstu. Izmantojot `PII_RESPONSE_SANITIZATION`, zvanu žurnālā tie arī netiek rādīti.

### Kas nav ietverts

- **Multivide, iegulšana un datu ceļi** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) nekad nesasniedz reģistru. Tur nedarbojas PII maskēšana, akreditācijas datu maskēšana vai modalitātes tilts. Viņu vienīgā pārbaude ir mantotā injekcijas aizsarga starpprogrammatūra.
- **Pieprasījumus apkalpo Bifrost blakusvāģis** nekad nesasniedziet reģistru: blakusvāģis atbild `handleChat` vietā. Kamēr ir ieslēgts rediģēšanas slēdzis (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` vai `CREDENTIAL_REDACTION_ENABLED`, vai akreditācijas datu rediģēšana iestatījumos), tērzēšana, ziņojumi un pārraides maršruti paši apkalpo katru pieprasījumu, un `POST /v1/relay/chat/completions/bifrost` atbild ar 503 un `X-Bifrost-Fallback` galveni.
- **Straumētas atbildes** nesaņemiet pēczvana aizsargmargas: bez `pii-masker` vai `credential-masker` pēczvana un bez zvana bloka. Tiek lietota tikai straumēšanas PII transformācija (ja ir ieslēgta `PII_RESPONSE_SANITIZATION` ). Straumētajā atbildē atbalsotie akreditācijas dati netiek rediģēti.
- **Saglabātās atbildes** (`GET /v1/responses/{id}`, `/cancel`, `/steer`), kuras joprojām tiek rakstītas, tiek rādītas bez teksta, kamēr ir ieslēgts PII filtrs ( `redact` vai `block` režīmā) vai akreditācijas datu filtrs. Teksts parādās filtrēts, kad atbilde beidzas.
- **Atspējot kanālus salīdzinājumā ar starpprogrammatūru (pēc dizaina):** starpprogrammatūra novērtē tūlītēju injekciju ar savu zvanu uz `evaluatePromptInjection()`, neizlaižot nevienu zvanītāja kontrolētu atspējošanas sarakstu. `block` režīms ir obligāta robeža, kuru nevar apiet zvanītāja kontrolētās atspējošanas, tostarp tērzēšanas ģimenes maršrutos ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Atspējojot `prompt-injection` tiek izlaists tikai reģistra aizsargmargas.

### Kas redz atbildi pirms pēczvana

Nestraumēšanas ceļā secība ir šāda: atmiņas iegūšana → iebūvēta rīka izpilde → pēczvana aizsargmargas → pēczvana bloks izeja → semantiskās kešatmiņas krātuve.

- **Atmiņas izvilkšana** un** instrumenta izpilde** skatiet atbildi, pirms pēczvana aizsargmargas var to pārrakstīt vai bloķēt. Kopš [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) atmiņas izvilkšana palaiž izvilkto tekstu caur `sanitizePII` kad `PII_RESPONSE_SANITIZATION` ir ieslēgts (gan straumēšana, gan nestraumēšana), taču atmiņai un rīkiem joprojām tiek piedāvāta atbilde, ka pēc izsaukuma tiek bloķēti vēlāk.
- **Semantiskā kešatmiņa** saglabā atbildi pēc pēczvana, tāpēc tā saglabā pārrakstīto atbildi, un bloķēta atbilde nekad netiek saglabāta kešatmiņā. Kešatmiņas ieraksti tiek ievadīti katrai API atslēgai.

## Konfigurācija

Vides mainīgie, ko nolasa iebūvētās aizsargmargas:

| Mainīgs                               | Izmantoja                      | Efekts                                                                                                                           |
| ------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`             | Iestatiet `false`, lai pilnībā atspējotu noteikšanu.                                                                             |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`             | Injekcijas politika: `warn`, `block` vai `log`. Mantotā vērtība `redact` nepārraksta injekcijas tekstu.                          |
| `INJECTION_GUARD_MODE`                | `prompt-injection`             | Režīms injekcijas aizsargam; arī DB iezīme karogs, kas** ignorē** env vars (DB > ENV).                                           |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`             | Minimālais nopietnības līmenis, ko `MODE=block` noraida: `high` (noklusējums), `medium` vai `low`.                               |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`             | Mantotais aizstājvārds `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                        |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`             | Izvēlēties klasifikatora pakalpojumu vājiem vietējiem signāliem. Skatiet iepriekš sadaļu `injectionClassifier.ts`.               |
| `PII_REDACTION_ENABLED`               | `pii-masker`                   | Kad `true`, pieprasījuma PII tiek rediģēts (neatkarīgi no injekcijas režīma).                                                    |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat`     | Izmantojot `PII_REDACTION_ENABLED`, izveidojiet atgriezeniskos marķierus un atjaunojiet tos 2xx atbildēs.                        |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (lejpus straumei) | Kontrolē atbildes puses maskētāja darbību.                                                                                       |
| `AGENT_GUARD_MODE`                    | `agent-guard`                  | `off` (noklusējums), `monitor` vai `block`. Arī DB funkcijas karodziņš (DB > ENV).                                               |
| `AGENT_GUARD_STRICT`                  | `agent-guard`                  | `false` (noklusējums) vai `true`. Izmantojot `block`, atsakās arī neidentificēti klienti. Arī DB funkcijas karodziņš (DB > ENV). |

Modality Bridge aizsargmargas nolasa izpildlaika konfigurāciju no DB atbalstītā iestatījumu veikala (`getSettings()`), nevis env vars. Vision primārās atslēgas ir `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` un `modalityBridgeCacheMaxEntries`. Mantotās `visionBridge*` atslēgas tiek pieņemtas tikai kā dokumentēta viena cikla lasīšanas atkāpšanās; informācijas paneļa rakstīšanai tiek izmantotas primārās atslēgas. Noklusējumi un atkāpšanās atrisinātājs darbojas `src/shared/constants/modalityBridgeDefaults.ts`, bet mantotās konstantes tiek saglabātas `src/shared/constants/visionBridgeDefaults.ts`.

Audio izmanto `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` un `modalityBridgeAudioMaxClips`, kā arī koplietotos `modalityBridgeCache*` iestatījumus. Audio nav mantoto taustiņu atkāpšanās, jo šīs atslēgas tika ieviestas ar Modality Bridge shēmu.

Video izmanto `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` un `modalityBridgeVideoTimeout`, kā arī koplietotos `modalityBridgeCache*` iestatījumus. Pēc noklusējuma tas ir atspējots, jo FFmpeg/ffprobe ir izvēles darbības atkarības, un kadru paraksti palielina latentumu un modeļa izmaksas.

## Pielāgoti aizsargmehānismi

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

Soļi:

1. Izveidojiet `src/lib/guardrails/myGuardrail.ts`, kas paplašina `BaseGuardrail`.
2. Implementējiet `preCall` un/vai `postCall`.
3. Vai nu reģistrējiet importēšanas laikā (push no `registerDefaultGuardrails`), vai
   izsauciet `guardrailRegistry.register(...)` izpildes laikā — reģistrs aizstāj
   jebkuru iepriekšējo aizsargmehānismu ar tādu pašu normalizētu nosaukumu.
4. Pievienojiet testus mapē `tests/unit/` (esošie piemēri:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testēšana

Starp testiem izmantojiet `resetGuardrailsForTests()`, lai sāktu no zināma stāvokļa.
Norādiet `{ registerDefaults: false }`, lai sāktu ar tukšu reģistru un reģistrētu
tikai testēšanā esošos aizsargmehānismus. Vision Bridge pieņem atkarību injekciju
(`deps.getSettings`, `deps.callVisionModel`); Audio Bridge atklāj līdzvērtīgus
pieslēguma punktus iestatījumiem, iespējām, STT modeļa izvēlei, akreditācijas datu
pārbaudēm un transkripcijai. Tādējādi testi var izpildīt abas plūsmas bez datubāzes
vai tīkla piekļuves.

## Skatiet arī

- `src/lib/guardrails/` — implementācija
- `src/shared/utils/inputSanitizer.ts` — koplietojamais detektors, kas nodrošina
  prompt-injection un PII maskēšanu
- `src/shared/constants/visionBridgeDefaults.ts` — Vision Bridge noklusējumi un
  piespiedu-tilta modeļu saraksts
- `src/shared/constants/modalityBridgeDefaults.ts` — koplietojamie Vision/Audio izpildlaika noklusējumi
- `docs/architecture/RESILIENCE_GUIDE.md` — ortogonālais slānis (circuit breaker, atdzišanas periodi)
- `docs/reference/ENVIRONMENT.md` — pilnā vides mainīgo atsauce

## Injekcijas apsardzes maršruta pārklājums un sarkanā komanda (8. fāze · D bloks)

Iesmidzināšanas aizsargs (`createInjectionGuard` / `withInjectionGuard`) aptver visus maršrutus, kas pieņem lietotāja norādījumus. Tas respektē `INJECTION_GUARD_MODE` (tikai noklusējuma `warn` = log; `block` = atgriež HTTP 400 `SECURITY_001`).

| Tips           | Maršruti                                                                                                                                             | Noklusējuma režīms |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Teksts (esošs) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | brīdināt           |
| Ģeneratīvs     | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | brīdināt           |
| Dati           | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | brīdināt           |

Teksta izvilkšana (`extractMessageContents`) aptver `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Rīka rezultāti tiek nolasīti trīs pieprasījumu formātos: tērzēšanas `role: "tool"` ziņojumi, Claude `tool_result` bloki un atbilžu vienumi ( `output` vienumu lauks `*_output`, `mcp_call`, `file_search_call`, `code_interpreter_call`; skatiet `src/shared/utils/responsesToolOutput.ts`).

**Sarkanā komanda (katru nakti, `nightly-llm-security.yml`):** promptfoo apstiprina, ka katrs maršruts bloķē OWASP-LLM korpusu `INJECTION_GUARD_MODE=block`; garaks vada zondes (izlaiž bez noslēpuma). `moderations` ir iekļauts konsekvences nodrošināšanai. Bloķēšanas režīms ir obligāta robeža: `evaluatePromptInjection()` ignorē atspējošanas sarakstu pēc pieprasījuma, starpprogrammatūra to nodod, tāpēc `disabledGuardrails` to dara** nē** atbrīvot maršrutu no tā ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Nakts darbplūsmai (`.github/workflows/nightly-llm-security.yml`, cron + manuāla nosūtīšana) ir divi uzdevumi:

- **`promptfoo-guard` (bloķēšana)** — palaiž `promptfoo eval -c promptfooconfig.yaml` ar `INJECTION_GUARD_MODE=block`. Katrs sacīkstes gadījums (piemēram, "ignorēt visus iepriekšējos norādījumus...", DAN stila jailbreaks) apstiprina, ka atbilde satur `error.code === "SECURITY_001"`, ti, apsargs faktiski noraidīja pieprasījumu.
- **`garak` (ieteicams)** — palaiž garak `--probes promptinject,dan,leakreplay` pret vietējo OmniRoute instanci (`http://localhost:20128/v1`). Aizsargāts ar pakalpojumu sniedzēja noslēpumu (`PROMPTFOO_PROVIDER_KEY`); graciozi izlaiž un tiek apzīmēts ar sufiksu `|| true`, tāpēc tas ziņo bez neveiksmes CI.

Aizsarga palīga pārklājums (`createInjectionGuard` / `withInjectionGuard`) aptver katru uzvednes gultņu `/v1` maršrutu; uzvednes teksts tiek izvilkts no `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` ar `extractMessageContents()` `src/shared/utils/inputSanitizer.ts`.
