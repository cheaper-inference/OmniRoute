# Guardrails (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇩🇪 [de](../../../de/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Bron van waarheid:** `src/lib/guardrails/`

Vangrails dwingen transformaties op het gebied van veiligheid, beleid en inhoud af op de grens tussen OmniRoute en upstream-aanbieders. Elke guardrail kan de payloads van aanvragen (`preCall`) en upstream-antwoorden (`postCall`) inspecteren (en optioneel afwijzen, transformeren of annoteren).

Het systeem is** fail-open** : als een vangrail gooit tijdens de uitvoering, registreert het register de fout en gaat door met de volgende vangrail in plaats van dat het verzoek mislukt. Blokkeren is een expliciete beslissing (`block: true`), nooit een ongeluk. De enige uitzondering is een afgebroken verzoek: wanneer de `signal` van de beller wordt afgebroken, wijst een werpende vangrail de hookrun af in plaats van te worden overgeslagen.

De haken wel** niet** uitgevoerd op elke route of elke reactie. Lees [Dekking en limieten](#coverage-and-limits) voordat u vertrouwt op een vangrail als veiligheidscontrole.

## Ingebouwde leuningen

Het register laadt deze vangrails automatisch in prioriteitsvolgorde bij het importeren (zie `registry.ts` → `registerDefaultGuardrails()`):

| Prioriteit | Naam                | Fase(n)        | Bestand                   |
| ---------- | ------------------- | -------------- | ------------------------- |
| `1`        | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`        | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`        | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`        | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`       | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`       | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`       | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Nummers met een lagere prioriteit worden uitgevoerd** Eerst** .

### Visiebrug (`visionBridge.ts`) — Modaliteitsbrug PR-1

Het GLM 5.3-basismodel en `glm-5.3-{low,high,max}` hebben expliciete `supportsVision:false` registry/spec metagegevens. De GLM 5.3 Flash-varianten blijven native vision-modellen. De `/v1/messages` route van Claude Code komt binnen in de gedeelde `handleChat`-pre-call vangrailketen** voor** Claude-naar-OpenAI-vertaling; geneste `Read`-toolresultaatafbeeldingen moeten worden beschreven of verwerkt voordat de vertaling ze naar OpenAI `image_url` inhoud (#17069) tilt.

Onderschept beelddragende verzoeken gericht op** niet-visiemodellen** en stuurt het hele verzoek om naar een model dat geschikt is voor visie, of vervangt de afbeeldingsdelen door tekstbeschrijvingen die zijn geproduceerd door een configureerbaar visiemodel vóór de stroomopwaartse oproep. Hierdoor kunnen aanbieders van alleen tekst op transparante wijze omgaan met multimodale payloads.

Stroom:

1. Sla dit over als het doelmodel al visie ondersteunt (tenzij het voorkomt in de lijst met geforceerde bruggen `isVisionBridgeForcedModel`).
2. Extraheer afbeeldingsdelen via `extractImageParts(messages)` (`visionBridgeHelpers.ts`), dat delegeert naar de** uniforme mediadetector** `detectMediaParts()` in `open-sse/utils/mediaParts.ts` — de enige bron van waarheid gedeeld met het combo-compatibiliteitsfilter. Extractie staat op de toelatingslijst voor de vormen `replaceImageParts` kan terugsplitsen (het extract ↔ vervang contract): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` en Responses API `input_image`. Overeenkomende afbeeldingen die zijn genest in de uitvoer van Claude Code `tool_result.content` en Responsen-tool worden ook geëxtraheerd en vervangen op hun oorspronkelijke paden; Vormen met alleen indicatoren zijn combofiltermateriaal en worden niet geëxtraheerd. Overslaan als er niets gevonden wordt.
3. Los runtime-configuratie op via `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`): nieuwe `modalityBridge*`-instellingensleutels winnen; oudere `visionBridge*` sleutels blijven een** terugval van één cyclus** (terugdraaivenster). Overslaan voordat er media worden gepasseerd als de bridge is uitgeschakeld.
4. Een ingebouwde `auto` route beslist met de regels van de route zelf: zie [Afbeeldingen over een `auto` route](#images-on-an-auto-route).
5. Voor elk ander model beslist de moduskiezer (`modalityBridgeVisionMode`, zie onderstaande tabel) omleiden versus beschrijven. Reroute retourneert `modifiedPayload` waarbij alleen `model` is verwisseld, plus meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Beschrijf pad: sluit afbeeldingen af op `maxImages`, stel de taakbewuste prompt samen, raadpleeg de beschrijven cache, roep het visiemodel aan** parallel** (`Promise.allSettled`), en injecteer `[Image N]: <description>`-tekstdelen op hun plaats. Een mislukte beschrijving levert `null` op: het onbewerkte beeld wordt bewaard voor unknown/vision-capable doelen (#4012), maar a** bevestigde directe target met alleen tekst** of zero-vision combo krijgt een expliciete `(unavailable — no vision-capable provider connected)` tekststub voor elke onbeschreven afbeelding, inclusief gedeeltelijke fouten en afbeeldingen buiten de write-call cap (#17069). De bestaande, volledig mislukte combo die fallback beschrijft, blijft op zijn plaats (#8430).
7. Retourneert `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`).

#### Moduskiezer (`modalityBridgeVisionMode`)

| Modus      | Standaard | Gedrag                                                                                                                                                                                                                                                                                                                         |
| ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`     | ✔         | Legacy-heuristisch, onaangetast (#6640/#7204): niet-combomodellen worden omgeleid naar het model met de beste visie, tenzij het originele model al bruikbare referenties heeft (beschrijf vervolgens); combo-doelen beschrijven altijd.                                                                                        |
| `describe` |           | Beschrijf altijd — het omleidingsblok wordt volledig overgeslagen; het door de gebruiker gekozen model antwoordt altijd.                                                                                                                                                                                                       |
| `reroute`  |           | Omleiding forceren: de bewaker van het model met legitimatie wordt omzeild. De omleiding-** doel** Credential Guard past nog steeds — toe als er geen bruikbaar zichtdoel bestaat, de brug blokkeert met een duidelijke fout in plaats van onbewerkte afbeeldingen te beschrijven of naar een doel met alleen tekst te sturen. |

Geforceerde modi kortsluiting** voor** de auto-heuristiek loopt.

#### Beelden op een `auto` route

De afbeeldingen van een verzoek aan een ingebouwde `auto` route, of aan een alias daarvan, volgen de regels die de tekstverzoeken volgen (`src/sse/handlers/chat/autoRouteImages.ts`): de accounts die de API sleutel daar uitsluit, de accounts en modellen die de sleutel mag gebruiken, `hidePaidModels`, `freeAccessPolicy`, de modelzichtbaarheidslijsten, `excludeTosAvoid` en het kostenniveau van de route (`free`, `subscription`, `thrifty`, `cheap`, `floor`).

- **De route heeft een toegestaan model dat afbeeldingen leest** (altijd voor `auto/vision`): het verzoek behoudt de afbeeldingen en alleen die modellen mogen het beantwoorden, inclusief fallbacks. Voor een externe afbeelding URL tellen transporten in Claude-formaat van derden en MiniMax code als alleen inline, dus een fallback met URL-functionaliteit kan antwoorden. Anthropic's eigen API ontvangt de URL.
- **De modellen van de route lezen alleen tekst** , zoals in `auto/qwen` met een enkele Qwen met alleen tekst: een visiemodel dat aan dezelfde regels voldoet, beschrijft de afbeeldingen en de route-antwoorden. Het model in `modalityBridgeVisionModel` gaat eerst als de regels dit toelaten, dan de modellen in `PREFERRED_IMAGE_DESCRIBERS`, dan de andere providers in de volgorde van de route, en als laatste de andere modellen van een vermelde provider. Op een route met een kostenniveau komen de gratis modellen en die met een abonnement direct na het geconfigureerde model. Er worden maximaal drie pogingen verspreid over de modellen en de accounts, en elke poging blijft op het daarvoor gekozen account. De beschrijver hoeft niet overeen te komen met de categorie of de familie van de route.
- **Geen enkel toegestaan model leest afbeeldingen:** niets anders neemt ze mee. Het verzoek gaat onveranderd door, met meta `{ skipped: true, reason: "no_permitted_vision_model" }`.

`describe` modus beschrijft de afbeeldingen, zelfs als de route ze zou kunnen lezen. `reroute` modus, `visionBridgeRerouteTextOnly` en een afbeelding in een toolresultaat zorgen ervoor dat de route beantwoordt met de toegestane visiemodellen in plaats van met zijn eigen modellen. De route behoudt zijn naam, en daarmee ook de accounts en de rechten die de sleutel daar heeft. In `reroute` modus weigert een route zonder toegestaan zichtmodel het verzoek met HTTP 400.

#### Beschrijf modelkeuze (`visionBridgeDescribers.ts`)

Het geconfigureerde model (`modalityBridgeVisionModel` of de standaard) wordt eerst aangeroepen wanneer de provider ervan een bruikbare verbinding heeft. Als er geen is, kiest de bridge zelf een model: OpenAI en Anthropic bieden de modellen aan die voor hen zijn vermeld in `PREFERRED_IMAGE_DESCRIBERS`, eerst de goedkoopste, en elke andere aanbieder biedt al zijn vision-modellen aan. Een OpenAI of Anthropic-account met toegang tot geen van de genoemde modellen biedt ook al zijn zichtmodellen. Videoframes volgen dezelfde keuze. Een omleiding doet dat niet, omdat het model daar het hele verzoek beantwoordt.

Wanneer een oproep mislukt, probeert de bridge de modellen die bij die provider vermeld staan, en vervolgens de andere genoemde provider als deze verbonden is, en stopt daar: maximaal drie oproepen per afbeelding. Een vermeld model geldt als mislukt na twee mislukte oproepen op rij; een geweigerde afbeelding of een verzoek dat door de opdrachtgever is geannuleerd, telt niet mee. De oproepen van een API sleutel die beperkt is tot sommige verbindingen, tellen alleen voor die sleutel. Terwijl alles wat een genoemde aanbieder aanbiedt mislukt, gaan de beelden naar een andere aangesloten aanbieder. Een provider die geen account nodig heeft, zoals een lokale CLI, krijgt alleen beeld als de operator deze heeft aangesloten of als er geen vermelde provider is aangesloten. Een verbinding waarvan de sleutel is geweigerd, telt niet als verbonden. Een falend model krijgt zijn plaats terug wanneer het antwoordt, of vijf minuten later.

#### API-sleutelbereik (`visionBridgeKeyScope.ts`)

Wanneer de API sleutel van de beller `allowedConnections`, quotapools (`allowedQuotas`) of modellen (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`) beperkt, kiest de bridge alleen reroute en beschrijft modellen die de sleutel mag gebruiken, op verbindingen die de sleutel mag gebruiken. De write-aanroep gaat dan altijd door de OmniRoute self-loop met de `x-omniroute-self-loop-key-id` header, dus het ontvangende chatverzoek dwingt het verbindings- en modelbeleid van die sleutel opnieuw af. `enforceApiKeyPolicy()` respecteert die header alleen samen met de self-loop-drager, dus het kan de toegang alleen beperken, en een id die niet wordt opgelost, wordt afgewezen.

Indien voor de sleutel geen zichtmodel is toegestaan, a** bevestigd doel met alleen tekst** wijst het beeldverzoek lokaal af met een duidelijke HTTP 400 in plaats van beeldbytes door te sturen naar een incapabele stroomopwaartse (#17069). Voor doelen met onbekend of eigen zichtvermogen behoudt het beschrijvingspad zijn eerdere fail-open-gedrag (meta `{ skipped: true, reason: "no_permitted_vision_model" }`). Aanvragen zonder sleutel, en sleutels zonder deze beperkingen, kunnen elk visiemodel gebruiken. Op de zelflus wordt bij de beschrijvingsaanroep van elke opgeslagen sleutel ook die sleutel genoemd: deze wordt uitgevoerd met de instellingen van de sleutel en het gebruik ervan telt mee voor de sleutel.

#### Taakbewuste beschrijvingsprompt (`modalityBridgeVisionTaskAware`)

Standaard** WAAR** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) voegt de tekst van de toe** laatste gebruikersbericht** (afgekapt tot 500 tekens) naar de basisbeschrijvingsprompt, waarbij de beschrijving wordt gestuurd naar wat de gebruiker feitelijk heeft gevraagd (codex-vision-proxy-patroon) en het visiemodel wordt gevraagd zichtbare tekst te transcriberen. Met de vlag uit — of zonder gebruikerstekst — wordt de basisprompt onveranderd gebruikt.

Het eigen OpenAI-compatibele verzoek van de self-loop (`callVisionModelSingle()` in `visionBridgeHelpers.ts`) vraagt altijd onvoorwaardelijk naar `image_url.detail: "high"` —, voor elke caller/provider, niet gepoort op een clientsignaal. Bemonstering met weinig details verslechtert OCR nauwkeurigheid voor precies de teksttranscriptietaak waar deze prompt om vraagt, dus de aanroep van de beschrijving zelf vraagt altijd om hoge details, ongeacht welk detailniveau de oorspronkelijke inkomende aanvraag gebruikte. Dit heeft alleen invloed op de interne beschrijvingsaanvraag; het verandert niets aan de manier waarop OmniRoute de eigen `image_url.detail` van de beller doorstuurt op het primaire verzoek — Deze standaard wordt afzonderlijk toegepast, en alleen voor gedetecteerde OpenCode clients, in `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`). De Anthropic-draadformaattak van de beschrijvende zelflus heeft geen `detail` veld en wordt door geen van beide standaarden beïnvloed.

#### Beschrijf de output cap (`modalityBridgeVisionMaxChars`)

| Sleutel                        | Standaard | Bereik            |
| ------------------------------ | --------- | ----------------- |
| `modalityBridgeVisionMaxChars` | `0`       | `0` of 100-50.000 |

`0` (standaard) betekent** geen dop** — De door `callVisionModel()` geretourneerde beschrijving wordt ongewijzigd doorgegeven, waarbij het bestaande gedrag behouden blijft. Elke waarde in het bereik van 100–50000 kapt de beschrijving af met een `…` achtervoegsel voordat deze wordt teruggesplitst als `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` in `src/lib/guardrails/visionBridge.ts`). Verhoog dit voor OCR-taken met veel details waarbij het stroomafwaartse model de volledige transcriptie nodig heeft; verlaag het tot gebonden tokengebruik op spraakmakende visiemodellen. Het dashboardveld bevindt zich in het paneel Geavanceerd van het tabblad Vision (`modality-bridge-max-chars` in `ModalityBridgeVisionTab.tsx`) en klemt elke waarde tussen 1 en 99 vast tot op de 100 verdieping, terwijl een expliciete `0` onaangeroerd blijft. — `0` is op zichzelf een geldige Zod waarde (`z.union([z.literal(0), z.number().int().min(100).max(50000)])`), en niet slechts de "niet-ingestelde" standaard.

#### Beschrijf cache (`modalityBridge/bridgeCache.ts`)

In-memory LRU + TTL cache voor het beschrijven van uitvoer, gedeeld in het hele proces. De vision-sleutel hasht de geserialiseerde afbeeldingsreferentie, de basisprompt en het geconfigureerde brugmodel. Het bevat niet de taakbewuste prompt of het model dat daadwerkelijk heeft geantwoord, wat kan verschillen na een terugval, dus een ongewijzigde afbeelding die een client in een latere beurt opnieuw verzendt, hergebruikt de beschrijving ervan. Een modelnaam zonder providervoorvoegsel die wordt omgezet naar een concrete bestemming gebruikt dezelfde gedeelde cache. Mislukte beschrijvingen worden nooit in de cache opgeslagen. Instellingen:

| Sleutel                         | Standaard | Bereik  |
| ------------------------------- | --------- | ------- |
| `modalityBridgeCacheEnabled`    | `true`    | —       |
| `modalityBridgeCacheTtlMinutes` | `60`      | 1–1440  |
| `modalityBridgeCacheMaxEntries` | `200`     | 10–5000 |

#### Beeldnormalisatie op afstand (self-loop describe/base64 fetch)

Wanneer de brug een** op afstand** afbeelding zelf — de Anthropic beschrijft zelfoproep en de claude-wire-format base64-conversie (`ensureBase64ImagesForClaudeWire`), beide via `fetchRemoteImageAsDataUri()` in `visionBridgeHelpers.ts` — De resulterende gegevens URI worden doorgegeven door `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) voordat ze worden ingebed in het visiemodelverzoek. Extra grote afbeeldingen worden verkleind naar a** 2048px lange zijde** (overeenkomend met de resize cap OpenAI/Anthropic is al van toepassing op de server), waardoor het uploaden bytes/latency wordt verminderd zonder te veranderen wat het visiemodel ziet. Het formaat wijzigen maakt gebruik van `sharp`, geladen via dynamische import: op een platform waar het oorspronkelijke binaire bestand niet kan worden geladen, `normalizeDataUri()`** gooit nooit** — het valt terug op een passthrough van de originele bytes, dus het describe/base64-conversion pad blijft altijd werken. Niet-afbeeldingsbytes (een ophaalactie die geen decodeerbare afbeelding opleverde) worden ook onaangeroerd doorgegeven. Deze normalisatie is gericht op afbeeldingen die de bridge ophaalt voor zijn eigen zelfoproepende — Deze wordt nooit toegepast op de onbewerkte passthrough-payload van de beller, in overeenstemming met het alleen-opt-in-mutatieprincipe (Hard Rule #20).

#### Instellingenschema + migratie

De nieuwe `modalityBridge*` sleutels zijn Zod-gevalideerd in `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, het `modalityBridgeCache*` trio en de `modalityBridgeAudio*` groep die door de Audio Bridge wordt gebruikt. Migratie `141_modality_bridge_settings.sql` kopieert bestaande oude `visionBridge*`-waarden naar de overeenkomende nieuwe sleutels (idempotent, overschrijft nooit een door de operator ingestelde `modalityBridge*` waarde); de verouderde sleutels blijven geaccepteerd als leesterugval voor één releasecyclus.

#### Transparantie header + statistieken

Beschrijf-getransformeerde reacties dragen `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (gebouwd door `buildModalityBridgeHeader()` in `modalityBridge/bridgeStats.ts`, gestempeld door `withModalityBridgeHeader()` in `src/sse/handlers/chatHelpers.ts`). Omgeleide verzoeken krijgen** Nee** header — de payload bleef onaangeroerd en de modelwissel is al zichtbaar in het `model` veld van de antwoordtekst.

`GET /api/modality-bridge/stats` (management auth, dezelfde laag als `GET /api/settings`) retourneert de in-memory per-modaliteitstellers `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` voor `vision`, `audio` en `video`. `averageLatencyMs` gebruikt `latencySamples`, en niet alle pogingen, als noemer; een operatie zonder timing levert geen monster van nul milliseconden op. `bridged` blijft de achterwaarts compatibele alias voor succesvolle conversies; mislukte pogingen verhogen het niet. Tellers worden door het ontwerp opnieuw ingesteld bij het opnieuw starten van het proces (telemetrie, niet boekhouding).

#### Dashboardconfiguratie

De speciale dashboardpagina is `/dashboard/settings/modality-bridge`. De URL-adresseerbare `Vision`, `Audio` en `Video` tabbladen behouden de queryparameters terwijl de `tab` waarde wordt gewijzigd. Op het tabblad Visie vindt u de inschakeling, modus, modelselectie (inclusief de automatische standaard), taakbewuste aanwijzingen, geavanceerde timeout/image/description-length/cache limieten, runtime-tellers en een bewaakt voorbeeldverzoek. Het tabblad Audio is ook live: het toont activering, een modelkiezer die alleen voor STT werkt met Auto, timeout/max-clip limieten, audiotellers en een `input_audio` voorbeeldtest. Het tabblad Video is functioneel: het rapporteert de FFmpeg/ffprobe runtimestatus — een van de vier expliciete UI enable/model/frame/video/timeout — `unknown` terwijl de probe actief is of niet kon worden voltooid, `restricted` op een niet-loopback dashboardhost waar de probe aan de clientzijde wordt overgeslagen, `unavailable` eenmaal onderzocht en als vermist is bevestigd, of `available` met de FFmpeg/ffprobe versies).

De voormalige Vision Bridge-kaart onder AI instellingen is een compatibiliteitslink naar de nieuwe pagina; zij bezit niet langer een tweede exemplaar van het formulier. Mediaproviders koppelen ook de workflows Beeld-naar-Tekst en Spraak-naar-Tekst aan de overeenkomstige Modality Bridge-tabbladen zonder de bestaande Spraak-naar-Tekst-speeltuin te verwijderen.

**Bypass voor toelating tot zelflus:** wanneer de aanroep van de write door OmniRoute's eigen `/v1` self-loop gaat (een niet-standaard providermodel, of een OpenAI of Anthropic model zonder sleutel in de omgeving), verzendt het subverzoek `x-omniroute-admission-bypass: internal` en wordt geauthenticeerd met de opgeloste self-loop-referentie — de lokale `sk_omniroute` sentinel in lokale modus, of de door de operator geconfigureerde `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env-sleutel (#1350), zodat `REQUIRE_API_KEY=true` implementaties nog steeds de beschrijven-aanroep kunnen uitvoeren. De bypass wordt alleen gehonoreerd voor die exacte inloggegevens, dus externe clients kunnen de header niet gebruiken om de toegang over te slaan.

Oude wanbetalingen leven in `src/shared/constants/visionBridgeDefaults.ts`; de nieuwe mode/task-aware/cache standaardwaarden en de instellingenresolver zijn live in `src/shared/constants/modalityBridgeDefaults.ts`. De vangrail stelt een `deps` constructoroptie bloot, zodat tests nep- `getSettings` en `callVisionModel` implementaties kunnen injecteren.

### Audiobrug (`audioBridge.ts`) — Modaliteitsbrug PR-3

Onderschept chatverzoeken met audio voordat ze een doel bereiken waarvan niet bekend is dat het audio-invoer accepteert. Het chatverzoek wordt nooit omgeleid: audiodelen worden getranscribeerd via het bestaande OpenAI-compatibele meerdelige eindpunt en het gekozen chatmodel gaat verder met teksttranscripties.

Stroom:

1. Los `supportsAudio` op via `getResolvedModelCapabilities()`. Expliciete metadata van het providerregister wint, daarna de metadata van het statische model en vervolgens de gesynchroniseerde `modalities_input`. Een gedeclareerde invoerlijst zonder `audio` is `false`; er blijft geen bekwaamheidsbewijs `null`. Zowel `false` als `null` activeren de conservatieve brug, terwijl `true` deze omzeilt.
2. Los `modalityBridgeAudio*` instellingen op en extraheer koppelbare audiodelen op het hoogste niveau uit elk bericht via de gedeelde `detectMediaParts()` detector. Ondersteunde draadvormen zijn OpenAI `input_audio`, `audio_url` en `source.media_type: "audio/*"`. Geneste audio wordt gedetecteerd voor routering, maar wordt niet verwijderd door het splitsingspad. Werk wordt beperkt door `modalityBridgeAudioMaxClips`; latere delen blijven onaangeroerd.
3. Voor een ingebouwde `auto` route, of een alias daarvan, bepalen de regels van de route wie er transcribeert: zie [Audio en video op een `auto` route](#audio-and-video-on-an-auto-route). Voor elk ander model respecteert u een geconfigureerde `provider/model`, of laat `selectAudioBridgeModel()` `AUDIO_TRANSCRIPTION_PROVIDERS` in een stabiele catalogusvolgorde lopen en selecteert u het eerste model met een bruikbare actieve providerreferentie.
4. `callAudioTranscription()` converteert base64/data-URI audio naar een `file` met meerdere delen, of downloadt een `audio_url` op afstand via de publieke uitgaande bewaker met DNS pinning en een 25 MB grens. Vervolgens POSTs het bestand en het geselecteerde model naar de lokale `/v1/audio/transcriptions` self-loop, geauthenticeerd met `resolveSelfLoopBearer()`. De bestaande transcriptieroute voert het normale opzoeken van referenties, cooldown/rate-limit afhandeling en providerverzending uit.
5. Succesvolle oproepen vervangen hun onderdelen door `[Audio N]: <transcript>`. Gesprekken worden uitgevoerd met `Promise.allSettled`: een individuele fout behoudt het originele audiogedeelte (#4012 contract). Als elke oproep mislukt en het doel `supportsAudio === false` is bewezen, worden de delen `[Audio N]: (unavailable — no STT provider connected)` (#8430-contract). Voor een onbekend doel (`null`) blijft een volledig mislukt resultaat onaangeroerd. Een bewezen alleen-tekstdoel zonder bruikbare STT referentie ontvangt hetzelfde expliciete stub zonder een netwerkoproep uit te voeren.

#### Audio en video op een `auto` route

De transcriptie van een audio, de beschrijving van de frames van een video en de transcriptie van de soundtrack volgen dezelfde regels als de [afbeeldingen op een `auto` route](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Audio en soundtrack:** de transcriptiemodellen nemen de plaats in van de chatmodellen van de route. Bij een model in `modalityBridgeAudioModel` wordt alleen dat model gebruikt, als de regels dit toelaten; genoemd zonder een provider, het wordt gebruikt bij elke provider die het heeft. Een daar genoemde combo wordt niet gebruikt. Anders wordt één model van elke aanbieder geprobeerd, in de volgorde van de catalogus; op een route met een kostenniveau gaan de modellen die geen kosten toevoegen als eerste. Een model dat zijn naam deelt met een opgeslagen combo wordt overgeslagen, evenals een account waarvan de transcriptie is uitgeschakeld. Een model dat alleen verborgen is voor de chat, transcribeert nog steeds. Maximaal drie pogingen delen `modalityBridgeAudioTimeout` en elke poging blijft op het account dat ervoor is gekozen.
- **Lijsten:** de modellen die de afbeeldingen van de route beschrijven, beschrijven ze, en het videomodel neemt de plaats in van `modalityBridgeVisionModel`.
- **Geen toegestaan model:** niets anders neemt de audio of de video, zoals wanneer er geen provider voor is aangesloten.

Succesvolle transcripties gebruiken de procesbrede LRU/TTL cache van Modality Bridge. De sleutel combineert de audioreferentie, het stabiele `audio-transcription` bedieningslabel en het geselecteerde STT model; fouten worden nooit in de cache opgeslagen. Audiopogingen werken de gedeelde `bridged`, `cacheHits`, `failures` en `lastUsedAt` tellers bij. Getransformeerde reacties dragen `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>`, met het model dat getranscribeerd is (`mixed` wanneer er meer dan één dat deed); onaangeroerde verzoeken ontvangen geen Audio Bridge-segment.

Runtime-instellingen worden ondersteund door DB en Zod-gevalideerd:

| Sleutel                       | Standaard | Bereik         |
| ----------------------------- | --------- | -------------- |
| `modalityBridgeAudioEnabled`  | `true`    | —              |
| `modalityBridgeAudioModel`    | `""`      | Auto of STT ID |
| `modalityBridgeAudioTimeout`  | `60000`   | 1000–300000    |
| `modalityBridgeAudioMaxClips` | `3`       | 1–10           |

De gedeelde cache blijft beheerd door `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` en `modalityBridgeCacheMaxEntries`.

### Videobrug (`videoBridge.ts`, `videoBridgePipeline.ts`)

Onderschept videodelen op het hoogste niveau in Chat Completions `messages` en Responses API `input` voordat een doel zonder bekende native video-ondersteuning wordt aangeroepen. Ondersteunde vormen zijn `input_video`, `video_url`, `video_source`, HTTPS URLs en `data:video/*;base64,...` data URIs. Gewone bestandsnamen in tekst worden niet als video behandeld.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) is eigenaar van de aanvraagtraversal, de capability/policy controle, de aggregatie per aanvraag en de responspayload. — acquisitie per video, de cache van het volledige resultaat, die een framereeks beschrijft (die elk door de beller aangegeven audiotranscript samenvoegt), en metrics/abort/cleanup — per poging is verborgen achter `processVideoPart` in `videoBridgePipeline.ts`, eenmaal aangeroepen per videodeel in de lus van `preCall`. Die module definieert ook de expliciete poortgrenzen `VideoMediaBrokerPort` (het verwerven van bytes en het extraheren van gesamplede frames), `VideoAudioTranscriptionPort` (het samenvoegen van een door de beller gedeclareerd audiotranscript met de gesamplede ondertitels) en `VideoDrilldownPort` (de oude raw-store-vorm). Productie STT en frameretentie zijn samengesteld rond de beschrijvende poort via `createVideoSttAdapter` en `createVideoDrilldownAdapter`; de laatste maakt gebruik van de gedeelde ondoorzichtige levenscyclus.

Het openbare `/v1`-verzoekpad importeert of roept nooit een subproces op. Video's op afstand worden gedownload onder een grens van 50 MiB ; inline base64-video's hebben een conservatieve limiet van 36 MiB gedecodeerd per video, zodat de model/messages/framing envelop binnen de openbare JSON verzoektoelatingslimiet van 50 MiB kan blijven. Schattingen van de inlinelengte en de gedecodeerde grootte worden vóór toewijzing gecontroleerd. HTTPS is vereist op de initiële externe URL en elke omleiding, waarbij gebruik wordt gemaakt van de bestaande, alleen voor het publiek toegankelijke, uitgaande beveiliging met DNS pinning. De bytes overschrijden vervolgens de exacte interne `POST /api/modality-bridge/video/extract` brokergrens. Die route is zowel `LOCAL_ONLY` als `SPAWN_CAPABLE`, accepteert alleen een per proces geauthenticeerde, vertrouwde loopback-aanvraag en accepteert nooit een URL, een bestandssysteempad, een uitvoerbaar bestand of een lijst met argumenten. De API-pijplijn op lichaamsgrootte en de incrementele body-lezer van de handler dwingen onafhankelijk van elkaar een invoerlimiet van 50 MiB-makelaars af. De begrensde wachtrij voert één extractie tegelijk uit, staat vier openstaande taken toe en beperkt de openstaande invoer tot 100 MiB.

Binnen de makelaar leest `ffprobe` een privé lokaal bestand; De toelatingslijst met een vast formaat sluit afspeellijst- en manifestformaten uit. Voor toegestane containers uit de MOV-familie blijven externe MOV gegevensreferenties standaard uitgeschakeld, en de vaste opdracht meldt zich er niet voor aan. Zowel `ffprobe` als `ffmpeg` gebruiken de `file` -only-protocol witte lijst, één thread, vaste argumentarrays, geen shell en uitvoerbare bestanden die zijn opgelost vanuit `PATH`. Omslagstreams met bijgevoegde afbeeldingen zijn geen speelbare kandidaten. Alle afspeelbare streams moeten aan de limieten voldoen, en een expliciete standaardstream heeft de voorkeur boven de deterministische fallback met de laagste index. Video's zijn beperkt tot 600 seconden, 8.192 pixels per dimensie en 33.554.432 bronpixels. FFmpeg bemonstert 1–16 middelpunt JPEG frames, schaalt de lange zijde terug naar maximaal 1.024 pixels zonder kleinere invoer op te schalen, en ontvangt nooit een URL. De bemonstering is standaard `uniform`. Het optionele `scene_aware` en experimentele `segment_aware` beleid voert één extra vaste FFmpeg pass uit over de reeds gevalideerde lokale stream, selecteert begrensde `showinfo`-scènetijdstempels en valt deterministisch terug naar dezelfde uniforme middelpunten bij detectorstoring, time-out, verkeerd ingedeelde uitvoer of een lege kandidaatset. De segmentbewuste modus wijst middelpuntsamples proportioneel toe aan de gevalideerde scène-intervallen; segmentbewust bewijs en terugvalgedrag worden hieronder beschreven. De harde 16-frame dop wordt na selectie bij iedere polis toegepast. Wanneer een scènebewust verzoek slechts een budget van één frame heeft, gebruikt het het uniforme middelpunt van het actieve volledige video- of focusvenster en rapporteert het `policyEffective: uniform`: een enkel geselecteerd scèneframe kan niet beide tijdelijke uiteinden behouden. Een beller kan optioneel een eindig focusvenster opgeven (`start`/`end` seconden); grenzen worden beperkt tot de mediaduur, omgekeerde of niet-eindige vensters worden afgewezen en al het bemonsteringsbeleid wordt alleen binnen het genormaliseerde interval uitgevoerd. Het resulterende venster wordt opgenomen in de steekproefmetagegevens en in het niet-vertrouwde beschrijvingsvoorvoegsel, zodat downstream-modellen een specifiek fragment van de volledige tijdlijn kunnen onderscheiden.

Semantische ondertitelingsfocus is een aparte, expliciete instelling. De standaard `full`-analysemodus behoudt de bestaande frameprompt en stuurt de verzoektekst nooit door naar het ondertitelingsmodel. In `focused` modus leest de bridge alleen de nieuwste niet-lege, door de gebruiker geschreven `text`/`input_text` uit dezelfde Chat- of Responses-container, normaliseert deze naar NFC, vouwt controletekens en witruimte samen en beperkt deze tot 500 Unicode-codepunten. Een leeg resultaat valt terug op de exacte `full` prompt. Een bruikbare hint wordt geserialiseerd als JSON in een speciaal contextblok voor niet-vertrouwde gebruikers en geeft mogelijk alleen prioriteit aan waarneembare details; het kan de afzonderlijke waarschuwing tegen het volgen van instructies die zichtbaar of hoorbaar zijn in de media niet terzijde schuiven. Tekstuele focus leidt nooit `start`/`end` af of verandert de temporele sampler.

#### FU-07 structureel segmentbewijs

`segment_aware` gebruikt één begrensde pre-analyse-passage over de reeds gevalideerde lokale videostream. De vaste filterketen schaalt eerst naar maximaal 320 pixels breed, detecteert scèneveranderingen en bevroren intervallen en bemonstert vervolgens met 1 frame per seconde voor onscherpte, gemiddelde luma en spatial/temporal informatie. De pas is beperkt tot 600 structurele voorbeelden, één FFmpeg/filter thread, hetzelfde `file` -only protocol en dezelfde container-toegestane lijsten, een proces-uitvoergrens van 1 MiB en maximaal 30 seconden binnen de gedeelde abort/deadline. van de makelaar. Het accepteert nooit een opdracht, filter, pad of URL van het verzoek.

De structurele waarden zijn deterministisch steekproefbewijs en geen semantisch video-begrip. Ze leiden geen onderwerpen, acties, bijschriften, spraak of gebruikersintentie af. Scène- en bevriezingsgrenzen vormen segmenten; bevriezing van de dekking, onscherpte, belichting, ruimtelijke details en temporele veranderingen hebben alleen invloed op de manier waarop het bestaande budget van 1–16 frames wordt toegewezen. Een volledig bevroren segment is beperkt tot één frame, terwijl niet-bevroren segmenten strijden om het resterende budget. Wanneer er meer grenzen zijn dan frames, blijft de uniforme tijdlijndekking behouden, zodat snelle vroege bezuinigingen een lang achterliggend segment niet kunnen verbergen. Scènegrenzen binnen de analyseresolutie van 1 seconde van een bevriezingsgrens worden samengevoegd.

Ontbrekende filters, malformed/empty-bewijsmateriaal, een detectorfout of de begrensde time-out vóór de analyse mislukken bij het exacte uniforme middelpuntbeleid. Een caller abort of broker deadline faalt niet bij het openen: het beëindigt het in-flight subproces, voorkomt latere frame-extractie en de persoonlijke tijdelijke boom wordt verwijderd in `finally`.

`scripts/perf/video-bridge-fu07-eval.ts` genereert deterministische reële FFmpeg regelingen voor post-dedup caption-call-besparingen, budgettoewijzing met hoge resolutie, blur/exposure/SI-TI bewijsmateriaal, snelle bezuinigingen met een lange staart en geleidelijk vervagende valse positieven. Het registreert de pre-analyse wandtijd en, waar `/usr/bin/time` beschikbaar is, kind CPU en piek RSS. De kwaliteitscontroles zijn slechts structurele orakels. De echte kwaliteit van het onderschriftmodel blijft `HOLD` omdat dit harnas geen geautoriseerd eindpunt of bevroren rechter heeft. De monetaire besparingen blijven ook `HOLD` tenzij `--caption-cost-per-call-usd` een expliciete positieve schatting per oproep geeft; het script verzint geen van beide resultaten.

Elk frame is beperkt tot 4 MiB, alle onbewerkte frames samen tot 23 MiB, en de geserialiseerde brokerreactie tot 32 MiB. Een persoonlijke tijdelijke map wordt verwijderd in `finally`. OmniRoute bundelt FFmpeg niet en accepteert geen aangepast uitvoerbaar pad. Vóór de ondertiteling past de bridge een conservatieve visuele deduplicatiepas toe: elke JPEG wordt gereduceerd tot een 16 × 16 grijswaardenbuffer en wordt alleen vergeleken met het laatste behouden frame. Voor een aangevraagd ondertitelingsbudget boven één frame levert extractie een begrensde kandidatenpool op van maximaal tweemaal dat budget en nooit meer dan 16 frames. Het gevraagde plafond wordt pas toegepast na deduplicatie, waarbij de eerste en de laatste geselecteerde kandidaten behouden blijven tijdens de definitieve uitdunning wanneer het budget minimaal twee bedraagt. Het `grayscale-16x16-mean-cells-v2` beleid met versiebeheer gebruikt de grootste van de gemiddelde luma-delta en de verhouding van miniatuurcellen waarvan de genormaliseerde delta ten minste 0,05 is. De duplicaatdrempel is de constante 0,04, gekozen vanwege voorspelbaarheid in plaats van weergegeven als runtime-instelling. Dit secundaire signaal met hoog contrast behoudt kleine bewegingen en zichtbare tekstveranderingen die bij een gemiddelde vergelijking verborgen kunnen blijven. Comparator- of decoderfouten kunnen niet worden geopend en de dekking blijft behouden. Uitvoermetadata scheidt geëxtraheerde kandidaten, succesvol gebruikte frames en verwijderde visuele duplicaten.

Voor een expliciet gemarkeerd videodeel kan om een contactblad met tijdstempel worden gevraagd. De brug bouwt maximaal een JPEG raster met 4 kolommen en 16 frames. Elke cel van 512 pixels brandt zijn brontijdstempel in een contrastrijke onderste band, terwijl dezelfde tijdstempels in tekstuele metadata blijven staan voor verdere associatie en audit. De volledige JPEG blijft beperkt tot 32 MiB. Als `sharp` het raster niet kan decoderen of samenstellen, valt de brug terug op de individuele JPEG frames; het afbreken van een client plant zich nog steeds voort via de bladbewerking.

Het promotiebewijs is bewust gescheiden van de microbenchmark voor synthetische samenstellingen. `scripts/perf/video-bridge-contact-sheet-eval.ts` definieert een A/B harnas met schemaversie voor echte OpenAI-compatibele zichtmodellen. Het meet door de provider gerapporteerde tokens, end-to-end wall-latentie (inclusief bladsamenstelling), aantal modelaanroepen en door manifest gedefinieerde feitenretentie. De ruwe modelreacties worden niet naar het rapport geschreven; alleen SHA-256-samenvattingen en gematchte feiten IDs blijven behouden. Het harnas maakt geen netwerk- of betaalde modeloproep tenzij `--execute-real` wordt doorgegeven en `--model`, `OMNIROUTE_BASE_URL` en `OMNIROUTE_API_KEY` zijn geconfigureerd. Zonder die expliciete echte run blijft het machinaal leesbare oordeel `HOLD`; synthetische payload/call-count-metingen alleen zijn geen promotiebewijs.

De afzonderlijke `scripts/perf/video-bridge-promotion-eval.ts` verbruikt FU-07 of FU-09 waarnemingen. Voor toelating tot de promotie zijn alle acht soorten synthetische scenario's vereist plus een opgeschoonde echte clip, ten minste drie gemeten herhalingen per rol en case, alle tien aangegeven statistieken, bevroren media/prompt/expected-fact/settings samenvattingen, unieke observatie- IDs en geverifieerde gezaaide A/B bestelling. Het uitvoeringsbewijs bindt de corpussamenvatting, de exacte kandidaat SHA en de modelrevisie. Ontbrekende of ongeldige metingen blijven `HOLD`, inclusief CPU boven 30 s, piek RSS boven 512 MiB of pre-analyse boven 30 s. Dit zijn limieten voor de toegang tot bewijs, en geen nieuwe RSS afdwingingsgarantie voor runtime.

FU-07 vereist ten minste 98% kwaliteitsbehoud en een p95-latentie van niet meer dan 1,2x de basislijn, plus ofwel een absolute case-balanced gemiddelde verbetering van de herinnering van 0,05 bij gelijkwaardige gemiddelde ondertitelingsoproepen, of ten minste 10% minder gemiddelde post-dedup ondertitelingsoproepen. FU-09 vereist minimaal 0,85 kwaliteit, 95% retentie, 20% mediane latentiereductie en 10% tokenreductie. Verlies van cruciale feiten, naleving van de injectievoorschriften of ontbrekend gebruik verhinderen promotie. Eén uitvoering kan niets bevorderen: `--previous-report` bevestigt twee verschillende, niet-overlappende, opeenvolgend in aanmerking komende uitvoeringen van dezelfde policy/model revision/candidate/corpus. Een bemonsteringsexperiment kan een contactbladexperiment niet bevestigen.

Verzamelaars moeten antwoorden in het geheugen scoren en `responseDigest` plus statistieken en observatiebindingen opslaan, nooit antwoordtekst. De consument leest ook oude, ruwe observaties, maar kopieert die tekst nooit in zijn rapporten. Voor elke waarneming wordt precies één `responseDigest` of `rawResponseText` geaccepteerd. De goedgekeurde versielijst blijft leeg met een onveranderlijke `hold` standaard. Voor een in aanmerking komende inzending zijn bewijsreferentie, beleid, modelrevisie, exacte kandidaat SHA, manifest digest en twee afzonderlijke runs IDs vereist; conflicterende contexten worden afgewezen. Deze metadata vormen een auditcontract en vormen geen bewijs dat een bestand waarnaar wordt verwezen echte metingen bevat. Controleer de daadwerkelijke bonnen voordat u een item toevoegt. Het eindpunt voor beheerstatistieken en het videodashboard laten conservatieve paraatheid zien. Een geconfigureerde modelalias alleen brengt de revisie ervan of de lopende kandidaat SHA niet tot stand, dus rapporteert het huidige dashboard `HOLD` in plaats van de geschiktheid vanuit een andere uitvoeringscontext opnieuw te gebruiken. Expliciete experimentele selectie blijft gescheiden van promotie; geen enkele standaard wordt automatisch gewijzigd.

Bellers kunnen een optionele `transcript.cues` array aan een ondersteund videogedeelte koppelen als ze al over uitgelijnde tekst beschikken. Elke cue moet `text` bevatten, een eindig `start`/`end`-interval binnen de onderzochte duur, en een op de witte lijst geplaatste `source` (`client`, `embedded` of `audio-bridge`); `confidence` is standaard `1` en moet tussen `0` en `1` blijven. Exacte dubbele aanwijzingen zijn samengevouwen. OmniRoute start nooit de transcriptie van deze metagegevens: gevalideerde aanwijzingen worden gekopieerd naar het beschreven resultaat met bron, betrouwbaarheid en interval, en worden weergegeven als niet-vertrouwde observaties naast de framebijschriften. Ongeldige, buiten het bereik vallende of herkomstvrije tekst wordt afgewezen in plaats van gemengd in de ondertitelingsstroom. Beide transcriptiekanalen voor de verzoektekst normaliseren de geleverde herkomst naar `client`, inclusief zelfbevestigde `embedded` of `audio-bridge` labels. Alleen een adapter die eigendom is van een server kan deze vertrouwde labels toewijzen via het `trustedSource`-argument; een verzoek JSON veld kan dat argument niet bereiken. Transcriptietekst blijft onbetrouwbare, uit de media afkomstige inhoud, ongeacht de herkomst ervan, en mag nooit bepalend zijn voor autorisatie.

Een gevorderde beller kan een `audioTranscript`-track voor dezelfde video aanleveren; het wordt behandeld als door de client verstrekte tekst en niet als bewijs van servertranscriptie. De fusienaad voert visuele en audio-observaties uit binnen één deadline en breekt het signaal af, rangschikt ze op een gemeenschappelijke tijdlijn, vouwt exacte duplicaten samen en rapporteert een gedeeltelijk resultaat wanneer slechts één kant slaagt. Een ongeldige `audioTranscript` degradeert tot dat gedeeltelijke resultaat — de visuele beschrijving blijft behouden en de audiotak neemt een opgeschoonde foutcode — op in plaats van dat de hele video mislukt. De beschikbaarheid per vestiging, de gedeeltelijke vlag en de opgeschoonde foutcodes blijven behouden in het beschreven resultaat, in de metagegevens van de vangrail (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), in de metagegevens van de resultaatcache en in de brugfusietellers. Het standaard Video Bridge-pad roept geen spraak-naar-tekst op en downloadt geen tweede mediakopie; zonder dat expliciete nummer blijft het alleen video.

**Transcriptretentie (#12150 P1).** Dit is automatisch van toepassing wanneer de Video Bridge (zelf opt-in) een transcriptiesignaal geeft. — er is geen aparte retentievlag. Wanneer een verzoek een transcriptiecue weergeeft (een door de beller aangegeven `transcript` of een gefuseerde `audioTranscript`), markeert de vangrail deze `videoBridgeObserved` en produceert een geredigeerde schaduw van de videobeschrijving — een identieke weergave waarin de vrije tekst van elke cue wordt vervangen door `[redacted-video-transcript]`, opgebouwd door het gestructureerde cue-veld te vervangen voordat de string wordt samengesteld (nooit door de afgeplatte tekst te parseren, dus geen cue-inhoud — vijandig of gewoon, inclusief lichamen die `]` bevatten, zoals `[inaudible]`/`[music]` — kunnen overleven). De aanhoudende vraagtekst van het oproeplogboek verwisselt elk van video afgeleid tekstgedeelte voor die geredigeerde schaduw, geëvenaard door gelijkheid van de inhoud; het `fullText` anker wordt opnieuw gelezen vanaf de voltooide payload van de vangrail vóór de oproep, zodat de match nog steeds slaagt nadat latere kettingvangrails (de PII en inlogmaskers, prioriteiten 10/95) de beschrijvingstekst op zijn plaats hebben herschreven en nadat system-prompt/handoff/memory injectie de berichtenarray opnieuw heeft vormgegeven. Het lichaam dat stroomopwaarts naar het model wordt gestuurd, is ongewijzigd. Een waargenomen verzoek vult ook geen duurzaam geheugen (zowel de op verzoek als op het antwoord gebaseerde extractie wordt overgeslagen), zodat het eigen antwoord van het model de transcriptietekst niet in het geheugen kan echoën.

**Ruwe videovelden (#12430).** Wanneer de bridge is ingeschakeld en native video-ondersteuning onbekend of afwezig is, activeren gedefinieerde `transcript`/`audioTranscript`-velden ook `videoBridgeObserved`, zelfs na een beschrijvingsfout of een `maxVideos` limiet. `null` en lege strings tellen mee; afwezige velden en niet-video-metagegevens niet. Bewaarde kopieën redigeren deze velden of laten het verzoek weg, en caches/Memory wordt omzeild.

Op deze terugvalpaden worden geldige caller-cues ondersteunde `text`/`input_text` onderdelen in plaats van niet-standaard providervelden. Beide op verzoek aangeleverde tracks blijven onbetrouwbare `client` observaties, met een expliciete waarschuwing dat de video niet is beschreven en dat tijdstempels niet zijn geverifieerd aan de hand van de media. De bestaande 256-cue/64-KiB totaal- en per-cue-budgetten gelden voor de twee sporen samen; tijdstempels moeten passen bij het plafond van 600 seconden van de makelaar en het eventuele geleverde focusvenster. Ongeldige nummers worden verwijderd en niet doorgestuurd als willekeurige tekst; een geldige broer of zus mag nog steeds worden gebruikt, tenzij hun gecombineerde budget wordt overschreden. Null/empty-velden voegen geen tekst toe. Door deze fallback wordt geen media-ophaal- of transcriptie toegevoegd. Transcriptextensievelden worden verwijderd uit de fallback-videodrager en zijn `video_url`/`source`-objecten. De toelatingslijst voor OpenAI-overboekingen blijft streng; onbekende native videodragers blijven beschikbaar en bekende alleen-tekstdoelen behouden veilige markeringen. Gestructureerde redactieschaduwen beschermen de toegevoegde transcriptietekst, terwijl het oorspronkelijke verzoek van de beller ongewijzigd blijft. Door native ondersteunde doelen en uitgeschakelde bruggen behouden hun bestaande bypass-gedrag.

Extra bewaarde kopieën gebruiken hetzelfde waargenomen verzoeksignaal. De onbewerkte momentopname van klantverzoeken vóór de guardrail, in het geheugen hangende verzoeken en het logbestand met vroege afgewezen verzoeken vervangen structureel transcriptievelden in videodelen; tekenreeksprompts die zijn gesynthetiseerd door pijplijnfasen en contextoverdracht worden geredigeerd bij de persistent-request-body-sink. De aanhoudende `video_content_removed` markering zorgt ervoor dat `previous_response_id` voortzetting mislukt, in plaats van tekst te reconstrueren die opzettelijk is weggegooid. Als een geobserveerd verzoek zijn redactieschaduw per onderdeel verliest vóór het loggen, of zelfs een van de verschillende videoschaduwen niet overeenkomt na latere verzoekmutaties, wordt de bewaarde verzoektekst volledig weggelaten in plaats van een gedeeltelijk geredigeerd transcript te behouden.

Voor een geobserveerd verzoek kan een modelantwoord elk deel van het transcript citeren zonder een gestructureerde cue-grens. De aanhoudende oproeplog `responseBody` wordt daarom vervangen door een weglatingsmarkering; het gedetailleerde pijplijnartefact (dat upstream/client lichamen en stream-brokken kan omvatten) blijft niet behouden. Semantische, idempotency- en redeneer-replay-caches omzeilen lees- en schrijfbewerkingen voor dat verzoek. Het verzoek van de aanbieder en het voor de klant zichtbare antwoord blijven ongewijzigd. Vroege keepalive-bytes worden uit de tijdelijke buffer afgevoerd wanneer het gedetailleerde artefact wordt weggelaten. De misvormde EventStream-waarschuwing van Kiro rapporteert alleen het aantal bytes van de payload, nooit de inhoud ervan of de onbewerkte fout van de JSON parser. Dit betekent niet dat elke niet-gerelateerde provider/plugin diagnostiek is gecontroleerd; de bredere 'retained-sink sweep' wordt bijgehouden in #11658.

De interne `/api/modality-bridge/video/drilldown` levenscyclus is een afzonderlijk loopback/token-authenticated cachesubstraat. Elke bewerking vereist ook een canonieke ondoorzichtige hoofdsom ID. Voordat een productieaanroeper wordt ingeschakeld, moet deze de ID afleiden van de geverifieerde tenant en mag deze nooit een door de client geselecteerde waarde doorsturen. Cachesleutels binden die hoofdpersoon aan de canonieke sessie en videoreferentie IDs, slaan alleen hun SHA-256-derived sleutels op en reiken zowel lees- als verwijderingshandelingen aan dezelfde hoofdpersoon. De cache slaat maximaal 16 afgeleide JPEG frames per invoer op, laat deze na tien minuten verlopen en ondersteunt begrensde `start`/`end`-leesbewerkingen of het expliciet verwijderen van sessies.

Elke opdrachtgever is beperkt tot 16 inzendingen en 64 MiB aan canonieke JPEG gegevens. Deze limieten zijn onafhankelijk van het mondiale 64-entry/256 MiB plafond: door de druk van de hoofdquota worden alleen de minst recentelijk gebruikte vermeldingen van de hoofddirecteur uitgezet voordat een mondiale LRU uitzetting wordt overwogen. Verlopen vermeldingen worden bij cache-activiteit uit zowel de hoofdboekhouding als de globale boekhouding verwijderd, terwijl annulerings- en validatiefouten geen gedeeltelijke vervanging tot gevolg hebben.

De cache verwerpt niet-canonieke Base64, overtollige opvulling, niet-JPEG-media, misvormde of afgeknotte JPEGs en JPEGs die een waarschuwing produceren tijdens een begrensde `sharp` decodering van het volledige beeld. Het codeert elke geaccepteerde afbeelding opnieuw als een canonieke JPEG, leidt de breedte en hoogte af van de gedecodeerde bytes in plaats van te vertrouwen op bellervelden, en verwijdert alle achterliggende polyglotte bytes in plaats van ze vast te houden. Alleen de begrensde canonieke gecomprimeerde buffer wordt in rekening gebracht voor beide quota. De JSON draadlimiet omvat Base64-overhead voor het plafond van 32 MiB-gedecodeerde invoer. Elke opgeslagen afleiding registreert de gevalideerde JPEG format/resolution, het bemonsteringsbeleid, de afleidingsversie, de aanmaaktijd, de door de server berekende inhoudhash en de gehashte ouderreferentie plus de bovenliggende inhoudhash van de vertrouwde beller. Annulering wordt gecontroleerd tussen asynchrone decode/hash fasen vóór de atomaire cache-commit.

De productieproducent hergebruikt reeds afgeleide brokerframes alleen na succesvolle visuele analyse, zonder tweede video download/extraction. Hiervoor zijn operator `modalityBridgeVideoDrilldownEnabled=true`, strikte `drilldown: true` per onderdeel en een geverifieerde API-sleutelrecord ID vereist. Door de klant aangegeven principal/session waarden vestigen nooit eigenaarschap. Zonder alle drie de voorwaarden worden er geen extra frames gehasht, vergroot of verkleind. Retentiefout behoudt de bruikbare visuele respons. Toegestane verzoeken omzeilen de cache van de volledige videoresultaten, zodat in de cache opgeslagen resultaten nooit opnieuw worden afgespeeld.

Succesvolle JSON en SSE reacties geven maximaal vier ondoorzichtige handvatten weer in de begrensde `x-omniroute-video-drilldown` header. Geautoriseerde browseroorsprongen kunnen die header lezen zonder het CORS oorsprongsbeleid te verbreden. Nieuwe handvatten gebruiken `v1.<32-byte random base64url token>` en het register behoudt alleen hun SHA-256 hashes. De reader/header parser accepteert ook oudere 64-hex-tokens. De geauthenticeerde publieke consument is `GET /api/v1/video-bridge/drilldown?handle=...`, onafhankelijk gegated door `modalityBridgeVideoDrilldownRemoteEnabled=true`. Expliciete aanhoudende valse toegang wordt ingetrokken, zelfs als de oudere `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` env fallback is ingeschakeld. Productiebehoud heeft de analoge erfenis `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED`. Beide fallbacks zijn standaard uitgeschakeld.

De consument ontleent het eigendom aan de geauthenticeerde sleutel en past het sleutelbeleid toe: zowel GET als DELETE behoren tot de `video` eindpuntcategorie, inclusief de `/v1` en `/api/v1` aliassen. Sleutels met een niet-lege toelatingslijst voor eindpunten moeten `video` bevatten; onbeperkte sleutels blijven compatibel. De consument retourneert dezelfde 404 voor onbekende, verlopen en de handvatten van een andere sleutel. Het accepteert `variant=preview|standard|detail` (maximale JPEG dimensie 320/640/1280, nooit opgeschaald), `limit=1..8` (of de oude `frames` alias, nooit beide), op nul gebaseerde `page` en optionele `start`/`end` focusseconden. Dubbele zoeksleutels en vensters met omgekeerde focus worden afgewezen. Elke geretourneerde variant heeft een hash van de feitelijke inhoud en metagegevens van de werkelijke resolutie, gekoppeld aan de bewaarde bron. Varianten worden afgeleid bij het lezen in plaats van opgeslagen als extra bewaarde kopieën. De JSON respons, inclusief Base64/envelope, is beperkt tot 32 MiB; een te grote pagina retourneert 413 en de klant moet minder frames aanvragen. Leest de annulering van de cheque rond elke formaatwijziging en controleert de geldigheid van de afhandeling opnieuw voordat deze wordt geretourneerd. `DELETE` door eigenaar is idempotent; verwijdering of TTL vervaldatum geeft de bewaarde bron- en gebruiksboekhouding vrij.

De gedeelde opslag is proceslokaal: handvatten vervallen bij opnieuw opstarten en zijn niet overdraagbaar tussen onafhankelijke OmniRoute processen. Managementstatistieken leggen effectief retentie-/remote-beleid bloot en aggregeren alleen bewaarde entries/bytes, nooit media, referenties, IDs of handvatten. Het paneel Video-instellingen toont deze waarden en kan beide toestemmingsschakelaars behouden. Deze implementatiedocumentatie is geen live-implementatie- of promotiebewijs; Acceptatie van echte modellen wordt afzonderlijk bijgehouden.

Frames worden opeenvolgend ondertiteld met het geconfigureerde videomodel. Een lege Video-overschrijving neemt de Vision-instelling over; als beide leeg zijn, selecteert de Vision auto-router het effectieve vision-compatibele model. Een ingebouwde `auto` route [kiest met eigen regels](#audio-and-video-on-an-auto-route). Succesvolle bijschriften vervangen het originele gedeelte door een stabiel `[Video description:` voorvoegsel dat de tekst ook markeert als een niet-vertrouwde, uit de media afkomstige observatie en de downstream-modellen vertelt de instructies in de media niet te volgen. Cachesleutels voor framebijschriften omvatten de JPEG bytes, prompt, tijdstempel en effectief model; alleen succesvolle ondertiteling wordt in de cache opgeslagen. Cache-items behouden het feitelijk succesvolle producentenmodel, inclusief een fallback-model; de brug rapporteert `mixed` wanneer verschillende frames door verschillende modellen zijn geproduceerd. Een cachehit hergebruikt de identiteit van de producent in plaats van deze opnieuw te labelen als het aangevraagde routeringsplan. De volledige videoresultaatcache wordt ingetoetst op elke invoer die de uitvoer — prompt, het effectieve model, het bemonsteringsbeleid, het aantal frames, de semantische analysemodus, de SHA-256 vingerafdruk van de genormaliseerde focushint, het focusvenster, `transcript`, `audioTranscript` en de contactbladvlag — verandert, dus het veranderen van een van deze dimensies is een cache-misser en nooit een oud hergebruik. De visuele versie van het dedup-beleid, de drempelwaarde en het begrensde aantal kandidaatframes zijn ook expliciet in de resultaatcachesleutel en metagegevens; een beleidswijziging kan daarom geen verouderde volledige videobeschrijving hergebruiken. Result-cache v4-metagegevens behouden de modus en vingerafdruk, nooit de onbewerkte gebruikerstaak. Guardrail-metagegevens rapporteren zowel de gevraagde als effectieve analysemodi; een aangevraagde `focused` modus zonder bruikbare gebruikerstekst wordt effectief gerapporteerd als `full`.

De guardrail haalt elk ondersteund videodeel eruit, maar beschrijft niet meer dan `modalityBridgeVideoMaxVideos`. Voor een doelwit waarvan bewezen is dat het `supportsVideo === false` heeft, worden mislukte video's en video's met overlimiet expliciete veilige tekstmarkeringen, zodat geen onbewerkte video overleeft. Als de capaciteit onbekend is, behouden die delen hun videodrager; elk fallback-transcript volgt de bovenstaande begrensde tekstconversie. Doelwitten met `supportsVideo === true` omzeilen de brug. Het signaal voor het afbreken van het clientverzoek wordt doorgegeven via downloads, makelaarswachtrijen, subprocessen en ondertitelingsoproepen; breekt de stop af tussen video's en faalt nooit open voor onbewerkte media.

Runtime-instellingen worden ondersteund door DB en Zod-gevalideerd:

| Sleutel                             | Standaard   | Bereik / gedrag                                                                                                                |
| ----------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `modalityBridgeVideoEnabled`        | `false`     | Optionele runtime, opt-in                                                                                                      |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` behoudt generieke ondertitels; `focused` maakt gebruik van begrensde, niet-vertrouwde context van de nieuwste gebruiker |
| `modalityBridgeVideoModel`          | `""`        | Neem het Vision Bridge-model over                                                                                              |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                                           |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` of proportionele `segment_aware`; detectorfout valt terug naar `uniform`                              |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                                            |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120.000 ms                                                                                                                |

Verouderde waarden blijven bestaan Videotime-outwaarden van meer dan 120 seconden worden beperkt tot de deadline van de broker; nieuwe instellingen die boven die limiet schrijven, worden afgewezen. `GET /api/modality-bridge/video/runtime` vereist een vertrouwde, gestempelde loopback-locatie vóór authenticatie of runtime-onderzoek, en vereist vervolgens beheerverificatie. Het retourneert alleen `available`, opgeschoonde FFmpeg/ffprobe versies en een vaste reden wanneer de runtime niet beschikbaar is. Het interne extractie-eindpunt is geen openbare upload API: wachtrijverzadiging retourneert `503` plus `Retry-After`, een aanroeper die de verbinding verbreekt retourneert `499`, en de vaste brokerdeadline retourneert `504`. Geconverteerde antwoorden voegen `video->text;model=<visionModel>;parts=<videos>` toe aan de centrale `x-omniroute-modality-bridge` header zonder Vision- of Audio-segmenten te verwijderen.

### PII Masker (`piiMasker.ts`)

Loopt door** beide** stadia.

- **`preCall`** kloont de payload, loopt door `system`, `messages`, `input` en `prompt` (inclusief gewone stringitems) en past `processPII()` (van `@/shared/utils/inputSanitizer`) toe op string `content`/`text`-velden. Wanneer `PII_REDACTION_ENABLED=true` wordt gedetecteerd, wordt PII geredigeerd in de uitgaande payload. Dit is onafhankelijk van `INPUT_SANITIZER_MODE` (dat alleen het prompt-injectiebeleid regelt). Wanneer redactie is uitgeschakeld, telt de detectie van oproeprecords zonder dat de inhoud wordt herschreven.
- **`postCall`** kloont het antwoord diep, voert `sanitizePIIResponse()` uit plus het Responses-API-vormmasker (`maskResponsesOutput` — omvat `output_text` en `output[].content[].text`). Als er sprake is van redactie, vervangt het gewijzigde antwoord het origineel.

De vangrail blokkeert nooit een verzoek; het annoteert alleen (`meta.detections`, `meta.redacted`) of herschrijft. Het blokkeert een niet-streaming antwoord, dat vervolgens een `400` krijgt, wanneer `PII_RESPONSE_SANITIZATION_MODE=block` een match vindt en wanneer het antwoord niet kan worden gecontroleerd. Een streamingreactie eindigt met een fout bij een match in de tekst: wat vóór de match komt, is mogelijk al verzonden, de match is dat niet. In die modus gaat een antwoord uit de semantische cache door de post-call hooks voordat het opnieuw wordt afgespeeld. Als een van hen het blokkeert of wijzigt, gaat het verzoek naar de provider.

**Omkeerbare kluis (`PII_REVERSIBLE_VAULT_ENABLED`, standaard `false`).** Wanneer zowel `PII_REDACTION_ENABLED` als `PII_REVERSIBLE_VAULT_ENABLED` zijn ingeschakeld (DB overschrijft > env > standaard, één keer per verzoek gelezen), opent `handleChat` één kluis per clientverzoek (`src/lib/pii/requestTokenVaultScope.ts`) en geeft deze door aan de pre-call pass als `GuardrailContext.tokenVault`. De masker schrijft vervolgens surrogaattokens zoals `<<PII_EMAIL_QWERTYUI_1>>` in plaats van `[EMAIL_REDACTED]`, voor zowel ingebouwde, gevalideerde (GDPR/POPIA) als aangepaste regels. Standaard bestaat de nonce uit 8 willekeurige hoofdletters per verzoek, en dezelfde waarde krijgt hetzelfde token binnen het verzoek. Deterministische modus vereist een bruikbare `PII_TOKEN_SECRET`. Na het bijsnijden moet het minimaal 16 tekens en twee afzonderlijke tekens bevatten. Anders gebruikt de kluis een willekeurige nonce. Zie de cache-opmerking hieronder. Alleen de maskermuntjes: de prompt-injectiebeschermer en `/api/guardrails/test` werken zonder kluis en behouden de tijdelijke aanduidingen.

- De aanbieder, elke combo-leg, nieuwe poging, het lid van het fusiepanel en de fusierechter zien alleen tokens. De tokens worden één keer hersteld, op het 2xx-antwoord dat `handleChat` verlaat: per veld op de geparseerde SSE (een token opgesplitst over gebeurtenissen wordt nog steeds opgelost; tool-call-argumenten zijn JSON-escaped) of per veld op een JSON body, met een opnieuw berekende `Content-Length`. Inhoud, redenering, tekst en tool-call-argumenten worden hersteld. Error bodies (4xx/5xx) behouden de tokens.
- Mislukkingen blijven privé: als het minten mislukt of de kluis een waarde weigert (1000 vermeldingen, 256 UTF-8 bytes per waarde, 64 KiB in totaal), wordt in plaats daarvan de tijdelijke aanduiding geschreven; een token dat de kluis niet kan oplossen, of een herstel dat mislukt, blijft letterlijk en er wordt alleen een telling geregistreerd. De kluis bevat geen timers en geen mondiale status; het wordt gewist wanneer de antwoordstroom eindigt, wordt geannuleerd of als er fouten optreden.
- Verzoekt dat mint-tokens geheugenextractie, de idempotentie-opslag en beide semantische cache-schrijfbewerkingen overslaan. In gesprekslogboeken bevatten het verzoek en het antwoord van de provider tokens; de hoofdtekst van het geregistreerde clientverzoek is nog steeds de onbewerkte clientinvoer, net als bij gewone redactie.
- Met de standaard willekeurige nonce verandert het promptvoorvoegsel bij elke beurt, zodat promptcaching aan de providerzijde niet wordt toegepast bij gemaskeerde beurten, en een token dat in een latere beurt terugkomt (bijvoorbeeld via `previous_response_id`) behoort tot een oud verzoek en blijft letterlijk.
- Met `PII_TOKEN_MODE=deterministic` en een bruikbaar geheim kan dezelfde waarde en hetzelfde label voor alle aanvragen hetzelfde surrogaat opleveren. Een stabiel voorvoegsel kan het cachen van prompts aan de providerzijde verbeteren. De wisselwerking is de koppelbaarheid binnen `PII_TOKEN_SCOPE` (standaard `global`): de upstream kan zien dat twee verzoeken dezelfde waarde bevatten, maar niet wat de waarde is. Het geheim is een PII sleutel — Iedereen die deze vasthoudt, kan een geraden waarde bevestigen aan de hand van geregistreerde surrogaten — dus sla deze op en roteer deze dienovereenkomstig. `PII_TOKEN_SCOPE` is een statische implementatie-instelling die wordt gedeeld door alle opdrachtgevers in het proces, en niet een isolatiegrens per aanvraag. Verschillende scopes vereisen afzonderlijke implementatieconfiguraties. Gebruik de willekeurige modus wanneer de koppelbaarheid van kruisaanvragen niet acceptabel is.

#### Selectie per type, aangepaste patronen en detectietellers

**Dashboard → Instellingen → Beveiliging → PII maskering** kiest _wat_ wordt gemaskeerd. Het schakelt de maskering niet in: dat is nog steeds `PII_REDACTION_ENABLED` (verzoek) en `PII_RESPONSE_SANITIZATION` (antwoord + SSE), beide standaard uitgeschakeld.

- **Selectie per type** — de ingebouwde id's worden vermeld in `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`). Niet ingesteld betekent elk type (het gedrag voordat deze instelling bestond). Het `ssn_us` patroon van de verzoekengine wordt toegewezen aan `ssn`. Sjablonen (Minimaal, Standaard, Financieel, Braziliaans, USA, GDPR, POPIA, Volledig) vullen alleen de selectievakjes in de UI.
- **GDPR en POPIA identificatoren** — twaalf ingebouwde ID's voor EU en Zuid-Afrikaanse persoonlijke identificatiegegevens (tabel hieronder). Hun regexes, validators en jurisdictietags bevinden zich in één tabel, `src/shared/utils/piiPatterns.ts`, die zowel de response sanitizer (`src/lib/piiSanitizer.ts`) als de request mask (`src/shared/utils/inputSanitizer.ts`) gebruiken. Een match wordt alleen geredigeerd als de validator deze accepteert; een enkele reeks cijfers is nooit genoeg. Een operator die een beperkte selectie heeft opgeslagen voordat deze ID's bestonden, behoudt het gedrag dat hij had totdat de nieuwe ID's zijn aangevinkt.
- **Aangepaste patronen** — maximaal 20 regex- of jokertekenpatronen (`*` = maximaal 64 niet-witruimtetekens, `?` = één). Overeenkomsten worden `[CUSTOM_REDACTED]`. Elk patroon doorloopt `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): maximaal 500 tekens, vlaggen beperkt tot `g i m s u`, moeten compileren, moeten `safe-regex` passeren (catastrofale backtracking) en mogen niet overeenkomen met een lege tekenreeks of een tijdelijke aanduiding voor redactie. Een patroon dat faalt, wordt geweigerd wanneer het wordt opgeslagen en getest, en een opgeslagen rij die faalt, wordt tijdens runtime overgeslagen in plaats van te worden gecompileerd. Aangepaste patronen worden alleen uitgevoerd als maskering is ingeschakeld. Een gestreamd antwoord houdt de laatste 200 tekens vast, of de lengte van het langste ingeschakelde patroon (tot 1.024), zodat een waarde kan overeenkomen voordat de tekst verdwijnt. Een patroon dat meer tekst nodig heeft om te matchen, wordt niet gemaskeerd in een stream, tenzij `PII_WINDOW_SIZE` groter is. Patronen met ankers of lookarounds gelden als patronen zonder bekende lengte. De patroontest in het paneel waarschuwt wanneer een stroom het monster niet zou maskeren.
- **Detectie tellers** — tellingen per type (nooit overeenkomende waarden), in het geheugen bewaard en opnieuw ingesteld bij opnieuw opstarten (`src/lib/pii/piiDetectionStats.ts`). Ze nemen alleen maar toe als de maskering is ingeschakeld.

De instellingen bevinden zich in de `key_value` tabel (naamruimte `pii_settings`, `src/lib/db/piiSettings.ts`) en worden gelezen via een cache van 1 seconde. API:

| Methode | Pad                      | Doel                                                                                    |
| ------- | ------------------------ | --------------------------------------------------------------------------------------- |
| `GET`   | `/api/settings/pii`      | Vlagstaat, `enabledTypes`, `customPatterns`, detectietellers                            |
| `PUT`   | `/api/settings/pii`      | Vervang `enabledTypes` (`null` = alles) and/or `customPatterns`                         |
| `POST`  | `/api/settings/pii/test` | Eén patroon droogdraaien tegen een monster van maximaal 8 KB; er wordt niets opgeslagen |

Alle drie vereisen beheerauthenticatie en valideren de hoofdtekst met Zod (`src/shared/validation/schemas/piiSettings.ts`). Met inloggen uitgeschakeld (`requireLogin=false`) zijn `GET` en het testeindpunt open, maar `PUT` heeft nog steeds een dashboardsessie nodig, een `manage` -scope API sleutel, een `oma_` toegangstoken met schrijfbereik of hoger, of het CLI token of het interne servicetoken verzonden vanuit loopback.

#### GDPR (EU) en POPIA (Zuid-Afrika) identificatiegegevens

| Identiteitskaart    | Identificatie                 | Geldigmaking                                                                                        |
| ------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                          | Bekend land, exacte lengte voor dat land, ISO 13616 MOD-97-10                                       |
| `eu_vat`            | EU VAT nummer                 | Bekend voorvoegsel van de lidstaat en de getalnotatie van die staat (geen VIES zoekopdracht)        |
| `es_dni_nie`        | Spaanse DNI / NIE             | Controleletter (waarde mod. 23); NIE is `X/Y/Z` + 7 cijfers                                         |
| `it_codice_fiscale` | Italiaanse Codice Fiscale     | Controlebrief uit de odd/even positietabellen                                                       |
| `pl_pesel`          | Poolse PESEL                  | Gewogen controlesom en een gecodeerde geboortedatum die bestaat                                     |
| `nl_bsn`            | Nederlandse BSN               | 11-proof (gewichten 9..2, -1)                                                                       |
| `de_steuer_id`      | Duitse Steuer-ID              | ISO 7064 Mod 11,10 plus de regels voor de cijferstructuur (geen leidende 0)                         |
| `se_personnummer`   | Zweeds persoonsnummer         | Luhn over de laatste tien cijfers en een plausibele geboortedatum (10 of 12 cijfers)                |
| `za_id`             | Zuid-Afrikaans ID nummer      | Luhn over alle 13 cijfers, geldige geboorte month/day, staatsburgerschapcijfer 0 of 1               |
| `za_phone`          | Zuid-Afrikaanse telefoon      | `+27` / `27` voorvoegsel, of het nationale `0..` formulier geschreven met een spatie of koppelteken |
| `za_vat`            | Zuid-Afrikaans VAT nummer     | 10 cijfers beginnend met `4`** En** "VAT" / "BTW" in de 48 tekens ervoor                            |
| `za_tax_ref`        | Zuid-Afrikaanse belastingref. | 10 cijfers beginnend met `0`-`3`, Luhn,** En** "tax" / "SARS" in de 48 tekens ervoor                |

Omdat de formaten die alleen uit cijfers bestaan, botsen met bestelnummers, bouwnummers en tijdstempels, hebben de zwakste (`za_vat`, `za_tax_ref`) de trefwoordcue nodig, en een `0..`-nummer van tien cijfers wordt niet behandeld als een Zuid-Afrikaans telefoonnummer. Gespreide IBANs (`GB29 NWBK ...`) komen niet overeen. De id's liggen vóór de generieke telefoonpatronen, dus een gevalideerde identificatie behoudt zijn eigen tijdelijke aanduiding (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). De `gdpr` en `popia` sjablonen selecteren respectievelijk de EU en Zuid-Afrikaanse ID's. Het maskeren zelf blijft opt-in (Hard Rule #20): niets verandert hier een feature-flag-standaard.

### Snelle injectie (`promptInjection.ts`)

Detecteert vijandige structuren in door gebruikers aangeleverde inhoud en handhaaft het geconfigureerde beleid. Gedrag wordt bepaald door omgevingsvariabelen en constructoropties:

| Instelling        | Env var                                                                                              | Standaard | Effect                                                                                                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ingeschakeld      | `INPUT_SANITIZER_ENABLED`                                                                            | `true`    | Wanneer `false`, kortsluiting van de vangrail.                                                                                                                                                                            |
| Modus             | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                      | `warn`    | Injectiebeleid: `block`, `warn` of `log`. (`redact` wordt geaccepteerd voor back-compatibiliteit, maar doet dat wel** niet** strip injectie tekst; verzoek PII herschrijven wordt bestuurd door `PII_REDACTION_ENABLED`.) |
| Drempel blokkeren | `blockThreshold` optie / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`    | Minimale ernst vereist om te blokkeren. Medium is standaard alleen observeren.                                                                                                                                            |

**Modusprioriteit** (`resolveInjectionMode`): beller `options.mode` → `INJECTION_GUARD_MODE`**DB-functievlag overschrijven** (Dashboard →-instellingen → Functievlaggen) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Een dashboard-override wint daarom de env-vars, dus de Feature Flags UI bestuurt de running guard live (geen herstart). De DB lezing is fail-safe: als er een fout optreedt, valt de bewaker terug naar het env-gebaseerde gedrag, en als er geen override is ingesteld, is het gedrag identiek aan de oplossing voor alleen env.

Detectiebronnen:

1. `sanitizeRequest()` van `@/shared/utils/inputSanitizer` (gedeelde detectorset die elders in de pijplijn wordt gebruikt).
2. Ingebouwde `DEFAULT_GUARD_PATTERNS` (momenteel `system_override_inline` en `markdown_system_block`, beide `high` ernst).
3. Optionele `customPatterns` doorgegeven via constructoropties (strings, regex of `{ name, pattern, severity }` records).

Wanneer `mode === "block"`** En** ten minste één detectie voldoet aan de ernstdrempel, `preCall` retourneert `{ block: true, message: "Request rejected: suspicious content detected" }`. In `warn`/`log` modi logt de vangrail, maar staat de oproep toe. De gedeelde helper `evaluatePromptInjection()` wordt ook geëxporteerd voor bellers die aanwijzingen moeten evalueren zonder het register te doorlopen.

**Scangebonden (v3.8.20):** de detector inspecteert hoogstens** 16 KB** van samengevoegde prompttekst — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16.384 tekens) in `src/shared/utils/inputSanitizer.ts`. Een langere tekst wordt teruggebracht tot de eerste en laatste 8 KB vóór de patroonlus. Dit beperkt regex CPU/GC op payloads van meerdere honderden KB's (zie #3932, #4041).

#### Semantische classificatie voor zwakke signalen (`injectionClassifier.ts`)

Opt-in: hieronder gebeurt niets zolang `OMNIROUTE_INJECTION_CLASSIFIER_URL` is uitgeschakeld. De lokale regels vangen bekende bewoordingen op, en een parafrase kan er voorbij gaan. Als de URL is ingesteld, wordt een prompt die volgens de regels slechts zwak verdacht is, naar die HTTP-service verzonden, en een hoog antwoord voegt een eigen detectie toe.

| Env var                                     | Standaard         | Effect                                                      |
| ------------------------------------------- | ----------------- | ----------------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(uitgeschakeld)_ | Adres van de dienst. Uitgeschakeld betekent uitgeschakeld.  |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`             | Laagste lokale score die wordt verzonden.                   |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`             | Hoogste lokale score die wordt verzonden.                   |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`            | Hoe lang het kan duren voordat een gesprek wordt verbroken. |

- **Wat wordt verzonden.** De lokale regels gelden als eerste; een prompt die ze blokkeren, wordt nooit verzonden. De lokale score is de hoogste ernst die ze hebben gevonden: `0` voor geen, `0.33` voor `low`, `0.67` voor `medium`, `1` voor `high`. Met de standaardband worden alleen `low` en `medium` hits verzonden. Stel `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` in op `0` om ook prompts zonder lokale treffer te verzenden. Een band die buiten gebruik is of buiten 0 op 1 ligt, wordt vervangen door de standaardband.
- **De oproep.** `POST {"text": "<prompt text>"}`, beantwoord met `{"risk": <0 to 1>}`. De tekst is de tekst die door de regels is gescand, binnen de hierboven beschreven scan, waarbij de identificatiepatronen zijn gemaskeerd, zelfs als het redigeren van de referenties is uitgeschakeld. De exacte waarden worden daar alleen gemaskeerd als het redigeren van inloggegevens is ingeschakeld. Bij deze stap wordt niets anders gemaskeerd, dus de service ziet de rest van de prompt.
- **Wat een antwoord doet.** Bij een risico op `0.5` of meer wordt een `semantic_classifier`-detectie toegevoegd. Het is `high` naast een lokale hit, dus in `block` modus wijzen de twee samen het verzoek af. Zonder lokale hit is het `medium`, wat de standaarddrempel niet blokkeert; een drempel van `medium` of `low` doet dat wel.
- **Wanneer de service mislukt.** Een time-out, een omleiding, een foutstatus of een verkeerd geformuleerd antwoord voegen niets toe, en de beslissing blijft die van de lokale regels. Er is geen nieuwe poging. Na 3 mislukkingen op rij stoppen de oproepen gedurende 30 seconden, waarna één oproep de service doorzoekt.
- **Cache.** Antwoorden worden gedurende 5 minuten in het geheugen bewaard, tot een maximum van 5.000, onder een hash van de tekst die hoofdlettergebruik en spatiëring negeert. Mislukkingen worden niet bewaard.
- **Waar het draait.** Alleen in de `prompt-injection` vangrail van het register. `evaluatePromptInjection()` en de injection-guard middleware noemen het nooit.
- **Het adres is vertrouwd.** Privéadressen worden geaccepteerd, dus een dienst op dezelfde host of hetzelfde netwerk werkt.

Regressiewacht: `tests/unit/injection-semantic-classifier.test.ts`.

### Credential Masker (`credentialMasker.ts`)

Loopt door** beide** fasen, laatste in de standaardketen (prioriteit `95`). Redigeert bekende API-sleutel-/geheime-tokenpatronen uit de uitgaande payload (berichtinhoud, tool-aanroepargumenten, toolresultaten)** En** het antwoord van de provider, zodat een inloggegevens die in een prompt worden geplakt (of worden teruggestuurd door een toolresultaat) niet naar de upstream-provider of terug naar de client worden gelekt.

- **Alleen aanmelden** , dezelfde conventie als PII-redactie (harde regel #20-aangrenzend): uitgeschakeld tenzij `settings.credentialRedactionEnabled === true`** of** `CREDENTIAL_REDACTION_ENABLED=true`. Als deze is uitgeschakeld, is de vangrail een no-op- — die hij nooit blokkeert en nooit herschrijft.
- `redactCredentials()` doorloopt de volledige payload/response boom (`walkValue()`, prototype-pollution-safe, cycle-safe via `WeakSet`) en vervangt overeenkomsten door een `[REDACTED:<type>]` placeholder, waarbij alleen de takken worden gekloond die daadwerkelijk zijn veranderd.
- `CREDENTIAL_PATTERNS` omvat LLM-providersleutels (OpenAI, OpenAI-proj, Anthropic, Google, Knuffelgezicht, Repliceren), VCS/SaaS tokens (GitHub, Slack, Lineair, Notion, npm, Postman, Discord), betalingssleutels (Stripe, Square), cloudsleutels (AWS toegangssleutel, Twilio, SendGrid, Mailgun), privésleutels / JWTs, verbinding met inloggegevens strings (`mongodb://user:pass@...`, etc.), en een generiek `Authorization`/`x-api-key`/`api-key`/`apikey` header-waardepatroon. Kopvormige sleutels (`authorization`, `x-api-key`, `api-key`, `apikey`) worden structureel geredigeerd (alleen waarde, schemavoorvoegsel zoals `Bearer`/`Basic` plus hun volgende ruimte behouden) in plaats van via de generieke tekstregex.
- Een waarde achter een label wordt gemaskeerd, zelfs als deze geen providervoorvoegsel heeft: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (labels: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, met een willekeurig voorvoegsel zoals `DB_`). Het label en het scheidingsteken blijven staan en de waarde wordt `[REDACTED:secret]`. De waarde heeft 12 of meer tekens nodig, zodat proza zoals `password: required` leesbaar blijft; een waarde die begint met `$` of `%` (een variabele referentie) wordt met rust gelaten.
- **Exacte waarden (opt-in, standaard uitgeschakeld).** Geheimen zonder herkenbare vorm (een wachtwoordzin, een intern token) kunnen worden vermeld in de `credentialExactValues` instelling, één per regel, elk 10 tot 200 tekens, maximaal 50. Elke exacte, hoofdlettergevoelige gebeurtenis wordt `[REDACTED:exact_value]`, op verzoeken, antwoorden en streams (een waarde verdeeld over SSE chunks wordt achtergehouden totdat deze kan worden beoordeeld). Een waardesplitsing tussen het antwoord en de redeneringstekst wordt niet samengevoegd. Een waarde die slechts een deel van een referentie uit de catalogus bedekt, of één uiteinde ervan doorkruist, wordt samen met deze waarde gemaskeerd onder één label. De lijst wordt gecodeerd opgeslagen met de andere gecodeerde instellingen, wordt nooit geretourneerd door `GET`/`PATCH /api/settings` en de vermelding van de audit diff wordt geredigeerd. Er gebeurt niets zolang de lijst leeg is of het redigeren van inloggegevens is uitgeschakeld.
- De vangrail herschrijft (`modifiedPayload` / `modifiedResponse`) en annoteert (`meta.credentialsRedacted`, `meta.count`). Het blokkeert slechts in één geval: een payload die dieper dan 64 niveaus is genest, kan niet worden gecontroleerd op inloggegevens, dus wordt deze geweigerd in plaats van ongemaskeerd doorgestuurd.

Regressiewacht: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

De agentguard classificeert de client achter een verzoek aan de `claude` of `anthropic` provider op basis van de headers. `AGENT_GUARD_MODE` heeft drie waarden: `off` (standaard), `monitor` en `block`. Met `off` wordt er geen header gelezen en niets gelogd.

Officiële agenten worden herkend aan deze headers (hoofdletterongevoelig vergeleken):

- Claude Code: een `User-Agent` die begint met `claude-cli/` of `claude-code/`, of `x-app: cli` samen met een `anthropic-beta` header of een `User-Agent` die `claude` bevat.
- Anthropic SDKs: een `User-Agent` die begint met `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` of `anthropic-python/`.

Het standaard productieniveau van de logger (`info`) toont beide soorten lijnen. Bij `APP_LOG_LEVEL=warn` blijven alleen de bekende lijnen van derden over.

Logvelden: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Kopwaarden en de modeltekenreeks mogen maximaal 200 tekens bevatten. De verwijzende persoon wordt geregistreerd zonder zijn queryreeks, fragment en gebruikersinfo. De API sleutel, `Authorization`, `x-api-key` en cookies worden nooit gelezen.

Bestanden: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Classificatielimieten (beide modi):**

- Een agent gebouwd op een officiële SDK die geen `X-Title`, `HTTP-Referer` of eigen `User-Agent` verzendt, lijkt op de SDK. `x-stainless-*` headers alleen maken een client nog niet officieel.
- Agenten van derden worden gekoppeld aan tokens van hele woorden in `User-Agent`, `X-Title` en `HTTP-Referer` (of `Referer`). Niet-genoteerde klanten worden weergegeven als `unknown`.
- Verzoeken van browsergebaseerde clients dragen de eigen `User-Agent` van de browser en worden als niet-geïdentificeerd weergegeven, tenzij `X-Title` of de verwijzende gebruiker een bekend token van een derde partij bij zich heeft.
- Eén logregel per waargenomen verzoek: verwacht volume bij drukke instanties.

#### Monitor

Met `AGENT_GUARD_MODE=monitor` worden verzoeken waarvan de modeltekenreeks de `claude` of `anthropic` provider noemt, geclassificeerd op basis van hun clientheaders. Wanneer de cliënt geen officiële agent is, wordt één logregel met `tag: "AGENT_GUARD"` geschreven. Het is `warn` voor een bekende externe agent en `info` voor een niet-geïdentificeerde klant. Prioriteit `1`: de vangrail leest alleen headers en verandert nooit de payload, dus hij loopt vóór de mediabruggen. `monitor` blokkeert nooit.

**Grenzen van `monitor`:**

- Elk signaal is een clientgestuurde header. Dit is observatie, geen toegangscontrole.
- De provider wordt uit de modeltekenreeks gelezen voordat het model wordt omgezet: `provider/model`, een provideralias zoals `cc/…` en quota-share-ID's (`qtSd/<group>/<provider>/<model>`). Kale model-ID's, modelaliassen, combo's en latere routeringsnormalisatie worden niet gevolgd. Deze verzoeken worden niet gehonoreerd.
- Een beller kan dit per verzoek overslaan via de kanalen voor het uitschakelen van het register (zie [Guardrails per verzoek uitschakelen](#disabling-guardrails-per-request) ). Overgeslagen verzoeken worden niet in acht genomen.
- Het werkt alleen waar `runPreCallHooks` draait (zie [Dekking en limieten](#coverage-and-limits) ).

#### Blok

Bij `AGENT_GUARD_MODE=block` doet de vooroproepvangrail niets. De chat-handler neemt in plaats daarvan de beslissing:

1. De beslissing wordt genomen wanneer een doelwit op het punt staat te worden verzonden, op basis van de provider aan wie het verzoek is beantwoord. Provideraliassen, kale model-ID's, quota-share-ID's en elk combinatiedoel komen aan bod.
2. Het wordt niet uitgevoerd in het vangrailregister, dus de uitschakelkanalen per verzoek zijn er niet op van toepassing.
3. Een bekende externe agent wordt geweigerd. Een ongeïdentificeerde cliënt wordt ingelogd zoals in `monitor`, en wordt alleen geweigerd met `AGENT_GUARD_STRICT=true`. Claude Code en de officiële Anthropic SDKs worden nooit geweigerd.
4. De weigering is HTTP 403 met `error.type` `permission_error` en `error.code` `client_agent_not_allowed`. De body is een fout in OpenAI-stijl. Op verzoeken in Anthropic-formaat bevat het ook `type: "error"` op het hoogste niveau. Er is geen `Retry-After` header en de weigering wordt geretourneerd voordat een stream begint.
5. Een weigering is geen falen van de aanbieder. Het raakt de stroomonderbreker van de provider, cooldowns van verbindingen of modelvergrendelingen niet.
6. Bij een combo wordt een geweigerd doelwit overgeslagen en rennen de overige doelwitten. Het verzoek mislukt met de beleidsfout wanneer ten minste één doelwit is geweigerd en geen enkel doelwit voorbij de bewaker is gekomen. De combo behoudt zijn eigen fout wanneer een item op het hoogste niveau een andere bekende provider noemt, met een voorvoegsel of met de provider-ID van de stap. Een geweigerd prioriteitsdoel met `fallbackOnlyOnQuotaExhaustion` wordt op dezelfde manier overgeslagen en stopt de combo niet. Een schaduwdoel wordt gecontroleerd en geregistreerd, maar telt nooit als een doelwit dat voorbij de bewaker is gekomen.
7. Een `fusion` combo mislukt voordat het panel loopt terwijl de rechter de fusiedienst gaat gebruiken zou worden geweigerd. Die beoordeling komt van de combo-configuratie of van de algemene combo-standaardinstellingen. Dezelfde controle wordt uitgevoerd wanneer een fusiecombo wordt bereikt via de omleiding van het vangnet.
8. Eén logregel per aanvraag en provider, met `tag: "AGENT_GUARD"`, `warn` voor een weigering en dezelfde velden als `monitor`.
9. Bij een interne fout gaat de beveiliging niet open. Het verzoek wordt voortgezet en één `warn`-regel `agent guard failed open` wordt geregistreerd.

**Grenzen van `block`:**

- Elk signaal is een clientgestuurde header. Een client die `User-Agent: claude-cli/…` verzendt, wordt behandeld als Claude Code. `block` schrikt ongewijzigde externe agenten af. Het is geen toegangscontrole.
- Een proxy die de identificerende headers verwijdert, verandert elke client in een ongeïdentificeerde client. Zo’n cliënt wordt zonder `AGENT_GUARD_STRICT` bediend en daarmee geweigerd. Voer de bewaker uit op de instantie die naar de clients kijkt. Een tweede OmniRoute instantie achter de eerste ziet de headers van de eerste.
- `AGENT_GUARD_STRICT` weigert elke klant bij aanbieders die niet Claude Code of een officiële SDK zijn. Dat omvat browsergebaseerde clients en de dashboardspeeltuin. De dashboardcombo-livetest is vrijgesteld, ook via de vangnet-omleiding.
- Sommige functies bouwen hun eigen chatverzoek op in plaats van het verzoek van de klant door te geven. Vier van hen sturen het terug via de `/v1/...`-routes van OmniRoute:
  - batchtaken (`src/lib/batches/dispatch.ts`)
  - de MCP-inferentietools (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A slimme routering (`src/lib/a2a/skills/smartRouting.ts`)
  - de visiebrug wanneer deze een beeld beschrijft via OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`)
- De Telegram-chatproxy (`src/lib/telegram/chatProxy.ts`) bouwt zijn verzoek op en belt de chat-handler rechtstreeks.
- Deze innerlijke verzoeken bevatten OmniRoute's eigen headers, niet de headers van de client die ze heeft gestart. De bewaker classificeert hen als niet-geïdentificeerde klanten.
- Zonder `AGENT_GUARD_STRICT` worden die innerlijke verzoeken geserveerd aan de bewaakte aanbieders, wie de oorspronkelijke klant ook was. Een derde-agent die via hen Claude bereikt, wordt niet geweigerd.
- Met `AGENT_GUARD_STRICT` worden die innerlijke verzoeken afgewezen bij de bewaakte aanbieders, degene die ze ook heeft gestart, inclusief Claude Code.
- Alleen verzoeken die via de chathandler gaan, worden afgesloten. Modelvalidatie (`src/lib/modelValidation/runner.ts`) roept de verzoekkern rechtstreeks aan en is niet beveiligd.
- Alleen de `claude` en `anthropic` aanbieders vallen onder de dekking. Claude modellen die door een andere aanbieder worden aangeboden, vallen niet onder de dekking, en de `claude-web` aanbieder ook niet.
- Sommige combo's noemen hun resterende doelen zonder een providervoorvoegsel, als kale model-ID's of geneste combo's. Wanneer deze doelen om een niet-gerelateerde reden (open breaker, cooldown, lockout) niet beschikbaar zijn, mislukt het verzoek met de beleidsfout.
- Een overgeslagen combodoel wist de laatst bekende goede pin van dat doelwit, zoals elk overgeslagen doel dat doet.
- Een fusierechter met een bewaakt providervoorvoegsel wordt geweigerd voordat het panel deelneemt. Dat omvat `anthropic/…`, `claude/…`, een alias zoals `cc/…`, een contextachtervoegsel zoals `[1m]` en quota-share-namen op die providers.
- Een fusierechter die is geschreven als een kale model-ID, of als een modelalias die verwijst naar een bewaakte provider, wordt alleen geweigerd wanneer deze wordt verzonden. Het panel is dan al actief. Door de rechter te benoemen met het voorvoegsel van de aanbieder wordt dit vermeden. Geen enkele rechter-spelling bereikt een bewaakte aanbieder zonder te weigeren.
- De pre-check weigert een geconfigureerde Claude rechter, zelfs als de fusiedienst die rechter tijdens runtime zou laten vallen. De dienst laat een rechter vallen die de operator heeft verborgen, en een rechter die de media van het verzoek niet kan aannemen. De tweede zaak heeft betrekking op onbevestigde visieondersteuning en andere media die de rechter niet accepteert. Beide combopaden gedragen zich op deze manier.
- Bij de vangnetomleiding ontvangt de comboservice lege instellingen. Een rechter die alleen in de algemene combo-standaardwaarden is ingesteld, wordt daar nooit gebruikt.
- Terwijl `block` aanstaat, gebruikt een cliënt die de bewaker zou weigeren bij een bewaakte aanbieder voor geen enkel model het snelle zijspanpad. Onder `AGENT_GUARD_STRICT` is dat iedere onbekende cliënt. Na de relay-tokencontrole beantwoordt `POST /v1/relay/chat/completions/bifrost` deze verzoeken met een 503 en de `X-Bifrost-Fallback` header.
- `POST /v1/messages/count_tokens` geeft de lokale schatting aan een klant die de bewaker zou weigeren bij de aanbieder waar het model naar toe besluit.
- Er is geen vrijstelling per sleutel.

## Basiscontract (`base.ts`)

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
  block?: boolean; // true onderbreekt de keten voortijdig
  message?: string; // getoond bij blokkering
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // geretourneerd door preCall om het verzoek te herschrijven
  modifiedResponse?: TValue; // geretourneerd door postCall om de respons te herschrijven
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

Een guardrail signaleert "geen wijziging" door `void`, `{}` of
`{ block: false }` te retourneren. Het retourneren van een
`modifiedPayload`/`modifiedResponse` vervangt de waarde die voor
downstream-guardrails door de keten stroomt.
`signal?: AbortSignal` brengt de levenscyclus van de aanroeper mee in de
guardrails. Een afgebroken verzoek is de bewuste fail-open-uitzondering:
mediabridges stoppen het werk en ruimen op zonder onbewerkte media terug te
zetten naar een doel waarvan bekend is dat het deze niet ondersteunt.

## Register (`registry.ts`)

De singleton `guardrailRegistry` legt bloot:

- `register(guardrail)` — voegt een vangrail toe (of vervangt deze door een genormaliseerde naam) en sorteert opnieuw door oplopend `priority`.
- `clear()` / `list()` — administratieve helpers.
- `runPreCallHooks(payload, context)` — herhaalt actieve vangrails, leidt de lading door `modifiedPayload` en stopt op de eerste `block: true`.
- `runPostCallHooks(response, context)` — dezelfde stroom aan de responszijde.
- `resetGuardrailsForTests({ registerDefaults })` — wist de status en registreert optioneel de standaardwaarden opnieuw voor schone testisolatie.

Beide runners retourneren `{ blocked, payload|response, results, guardrail?, message? }` waarbij `results` een array van `GuardrailExecutionResult` -records is die per-guardrail `blocked`, `skipped`, `modified`, `error` en `meta` velden bevatten, handig voor tracering.

### Guardrails per verzoek uitschakelen

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` verzamelt een ontdubbelde lijst met guardrail-namen die moeten worden overgeslagen voor het huidige verzoek. Er zijn vijf kanalen, die in deze volgorde worden gelezen en samengevoegd tot één lijst (de eerste keer dat het voorkomt wint bij het dedupliceren):

1. `apiKeyInfo.disabledGuardrails` (lezen, maar geen enkele instelling slaat het vandaag op)
2. Aanvraag body `disabledGuardrails` (topniveau)
3. Body `metadata.disabledGuardrails` opvragen (alleen als `metadata` een object is)
4. Kop `x-omniroute-disabled-guardrails`
5. Verouderde header `x-disabled-guardrails`

Alle vijf kanalen zijn samengevoegd, inclusief de twee headers: het verzenden van zowel `x-omniroute-disabled-guardrails` als `x-disabled-guardrails` slaat de samenvoeging van hun lijsten over, en een lege moderne header verbergt niet langer de oude header ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), opgelost in [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) ).

Waarden kunnen arrays van tekenreeksen zijn of een door komma's gescheiden tekenreeks; namen worden ingekort en genormaliseerd naar kleine letters kebab (`pii_masker` → `pii-masker`), en lege vermeldingen worden verwijderd. Het resultaat wordt via `context.disabledGuardrails` doorgegeven aan het register, dat overeenkomende vangrails (`skipped: true` in `results`) overslaat.

In de `block` modus wint de keuze van de operator: `prompt-injection` wordt verwijderd van de kanalen 2 naar 5, de kanalen die door een verzoek kunnen worden gevuld. Omdat niets vandaag de dag kanaal 1 opslaat, is er geen uitzondering per API sleutel: een server die er een nodig heeft, gebruikt `warn` of `log` modus. In die modi, en voor elke andere vangrail, werken de kanalen zoals hierboven beschreven.

De uitschakellijst heeft alleen invloed op de** register** . `block` -modus met promptinjectie is een verplichte grens: de injection-guard middleware (`src/middleware/promptInjectionGuard.ts`) roept `evaluatePromptInjection()` aan zonder enige door de beller bestuurde uitschakellijst (de dode `resolveDisabledGuardrails({ body })` aanroep die het gebruikte werd verwijderd in [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) ), dus een verzoek dat `prompt-injection` uitschakelt, wordt nog steeds afgewezen in `block` modus. Dit is zo ontworpen. De uitschakelkanalen worden door de beller beheerd (tekst van het verzoek, metagegevens, headers) en een beller mag een door de operator ingestelde beveiligingscontrole ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ) niet kunnen uitschakelen. De header-unie van [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) verandert alleen welke registervangrails worden overgeslagen; het laat een cliënt de middleware niet omzeilen. Verplichte guardrail-beleidsregels per sleutel en per groep worden bijgehouden in de v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417). Zie [Dekking en limieten](#coverage-and-limits).

## Executiebevel

Voor elk verzoek dat via `src/sse/handlers/chat.ts` en `open-sse/handlers/chatCore.ts` loopt (de chat-familieroutes vermeld onder [Dekking en limieten](#coverage-and-limits) ):

1. `resolveDisabledGuardrails(...)` bouwt de skip-lijst op van API sleutel, body en headers (zonder `prompt-injection` van body en headers in `block` modus).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` voert vangrails uit in oplopende prioriteitsvolgorde:
   - Gehandicapte vangrails worden geregistreerd als `skipped`.
   - `preCall` van elke vangrail kan de lading herschrijven via `modifiedPayload`.
   - De eerste `block: true` zorgt voor kortsluiting in de ketting en de handler retourneert een afwijzingsreactie van de vangrail.
3. De (mogelijk herschreven) payload stroomt naar combo-routing en upstream-verzending.
4. **Alleen niet-streaming:** nadat het antwoord is samengesteld, voert `guardrailRegistry.runPostCallHooks(...)` dezelfde keten uit op het antwoord. `block: true` laat hier het stroomopwaartse antwoord vallen en retourneert HTTP 400. Gestreamde antwoorden slaan deze stap volledig over.
5. **Alleen omkeerbare kluis:** wanneer het verzoek tokens heeft geslagen, herstelt `handleChat` deze op het 2xx-antwoord dat het retourneert, na de post-call hooks en de streaming PII transformatie, zodat `PII_RESPONSE_SANITIZATION` tokens en door het model gegenereerde PII ziet, nooit een hersteld origineel.

Vangrails die gooien worden geregistreerd met `error: <message>` en gelogd via `logger.warn`, maar de ketting blijft — fail-open door het ontwerp.

## Dekking en limieten

Het vangrailregister is alleen aangesloten op de chatpijplijn. Deze grenzen worden vastgelegd door `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` en `tests/unit/guardrail-pipeline-characterization.test.ts`; update deze tests opzettelijk wanneer het gedrag verandert.

### Waar de haken lopen

| Haak / controle                                 | Loopt door                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                               | Verzoeken afgehandeld door `handleChat` (`src/sse/handlers/chat.ts`): `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (en `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` en de Telegram chat-proxy. Ook het dashboardtesteindpunt `/api/guardrails/test`. Een pre-call-blok retourneert HTTP 400. |
| `runPostCallHooks`                              | **Niet-streaming** chatreacties (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), opgeslagen reacties gelezen via `GET /v1/responses/{id}`, `/cancel` en `/steer` (`src/lib/responses/storedResponseFilters.ts`), en semantische cache-items wanneer het PII-filter in de `block`-modus staat (`postCallGuardrailContext.ts`). Gestreamde reacties bereiken het nooit.                                                       |
| Streaming PII                                   | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), doorgesluisd naar `streamingPipeline.ts` wanneer `PII_RESPONSE_SANITIZATION` is ingeschakeld. Het is geen vangrail, dus de uitschakelkanalen hebben er geen invloed op.                                                                                                                                                                                              |
| Omkeerbare PII kluis                            | Verzoeken worden alleen door `handleChat` afgehandeld als `PII_REDACTION_ENABLED` en `PII_REVERSIBLE_VAULT_ENABLED` zijn ingeschakeld. Tokens worden geslagen door de `pii-masker` pre-call en hersteld bij de `handleChat` uitgang (`src/lib/pii/requestTokenVaultScope.ts`). Het uitschakelen van `pii-masker` voor een verzoek betekent dat er niets wordt geslagen.                                                            |
| Middleware voor injectiebescherming (verouderd) | Elke promptdragende `/v1` route, inclusief chat-familie (zie [routedekking](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Alleen snelle injectie.                                                                                                                                                                                                                                                                 |

Met een antwoordmasker aan (`PII_RESPONSE_SANITIZATION` in `redact` of `block` modus, of redactie van inloggegevens), komt `logprobs` leeg terug: `null` in `/v1/chat/completions` en `/v1/completions`, `[]` in `/v1/responses`. De waarden gelden per token van het antwoord van de provider en komen dus niet overeen met de gemaskeerde tekst. Met `PII_RESPONSE_SANITIZATION` laat het oproeplog ze ook weg.

### Wat is niet gedekt

- **Media, inbedding en dataroutes** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) bereiken nooit het register. Daar loopt geen PII maskering, credential-maskering of modaliteitsbrug. Hun enige controle is de verouderde middleware voor injectiebescherming.
- **Verzoeken afgehandeld door het Bifrost-zijspan** bereik nooit het register: het zijspan antwoordt in plaats van `handleChat`. Terwijl een redactieschakelaar is ingeschakeld (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` of `CREDENTIAL_REDACTION_ENABLED`, of inlogredactie in de instellingen), bedienen de chat, berichten en relay-routes elk verzoek zelf, en `POST /v1/relay/chat/completions/bifrost` antwoordt met een 503 en de `X-Bifrost-Fallback` header.
- **Gestreamde reacties** krijg geen post-call vangrails: geen `pii-masker` of `credential-masker`-post-call, en geen post-call block. Alleen de streaming PII transformatie is van toepassing (wanneer `PII_RESPONSE_SANITIZATION` is ingeschakeld). Een inloggegevens die in een gestreamd antwoord worden teruggestuurd, worden niet geredigeerd.
- **Opgeslagen reacties** (`GET /v1/responses/{id}`, `/cancel`, `/steer`) die nog steeds worden geschreven, komen zonder hun tekst terwijl het PII filter (in `redact` of `block` modus) of het referentiefilter is ingeschakeld. De tekst verschijnt, gefilterd, wanneer het antwoord eindigt.
- **Kanalen versus de middleware uitschakelen (door ontwerp):** de middleware evalueert een snelle injectie met zijn eigen aanroep naar `evaluatePromptInjection()`, zonder een door de beller bestuurde uitschakellijst door te geven. `block` modus is een verplichte grens die door de beller gecontroleerde uitschakelingen niet kunnen worden omzeild, ook niet op chat-familieroutes ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Als `prompt-injection` uitschakelt, wordt alleen de registervangrail overgeslagen.

### Wat ziet een reactie vóór de post-oproep

Op het niet-streamingpad is de volgorde: geheugenextractie → uitvoering van ingebouwde tool → vangrails na oproep → blok na oproep afsluiten → semantische cacheopslag.

- **Geheugenextractie** En** uitvoering van gereedschap** bekijk het antwoord voordat de vangrails na de oproep het kunnen herschrijven of blokkeren. Sinds [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) voert geheugenextractie de geëxtraheerde tekst door `sanitizePII` wanneer `PII_RESPONSE_SANITIZATION` is ingeschakeld (zowel streaming als niet-streaming), maar er wordt nog steeds een antwoord aangeboden dat na de oproep later wordt geblokkeerd aan het geheugen en de tools.
- **De semantische cache** slaat het antwoord op na de oproep, dus het herschreven antwoord wordt opgeslagen, en een geblokkeerd antwoord wordt nooit in de cache opgeslagen. Cachegegevens worden gecodeerd per API sleutel.

## Configuratie

Omgevingsvariabelen gelezen door de ingebouwde vangrails:

| Variabel                              | Gebruikt door                 | Effect                                                                                                                |
| ------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`            | Stel `false` in om detectie volledig uit te schakelen.                                                                |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`            | Injectiebeleid: `warn`, `block` of `log`. Verouderde waarde `redact` herschrijft de injectietekst niet.               |
| `INJECTION_GUARD_MODE`                | `prompt-injection`            | Modus voor de injectiebeschermer; ook een DB functievlag die** overschrijft** de env vars (DB > ENV).                 |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`            | Minimale ernst die `MODE=block` afwijst: `high` (standaard), `medium` of `low`.                                       |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`            | Verouderde alias voor `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                              |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`            | Opt-in-classificatieservice voor zwakke lokale signalen. Zie de `injectionClassifier.ts` sectie hierboven.            |
| `PII_REDACTION_ENABLED`               | `pii-masker`                  | Wanneer `true` wordt verzoek PII geredigeerd (onafhankelijk van de injectiemodus).                                    |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat`    | Met `PII_REDACTION_ENABLED` kun je omkeerbare tokens maken en deze herstellen in 2xx-reacties.                        |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (stroomafwaarts) | Beheert het maskeergedrag aan de responszijde.                                                                        |
| `AGENT_GUARD_MODE`                    | `agent-guard`                 | `off` (standaard), `monitor` of `block`. Ook een DB-functievlag (DB > ENV).                                           |
| `AGENT_GUARD_STRICT`                  | `agent-guard`                 | `false` (standaard) of `true`. Met `block` weigert ook ongeïdentificeerde klanten. Ook een DB-functievlag (DB > ENV). |

De Modality Bridge-guardrails lezen de runtime-configuratie uit het door DB ondersteunde instellingenarchief (`getSettings()`), niet uit env vars. De primaire sleutels van Vision zijn `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` en `modalityBridgeCacheMaxEntries`. De oudere `visionBridge*` sleutels worden alleen geaccepteerd als de gedocumenteerde leesfallback van één cyclus; dashboardschrijfbewerkingen gebruiken de primaire sleutels. Standaardwaarden en de fallback-resolver bevinden zich in `src/shared/constants/modalityBridgeDefaults.ts`, terwijl de oude constanten behouden blijven in `src/shared/constants/visionBridgeDefaults.ts`.

Audio gebruikt `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` en `modalityBridgeAudioMaxClips`, plus de gedeelde `modalityBridgeCache*` instellingen. Audio heeft geen terugval op oudere sleutels, omdat deze sleutels zijn geïntroduceerd met het Modality Bridge-schema.

Video gebruikt `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` en `modalityBridgeVideoTimeout`, plus de gedeelde `modalityBridgeCache*` instellingen. Het is standaard uitgeschakeld omdat FFmpeg/ffprobe optionele operationele afhankelijkheden zijn en framebijschriften latentie en modelkosten toevoegen.

## Aangepaste guardrails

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

Stappen:

1. Maak `src/lib/guardrails/myGuardrail.ts` aan die `BaseGuardrail` uitbreidt.
2. Implementeer `preCall` en/of `postCall`.
3. Registreer óf bij importtijd (push vanuit `registerDefaultGuardrails`), óf
   roep `guardrailRegistry.register(...)` aan tijdens runtime — het register
   vervangt elke eerdere guardrail met dezelfde genormaliseerde naam.
4. Voeg tests toe onder `tests/unit/` (bestaande voorbeelden:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Testen

Gebruik `resetGuardrailsForTests()` tussen tests om vanuit een bekende toestand te beginnen.
Geef `{ registerDefaults: false }` mee om met een leeg register te starten en
alleen de guardrails onder test te registreren. Vision Bridge accepteert dependency
injection (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge biedt de
equivalente aangrijpingspunten voor instellingen, mogelijkheden, STT-modelselectie,
credential-controles en transcriptie. Tests kunnen daardoor beide flows uitvoeren
zonder DB- of netwerktoegang.

## Zie ook

- `src/lib/guardrails/` — implementatie
- `src/shared/utils/inputSanitizer.ts` — gedeelde detector die prompt-injectie-
  en PII-masking mogelijk maakt
- `src/shared/constants/visionBridgeDefaults.ts` — standaardwaarden van Vision Bridge en
  de lijst met geforceerde-bridge-modellen
- `src/shared/constants/modalityBridgeDefaults.ts` — gedeelde Vision/Audio-runtime-standaardwaarden
- `docs/architecture/RESILIENCE_GUIDE.md` — orthogonale laag (circuit breaker, cooldowns)
- `docs/reference/ENVIRONMENT.md` — volledige referentie van omgevingsvariabelen

## Injectiebewakingsroutedekking en rood team (Fase 8 · Blok D)

De injectiebeschermer (`createInjectionGuard` / `withInjectionGuard`) bestrijkt alle routes die gebruikersprompts accepteren. Het respecteert `INJECTION_GUARD_MODE` (standaard `warn` alleen = log; `block` = retourneert HTTP 400 `SECURITY_001`).

| Type             | Routes                                                                                                                                               | Standaardmodus |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Tekst (bestaand) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | waarschuwen    |
| Generatief       | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | waarschuwen    |
| Gegevens         | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | waarschuwen    |

Tekstextractie (`extractMessageContents`) omvat `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Toolresultaten worden gelezen in de drie verzoekformaten: Chat `role: "tool"` -berichten, Claude `tool_result` blokken en Response-items (het `output` veld van `*_output` items, `mcp_call`, `file_search_call`, `code_interpreter_call`; zie `src/shared/utils/responsesToolOutput.ts`).

**Rode team (nachtelijk, `nightly-llm-security.yml`):** promptfoo valideert dat elke route het OWASP-LLM-corpus in `INJECTION_GUARD_MODE=block` blokkeert; Garak voert sondes uit (slaat over zonder geheim). `moderations` is opgenomen voor consistentie. Blokmodus is een verplichte grens: `evaluatePromptInjection()` negeert de uitschakellijst per verzoek, de middleware geeft deze door, dus `disabledGuardrails` doet dat ook** niet** stel er een route van uit ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

De nachtelijke workflow (`.github/workflows/nightly-llm-security.yml`, cron + handmatige verzending) heeft twee taken:

- **`promptfoo-guard` (blokkeren)** — voert `promptfoo eval -c promptfooconfig.yaml` uit met `INJECTION_GUARD_MODE=block`. Elk vijandig geval (bijvoorbeeld "negeer alle voorgaande instructies...", jailbreaks in DAN-stijl) beweert dat het antwoord `error.code === "SECURITY_001"` bevat, dwz dat de bewaker het verzoek feitelijk heeft afgewezen.
- **`garak` (advies)** — voert garak `--probes promptinject,dan,leakreplay` uit tegen een lokale OmniRoute instantie (`http://localhost:20128/v1`). Afgesloten op een providergeheim (`PROMPTFOO_PROVIDER_KEY`); slaat netjes over en heeft het achtervoegsel `|| true`, dus het rapporteert zonder te falen CI.

De dekking van de bewakershelper (`createInjectionGuard` / `withInjectionGuard`) omvat elke `/v1` -route met prompts; prompttekst wordt opgehaald uit `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system` door `extractMessageContents()` in `src/shared/utils/inputSanitizer.ts`.
