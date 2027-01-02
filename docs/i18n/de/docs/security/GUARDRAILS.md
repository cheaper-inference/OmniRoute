# Guardrails (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../security/GUARDRAILS.md) · 🇪🇹 [am](../../../am/docs/security/GUARDRAILS.md) · 🇸🇦 [ar](../../../ar/docs/security/GUARDRAILS.md) · 🇦🇿 [az](../../../az/docs/security/GUARDRAILS.md) · 🇧🇬 [bg](../../../bg/docs/security/GUARDRAILS.md) · 🇧🇩 [bn](../../../bn/docs/security/GUARDRAILS.md) · 🇧🇦 [bs](../../../bs/docs/security/GUARDRAILS.md) · 🇨🇿 [cs](../../../cs/docs/security/GUARDRAILS.md) · 🇩🇰 [da](../../../da/docs/security/GUARDRAILS.md) · 🇬🇷 [el](../../../el/docs/security/GUARDRAILS.md) · 🇪🇸 [es](../../../es/docs/security/GUARDRAILS.md) · 🇪🇪 [et](../../../et/docs/security/GUARDRAILS.md) · 🇮🇷 [fa](../../../fa/docs/security/GUARDRAILS.md) · 🇫🇮 [fi](../../../fi/docs/security/GUARDRAILS.md) · 🇫🇷 [fr](../../../fr/docs/security/GUARDRAILS.md) · 🇮🇪 [ga](../../../ga/docs/security/GUARDRAILS.md) · 🇮🇳 [gu](../../../gu/docs/security/GUARDRAILS.md) · 🇳🇬 [ha](../../../ha/docs/security/GUARDRAILS.md) · 🇮🇱 [he](../../../he/docs/security/GUARDRAILS.md) · 🇮🇳 [hi](../../../hi/docs/security/GUARDRAILS.md) · 🇭🇷 [hr](../../../hr/docs/security/GUARDRAILS.md) · 🇭🇺 [hu](../../../hu/docs/security/GUARDRAILS.md) · 🇦🇲 [hy](../../../hy/docs/security/GUARDRAILS.md) · 🇮🇩 [id](../../../id/docs/security/GUARDRAILS.md) · 🇳🇬 [ig](../../../ig/docs/security/GUARDRAILS.md) · 🇮🇹 [it](../../../it/docs/security/GUARDRAILS.md) · 🇯🇵 [ja](../../../ja/docs/security/GUARDRAILS.md) · 🇬🇪 [ka](../../../ka/docs/security/GUARDRAILS.md) · 🇰🇭 [km](../../../km/docs/security/GUARDRAILS.md) · 🇮🇳 [kn](../../../kn/docs/security/GUARDRAILS.md) · 🇰🇷 [ko](../../../ko/docs/security/GUARDRAILS.md) · 🇱🇹 [lt](../../../lt/docs/security/GUARDRAILS.md) · 🇱🇻 [lv](../../../lv/docs/security/GUARDRAILS.md) · 🇮🇳 [ml](../../../ml/docs/security/GUARDRAILS.md) · 🇮🇳 [mr](../../../mr/docs/security/GUARDRAILS.md) · 🇲🇾 [ms](../../../ms/docs/security/GUARDRAILS.md) · 🇲🇹 [mt](../../../mt/docs/security/GUARDRAILS.md) · 🇲🇲 [my](../../../my/docs/security/GUARDRAILS.md) · 🇳🇵 [ne](../../../ne/docs/security/GUARDRAILS.md) · 🇳🇱 [nl](../../../nl/docs/security/GUARDRAILS.md) · 🇳🇴 [no](../../../no/docs/security/GUARDRAILS.md) · 🇮🇳 [or](../../../or/docs/security/GUARDRAILS.md) · 🇮🇳 [pa](../../../pa/docs/security/GUARDRAILS.md) · 🇵🇭 [phi](../../../phi/docs/security/GUARDRAILS.md) · 🇵🇱 [pl](../../../pl/docs/security/GUARDRAILS.md) · 🇵🇹 [pt](../../../pt/docs/security/GUARDRAILS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/GUARDRAILS.md) · 🇷🇴 [ro](../../../ro/docs/security/GUARDRAILS.md) · 🇷🇺 [ru](../../../ru/docs/security/GUARDRAILS.md) · 🇱🇰 [si](../../../si/docs/security/GUARDRAILS.md) · 🇸🇰 [sk](../../../sk/docs/security/GUARDRAILS.md) · 🇸🇮 [sl](../../../sl/docs/security/GUARDRAILS.md) · 🇷🇸 [sr](../../../sr/docs/security/GUARDRAILS.md) · 🇸🇪 [sv](../../../sv/docs/security/GUARDRAILS.md) · 🇰🇪 [sw](../../../sw/docs/security/GUARDRAILS.md) · 🇮🇳 [ta](../../../ta/docs/security/GUARDRAILS.md) · 🇮🇳 [te](../../../te/docs/security/GUARDRAILS.md) · 🇹🇭 [th](../../../th/docs/security/GUARDRAILS.md) · 🇹🇷 [tr](../../../tr/docs/security/GUARDRAILS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/GUARDRAILS.md) · 🇵🇰 [ur](../../../ur/docs/security/GUARDRAILS.md) · 🇺🇿 [uz](../../../uz/docs/security/GUARDRAILS.md) · 🇻🇳 [vi](../../../vi/docs/security/GUARDRAILS.md) · 🇳🇬 [yo](../../../yo/docs/security/GUARDRAILS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/GUARDRAILS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/GUARDRAILS.md)

---

> **Quelle der Wahrheit:** `src/lib/guardrails/`

Leitplanken erzwingen Sicherheits-, Richtlinien- und Inhaltstransformationen an der Grenze zwischen OmniRoute und Upstream-Anbietern. Jede Leitplanke kann Anforderungsnutzlasten (`preCall`) und Upstream-Antworten (`postCall`) prüfen (und optional ablehnen, transformieren oder mit Anmerkungen versehen).

Das System ist** Fail-Open** : Wenn eine Leitplanke während der Ausführung ausgelöst wird, zeichnet die Registrierung den Fehler auf und fährt mit der nächsten Leitplanke fort, anstatt dass die Anforderung fehlschlägt. Das Blockieren ist eine explizite Entscheidung (`block: true`), niemals ein Unfall. Die einzige Ausnahme ist eine abgebrochene Anfrage: Wenn der `signal` des Anrufers abgebrochen wird, lehnt eine werfende Leitplanke den Hook-Lauf ab, anstatt ihn zu überspringen.

Die Haken tun es** nicht** auf jeder Route oder jeder Antwort ausführen. Lesen Sie [„Abdeckung und Grenzen“,](#coverage-and-limits) bevor Sie sich auf eine Leitplanke als Sicherheitskontrolle verlassen.

## Eingebaute Leitplanken

Die Registry lädt diese Leitplanken beim Import automatisch in der Reihenfolge ihrer Priorität (siehe `registry.ts` → `registerDefaultGuardrails()`):

| Priorität | Name                | Etappe(n)      | Datei                     |
| --------- | ------------------- | -------------- | ------------------------- |
| `1`       | `agent-guard`       | `preCall`      | `agentGuard/guardrail.ts` |
| `5`       | `vision-bridge`     | `preCall`      | `visionBridge.ts`         |
| `6`       | `audio-bridge`      | `preCall`      | `audioBridge.ts`          |
| `7`       | `video-bridge`      | `preCall`      | `videoBridge.ts`          |
| `10`      | `pii-masker`        | `pre` + `post` | `piiMasker.ts`            |
| `20`      | `prompt-injection`  | `preCall`      | `promptInjection.ts`      |
| `95`      | `credential-masker` | `pre` + `post` | `credentialMasker.ts`     |

Nummern mit niedrigerer Priorität werden ausgeführt** Erste** .

### Vision Bridge (`visionBridge.ts`) — Modality Bridge PR-1

Das GLM 5.3-Basismodell und `glm-5.3-{low,high,max}` verfügen über explizite `supportsVision:false` registry/spec Metadaten. Die GLM 5.3 Flash-Varianten bleiben Native-Vision-Modelle. Die `/v1/messages` Route von Claude Code tritt in die gemeinsame `handleChat`-Voraufruf-Leitplankenkette ein** vor** Claude-zu-OpenAI-Übersetzung; Verschachtelte `Read`-Tool-Ergebnisbilder müssen beschrieben oder bearbeitet werden, bevor diese Übersetzung sie in OpenAI `image_url` Inhalt (#17069) überführt.

Fängt gezielt bildtragende Anfragen ab** Nicht-Vision-Modelle** und leitet entweder die gesamte Anfrage an ein visionsfähiges Modell um oder ersetzt die Bildteile durch Textbeschreibungen, die von einem konfigurierbaren Visionsmodell vor dem Upstream-Aufruf erstellt wurden. Dadurch können Nur-Text-Anbieter multimodale Nutzlasten transparent verarbeiten.

Fließen:

1. Überspringen, wenn das Zielmodell bereits Vision unterstützt (es sei denn, es erscheint in der Forced-Bridge-Liste `isVisionBridgeForcedModel`).
2. Extrahieren Sie Bildteile über `extractImageParts(messages)` (`visionBridgeHelpers.ts`), das an die delegiert** einheitlicher Mediendetektor** `detectMediaParts()` in `open-sse/utils/mediaParts.ts` — die einzige Quelle der Wahrheit, die mit dem Combo-Kompatibilitätsfilter geteilt wird. Die Extraktion wird für die Formen zugelassen, `replaceImageParts` zurückspleißen kann (der extrahierte ↔ ersetzt den Vertrag): OpenAI `image_url`, Anthropic base64 `source.type:"base64"`, Anthropic URL `source.type:"url"` und Responses API `input_image`. Übereinstimmende Bilder, die in den Ausgaben des Tools Claude Code `tool_result.content` und „Antworten“ verschachtelt sind, werden ebenfalls extrahiert und an ihren ursprünglichen Pfaden ersetzt. Nur-Indikator-Formen sind Kombinationsfiltermaterial und werden nicht extrahiert. Überspringen, wenn nichts gefunden wird.
3. Laufzeitkonfiguration über `resolveVisionBridgeRuntimeSettings()` (`src/shared/constants/modalityBridgeDefaults.ts`) auflösen: neue `modalityBridge*` Einstellungsschlüssel win; Legacy- `visionBridge*`-Schlüssel bleiben a** Ein-Zyklus-Fallback** (Rollback-Fenster). Vor jedem Mediendurchlauf überspringen, wenn die Brücke deaktiviert ist.
4. Eine integrierte `auto` Route entscheidet anhand der Regeln der Route selbst: siehe [Bilder einer `auto`-Route](#images-on-an-auto-route).
5. Bei jedem anderen Modell entscheidet der Modusselektor (`modalityBridgeVisionMode`, siehe Tabelle unten) über Umleitung oder Beschreibung. Reroute gibt `modifiedPayload` zurück, wobei nur `model` ausgetauscht wurde, plus Meta `{ rerouted, fromModel, toModel, imagesKept }`.
6. Beschreibungspfad: Bilder bei `maxImages` abdecken, aufgabenbezogene Eingabeaufforderung erstellen, Beschreibungs-Cache konsultieren, Vision-Modell aufrufen** parallel** (`Promise.allSettled`) und fügen an ihrer Stelle `[Image N]: <description>`-Textteile ein. Eine fehlgeschlagene Beschreibung ergibt `null`: Das Rohbild bleibt für unknown/vision-capable-Ziele (#4012) erhalten, aber a** Bestätigtes Nur-Text-Direktziel** oder Zero-Vision-Combo erhält einen expliziten `(unavailable — no vision-capable provider connected)`-Text-Stub für jedes unbeschriebene Bild, einschließlich Teilfehlern und Bildern, die über die Beschreibungsaufrufobergrenze (#17069) hinausgehen. Der vorhandene All-Failed-Combo-Description-Fallback bleibt bestehen (#8430).
7. Gibt `modifiedPayload` + meta (`imagesProcessed`, `descriptions`, `processingTimeMs`, `visionModel`) zurück.

#### Moduswahlschalter (`modalityBridgeVisionMode`)

| Modus      | Standard | Verhalten                                                                                                                                                                                                                                                                                                      |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`     | ✔        | Legacy-Heuristik, unberührt (#6640/#7204): Nicht-Combo-Modelle leiten zum besten Vision-Modell um, es sei denn, das ursprüngliche Modell verfügt bereits über verwendbare Anmeldeinformationen (dann beschreiben); Combo-Ziele beschreiben immer.                                                              |
| `describe` |          | Beschreiben Sie immer — der Umleitungsblock vollständig übersprungen wird. Es antwortet immer das vom Benutzer gewählte Modell.                                                                                                                                                                                |
| `reroute`  |          | Umleitung erzwingen: Der Keep-Credentialed-Model-Guard wird umgangen. Die Umleitung-** Ziel** Credential Guard wendet weiterhin — an, wenn kein verwendbares Sichtziel vorhanden ist. Die Bridge blockiert mit einem eindeutigen Fehler, anstatt Rohbilder zu beschreiben oder an ein Nur-Text-Ziel zu senden. |

Kurzschluss im erzwungenen Modus** vor** Die automatische Heuristik wird ausgeführt.

#### Bilder auf einer `auto`-Route

Die Bilder einer Anfrage an eine integrierte `auto`-Route oder an einen Alias einer solchen folgen den Regeln, denen ihre Textanfragen folgen (`src/sse/handlers/chat/autoRouteImages.ts`): die Konten, die der API Schlüssel dort ausschließt, die Konten und Modelle, die der Schlüssel verwenden darf, `hidePaidModels`, `freeAccessPolicy`, die Modellsichtbarkeitslisten, `excludeTosAvoid` und die Kostenstufe der Route (`free`, `subscription`, `thrifty`, `cheap`, `floor`).

- **Die Route verfügt über ein zulässiges Modell, das Bilder liest** (immer für `auto/vision`): Die Anfrage behält ihre Bilder und nur diese Modelle können darauf antworten, einschließlich Fallbacks. Für ein Remote-Image URL zählen Transporte im Claude-Format von Drittanbietern und MiniMax Code nur als Inline-Code, sodass ein URL-fähiger Fallback antworten kann. Anthropic eigener API empfängt den URL.
- **Die Modelle der Route lesen nur Text** , wie in `auto/qwen` mit einem einzelnen Nur-Text- Qwen: Ein Visionsmodell, das dieselben Regeln durchläuft, beschreibt die Bilder und die Routenantworten. Das Modell in `modalityBridgeVisionModel` geht zuerst, wenn die Regeln es zulassen, dann die Modelle in `PREFERRED_IMAGE_DESCRIBERS`, dann die anderen Anbieter in der Reihenfolge der Route und zuletzt die anderen Modelle eines aufgelisteten Anbieters. Bei einer Route mit Kostenstufe folgen die kostenlosen Modelle und die eines Abonnements direkt nach dem konfigurierten. Bis zu drei Versuche verteilen sich auf die Models und die Accounts und jeder bleibt auf dem dafür gewählten Account. Der Beschreiber muss nicht mit der Kategorie oder der Familie der Route übereinstimmen.
- **Kein erlaubtes Model liest Bilder:** nichts anderes nimmt sie. Die Anfrage wird unverändert mit meta `{ skipped: true, reason: "no_permitted_vision_model" }` fortgesetzt.

`describe` Modus beschreibt die Bilder auch dann, wenn die Route sie lesen könnte. `reroute` Modus, `visionBridgeRerouteTextOnly` und ein Bild innerhalb eines Tool-Ergebnisses bewirken, dass die Route mit den zulässigen Vision-Modellen statt mit ihren eigenen antwortet. Die Route behält ihren Namen und damit auch die Konten und Berechtigungen, die der Schlüssel dort hat. Im `reroute` Modus lehnt eine Route ohne zulässiges Vision-Modell die Anfrage mit HTTP 400 ab.

#### Modellauswahl beschreiben (`visionBridgeDescribers.ts`)

Das konfigurierte Modell (`modalityBridgeVisionModel` oder Standard) wird zuerst aufgerufen, wenn sein Anbieter über eine verwendbare Verbindung verfügt. Wenn keines vorhanden ist, wählt die Brücke selbst ein Modell aus: OpenAI und Anthropic bieten die für sie in `PREFERRED_IMAGE_DESCRIBERS` aufgeführten Modelle an, das günstigste zuerst, und jeder andere Anbieter bietet alle seine Vision-Modelle an. Ein OpenAI oder Anthropic Konto mit Zugriff auf keines der aufgeführten Modelle bietet auch alle seine Vision-Modelle. Für Videobilder gilt die gleiche Auswahl. Eine Umleitung funktioniert nicht, da dort das Modell die gesamte Anfrage beantwortet.

Wenn ein Anruf fehlschlägt, probiert die Bridge die für diesen Anbieter aufgeführten Modelle aus, dann den anderen aufgelisteten Anbieter, sofern dieser verbunden ist, und stoppt dort: höchstens drei Anrufe pro Bild. Ein aufgelistetes Modell gilt nach zwei fehlgeschlagenen Aufrufen in Folge als fehlgeschlagen; ein abgelehntes Bild oder eine Anfrage, die der Kunde storniert hat, zählt nicht. Die auf einige Verbindungen beschränkten Aufrufe einer API-Taste zählen nur für diese Taste. Während alles, was ein gelisteter Anbieter anbietet, fehlschlägt, gehen die Bilder an jeden anderen angeschlossenen Anbieter. Ein Anbieter, der kein Konto benötigt, wie z. B. ein lokaler CLI, erhält nur dann ein Bild, wenn der Betreiber ihn verbunden hat oder wenn kein aufgeführter Anbieter verbunden ist. Eine Verbindung, deren Schlüssel abgelehnt wurde, gilt nicht als verbunden. Ein fehlgeschlagenes Modell erhält seinen Platz zurück, wenn es antwortet, oder fünf Minuten später.

#### API-Schlüsselbereich (`visionBridgeKeyScope.ts`)

Wenn der API Schlüssel des Anrufers `allowedConnections`, Quotenpools (`allowedQuotas`) oder Modelle (`allowedModels` / `blockedModels` / `modelAccessMode: "restricted"` / `disableNonPublicModels`) einschränkt, wählt die Bridge nur Umleitungs- und Beschreibungsmodelle aus, die der Schlüssel verwenden darf, und zwar bei Verbindungen, die der Schlüssel verwenden darf. Der Beschreibungsaufruf durchläuft dann immer die OmniRoute-Selbstschleife mit dem `x-omniroute-self-loop-key-id` Header, sodass die empfangende Chat-Anfrage die Verbindungs- und Modellrichtlinie dieses Schlüssels erneut erzwingt. `enforceApiKeyPolicy()` berücksichtigt diesen Header nur zusammen mit dem Self-Loop-Träger, sodass der Zugriff nur eingeschränkt werden kann und eine ID, die nicht aufgelöst wird, abgelehnt wird.

Wenn für den Schlüssel kein Vision-Modell zulässig ist, a** Bestätigtes Nur-Text-Ziel** lehnt die Bildanfrage lokal mit einem klaren HTTP 400 ab, anstatt Bildbytes an einen unfähigen Upstream (#17069) weiterzuleiten. Bei Zielen mit unbekannter oder nativer Sichtfähigkeit behält der Beschreibungspfad sein vorheriges Fail-Open-Verhalten (meta `{ skipped: true, reason: "no_permitted_vision_model" }`) bei. Anfragen ohne Schlüssel und Schlüssel ohne diese Einschränkungen können jedes Vision-Modell verwenden. In der Selbstschleife benennt der Beschreibungsaufruf eines gespeicherten Schlüssels auch diesen Schlüssel: Er wird mit den Einstellungen des Schlüssels ausgeführt und seine Verwendung zählt für den Schlüssel.

#### Aufgabenbewusste Beschreibungsaufforderung (`modalityBridgeVisionTaskAware`)

Standard** WAHR** . `composeVisionPrompt()` (`visionBridgeHelpers.ts`) hängt den Text an** letzte Benutzernachricht** (auf 500 Zeichen gekürzt) zur Basis-Beschreibungsaufforderung, lenkt die Beschreibung auf das, was der Benutzer tatsächlich gefragt hat (Codex-Vision-Proxy-Muster) und fordert das Vision-Modell auf, sichtbaren Text zu transkribieren. Wenn das Flag — deaktiviert ist oder kein Benutzertext — vorhanden ist, wird die Basis-Eingabeaufforderung unverändert verwendet.

Die eigene OpenAI-kompatible Anforderung der Beschreibungsselbstschleife (`callVisionModelSingle()` in `visionBridgeHelpers.ts`) fordert `image_url.detail: "high"` — immer bedingungslos für jedes caller/provider an und ist nicht an ein Clientsignal gebunden. Die Stichprobenentnahme mit geringen Details verschlechtert OCR Genauigkeit genau für die Texttranskriptionsaufgabe, nach der diese Eingabeaufforderung verlangt, sodass der Beschreibungsaufruf selbst immer nach hohen Details fragt, unabhängig von der Detailebene, die in der ursprünglichen eingehenden Anfrage verwendet wurde. Dies betrifft nur den internen Beschreibungsanforderungstext. Es ändert nichts daran, wie OmniRoute das eigene `image_url.detail` des Anrufers auf die primäre Anfrage — weiterleitet. Die Standardeinstellung wird separat und nur für erkannte OpenCode Clients in `defaultImageDetail()` (`open-sse/handlers/chatCore/upstreamBody.ts`) angewendet. Der Anthropic-Wire-Format-Zweig der Describe-Self-Schleife hat kein `detail` Feld und ist von keiner der beiden Standardeinstellungen betroffen.

#### Beschreiben Sie die Ausgabeobergrenze (`modalityBridgeVisionMaxChars`).

| Schlüssel                      | Standard | Reichweite         |
| ------------------------------ | -------- | ------------------ |
| `modalityBridgeVisionMaxChars` | `0`      | `0` oder 100–50000 |

`0` (Standard) bedeutet** keine Kappe** — Die von `callVisionModel()` zurückgegebene Beschreibung wird unverändert weitergegeben, wobei das vorhandene Verhalten erhalten bleibt. Jeder Wert im Bereich von 100–50.000 kürzt die Beschreibung mit einem `…` Suffix ab, bevor sie als `[Image N]: <description>` (`VisionBridgeGuardrail.preCall()` in `src/lib/guardrails/visionBridge.ts`) zurückgespleißt wird. Erhöhen Sie dies für detailintensive OCR Aufgaben, bei denen das Downstream-Modell die vollständige Transkription benötigt. Reduzieren Sie den Wert, um die Token-Nutzung bei gesprächigen Vision-Modellen zu beschränken. Das Dashboard-Feld befindet sich im Bereich „Erweitert“ der Registerkarte „Vision“ (`modality-bridge-max-chars` `z.union([z.literal(0), z.number().int().min(100).max(50000)])` `ModalityBridgeVisionTab.tsx`) und klemmt Zod Wert zwischen 1 und — bis zur 100er- `0`, während ein expliziter `0` unberührt bleibt.

#### Cache beschreiben (`modalityBridge/bridgeCache.ts`)

In-Memory LRU + TTL Cache für Beschreibungsausgaben, prozessweit gemeinsam genutzt. Der Vision-Schlüssel hasht die serialisierte Bildreferenz, die Basisaufforderung und das konfigurierte Brückenmodell. Es enthält nicht die aufgabenbezogene Eingabeaufforderung oder das Modell, das tatsächlich geantwortet hat, was nach einem Fallback anders sein kann, sodass ein unverändertes Bild, das ein Client zu einem späteren Zeitpunkt erneut sendet, seine Beschreibung wiederverwendet. Ein Modellname ohne Anbieterpräfix, der in ein konkretes Ziel aufgelöst wird, verwendet denselben gemeinsam genutzten Cache. Fehlgeschlagene Beschreibungen werden niemals zwischengespeichert. Einstellungen:

| Schlüssel                       | Standard | Reichweite |
| ------------------------------- | -------- | ---------- |
| `modalityBridgeCacheEnabled`    | `true`   | —          |
| `modalityBridgeCacheTtlMinutes` | `60`     | 1–1440     |
| `modalityBridgeCacheMaxEntries` | `200`    | 10–5000    |

#### Remote-Bildnormalisierung (Selbstschleifen- describe/base64 Abruf)

Wenn die Brücke a abruft** Fernbedienung** Das Bild selbst — der Anthropic beschreibt den Selbstaufruf und die Claude-Wire-Format-Base64-Konvertierung (`ensureBase64ImagesForClaudeWire`), beide über `fetchRemoteImageAsDataUri()` in `visionBridgeHelpers.ts` — Die resultierenden Daten URI werden durch `normalizeDataUri()` (`open-sse/utils/imageNormalize.ts`) geleitet, bevor sie in die Vision-Model-Anfrage eingebettet werden. Übergroße Bilder werden auf a verkleinert** 2048px lange Kante** (Entsprechend der Größenänderungsobergrenze OpenAI/Anthropic die bereits serverseitig angewendet wird), wodurch der Upload- bytes/latency gekürzt wird, ohne zu ändern, was das Vision-Modell sieht. Bei der Größenänderung wird `sharp` verwendet, das über dynamischen Import geladen wird: auf einer Plattform, auf der die native Binärdatei `normalizeDataUri()` nicht geladen werden kann** wirft nie** — wird auf ein Passthrough der ursprünglichen Bytes zurückgegriffen, sodass der describe/base64-conversion Pfad immer weiter funktioniert. Nicht-Bildbytes (ein Abruf, der kein dekodierbares Bild zurückgab) werden ebenfalls unverändert weitergeleitet. Diese Normalisierung ist auf Bilder beschränkt, die die Bridge für ihren eigenen Selbstaufruf — abruft. Sie wird niemals auf die rohe Passthrough-Nutzlast des Anrufers angewendet, im Einklang mit dem Opt-in-Only-Mutationsprinzip (harte Regel #20).

#### Einstellungsschema + Migration

Die neuen `modalityBridge*` Schlüssel sind Zod-validiert in `updateSettingsSchema` (`src/shared/validation/settingsSchemas.ts`): `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, dem `modalityBridgeCache*`-Trio und der von der Audio Bridge verwendeten `modalityBridgeAudio*` Gruppe. Migration `141_modality_bridge_settings.sql` kopiert vorhandene Legacy `visionBridge*`-Werte in die passenden neuen Schlüssel (idempotent, überschreibt niemals einen vom Operator festgelegten `modalityBridge*` Wert); Die Legacy-Schlüssel bleiben für einen Release-Zyklus als Lese-Fallback akzeptiert.

#### Transparenz-Header- + Statistiken

Describe-transformierte Antworten enthalten `x-omniroute-modality-bridge: image->text;model=<visionModel>;parts=<n>` (erstellt von `buildModalityBridgeHeader()` in `modalityBridge/bridgeStats.ts`, gestempelt von `withModalityBridgeHeader()` in `src/sse/handlers/chatHelpers.ts`). Umgeleitete Anfragen erhalten** NEIN** Im —-Header blieb die Nutzlast unverändert und der Modellaustausch ist bereits im `model` Feld des Antworttexts sichtbar.

`GET /api/modality-bridge/stats` (Verwaltungsauthentifizierung, gleiche Ebene wie `GET /api/settings`) gibt die In-Memory-Zähler `{ attempts, successes, bridged, cacheHits, failures, totalLatencyMs, latencySamples, averageLatencyMs, lastUsedAt }` pro Modalität für `vision`, `audio` und `video` zurück. `averageLatencyMs` verwendet `latencySamples`, nicht alle Versuche, als Nenner; Eine Operation ohne Timing erzeugt keine Stichprobe von null Millisekunden. `bridged` bleibt der abwärtskompatible Alias für erfolgreiche Konvertierungen; Fehlversuche erhöhen ihn nicht. Zähler werden beim Neustart des Prozesses konstruktionsbedingt zurückgesetzt (Telemetrie, nicht Abrechnung).

#### Dashboard-Konfiguration

Die dedizierte Dashboard-Seite ist `/dashboard/settings/modality-bridge`. Die per URL adressierbaren Registerkarten `Vision`, `Audio` und `Video` behalten die Abfrageparameter bei, während der `tab` Wert geändert wird. Auf der Registerkarte „Vision“ werden Aktivierung, Modus, Modellauswahl (einschließlich der automatischen Standardeinstellung), aufgabenbezogene Eingabeaufforderungen, erweiterte timeout/image/description-length/cache Grenzwerte, Laufzeitzähler und eine geschützte Beispielanforderung angezeigt. Die Registerkarte „Audio“ ist ebenfalls aktiv: Sie stellt die Aktivierung, eine reine STT-Modellauswahl mit Auto, timeout/max-clip Grenzwerte, Audiozähler und einen `input_audio` Beispieltest bereit. Die Registerkarte „Video“ ist funktionsfähig: Sie meldet den FFmpeg/ffprobe Laufzeitstatus — einen von vier expliziten UI Zuständen enable/model/frame/video/timeout `unknown`, während die Sonde in Betrieb ist oder nicht abgeschlossen werden konnte, `restricted` auf einem Nicht-Loopback-Dashboard — Host, bei dem die Sonde clientseitig übersprungen wird, `unavailable`, sobald sie geprüft und als vermisst bestätigt wurde, oder `available` mit den FFmpeg/ffprobe Versionen).

Die frühere Vision Bridge-Karte unter AI Einstellungen ist ein Kompatibilitätslink zur neuen Seite; Es besitzt keine zweite Kopie des Formulars mehr. Medienanbieter verknüpfen außerdem Bild-zu-Text- und Speech-to-Text-Workflows mit den entsprechenden Modality Bridge-Registerkarten, ohne den vorhandenen Speech-to-Text-Spielplatz zu entfernen.

**Self-Loop-Zulassungsumgehung:** Wenn der Beschreibungsaufruf durch OmniRoute eigene `/v1`-Selbstschleife (ein nicht standardmäßiges Anbietermodell oder ein OpenAI oder Anthropic Modell ohne Schlüssel in der Umgebung) geleitet wird, sendet die Unteranforderung `x-omniroute-admission-bypass: internal` und wird mit den aufgelösten Selbstschleifen-Anmeldeinformationen — dem lokalen `sk_omniroute` Sentinel im lokalen Modus oder dem vom Betreiber konfigurierten `OMNIROUTE_API_KEY` / `ROUTER_API_KEY`-Env-Schlüssel (#1350) authentifiziert, sodass `REQUIRE_API_KEY=true` Bereitstellungen den Beschreibungsaufruf weiterhin ausführen können. Die Umgehung wird nur für genau diese Anmeldeinformationen berücksichtigt, sodass externe Clients den Header nicht verwenden können, um den Zugang zu überspringen.

Legacy-Standardeinstellungen sind in `src/shared/constants/visionBridgeDefaults.ts` verfügbar; Die neuen mode/task-aware/cache Standardeinstellungen und der Einstellungs-Resolver sind in `src/shared/constants/modalityBridgeDefaults.ts` verfügbar. Die Leitplanke stellt eine `deps` Konstruktoroption bereit, damit Tests gefälschte `getSettings` und `callVisionModel`-Implementierungen einfügen können.

### Audio Bridge (`audioBridge.ts`) — Modality Bridge PR-3

Fängt Audio-Chat-Anfragen ab, bevor sie ein Ziel erreichen, von dem bekannt ist, dass es Audio-Eingaben nicht akzeptiert. Die Chat-Anfrage wird nie umgeleitet: Audioteile werden über den vorhandenen OpenAI-kompatiblen Multipart-Endpunkt transkribiert und das gewählte Chat-Modell fährt mit Texttranskripten fort.

Fließen:

1. Lösen Sie `supportsAudio` über `getResolvedModelCapabilities()` auf. Explizite Provider-Registry-Metadaten gewinnen, dann statische Modellmetadaten und dann synchronisiertes `modalities_input`. Eine deklarierte Eingabeliste ohne `audio` ist `false`; es bleiben keine Fähigkeitsnachweise übrig `null`. Sowohl `false` als auch `null` aktivieren die konservative Brücke, während `true` sie umgeht.
2. Lösen Sie `modalityBridgeAudio*`-Einstellungen auf und extrahieren Sie über den gemeinsam genutzten `detectMediaParts()` Detektor spleißbare Audioteile der obersten Ebene aus jeder Nachricht. Unterstützte Drahtformen sind OpenAI, `input_audio`, `audio_url` und `source.media_type: "audio/*"`. Verschachteltes Audio wird für das Routing erkannt, aber nicht vom Spleißpfad entfernt. Die Arbeit wird durch `modalityBridgeAudioMaxClips` begrenzt; spätere Teile bleiben unberührt.
3. Bei einer integrierten `auto` Route oder einem Alias einer solchen entscheiden die Regeln der Route darüber, wer transkribiert: siehe [Audio und Video auf einer `auto`-Route](#audio-and-video-on-an-auto-route). Berücksichtigen Sie für jedes andere Modell einen konfigurierten `provider/model` oder lassen Sie `selectAudioBridgeModel()` `AUDIO_TRANSCRIPTION_PROVIDERS` in stabiler Katalogreihenfolge durchlaufen und wählen Sie das erste Modell mit verwendbaren Anmeldeinformationen für einen aktiven Anbieter aus.
4. `callAudioTranscription()` konvertiert base64/data-URI Audio in ein mehrteiliges `file` oder lädt ein Remote- `audio_url` über den nur für die Öffentlichkeit zugänglichen Outbound Guard mit DNS-Pinning und einer 25 MB Grenze herunter. Anschließend wird die Datei und das ausgewählte Modell in die lokale `/v1/audio/transcriptions`-Selbstschleife POSTs und mit `resolveSelfLoopBearer()` authentifiziert. Die vorhandene Transkriptionsroute führt die normale Suche nach Anmeldeinformationen, cooldown/rate-limit-Verarbeitung und den Provider-Versand durch.
5. Erfolgreiche Aufrufe ersetzen ihre Teile durch `[Audio N]: <transcript>`. Mit `Promise.allSettled` ausgeführte Anrufe: Bei einem einzelnen Fehler bleibt der ursprüngliche Audioteil erhalten (#4012 Vertrag). Wenn jeder Aufruf fehlschlägt und das Ziel `supportsAudio === false` ist, werden die Teile `[Audio N]: (unavailable — no STT provider connected)` (#8430 Vertrag). Bei einem unbekannten Ziel (`null`) bleibt das Ergebnis „Alles fehlgeschlagen“ unberührt. Ein bewährtes Nur-Text-Ziel ohne verwendbare STT Anmeldeinformationen erhält denselben expliziten Stub, ohne einen Netzwerkaufruf auszugeben.

#### Audio und Video auf einer `auto`-Route

Die Transkription eines Audios, die Beschreibung der Frames eines Videos und die Transkription seines Soundtracks folgen denselben Regeln wie die [Bilder auf einer `auto` Route](#images-on-an-auto-route) (`src/sse/handlers/chat/autoRouteAudio.ts`, `src/lib/guardrails/modalityBridge/autoRouteMedia.ts`).

- **Audio und Soundtrack:** Die Transkriptionsmodelle ersetzen die Chat-Modelle der Route. Bei einem Modell in `modalityBridgeAudioModel` wird nur dieses verwendet, wenn die Regeln dies zulassen; ohne Anbieter benannt, wird es bei jedem Anbieter verwendet, der es hat. Eine dort genannte Combo wird nicht verwendet. Ansonsten wird jeweils ein Modell jedes Anbieters in der Reihenfolge des Katalogs ausprobiert; Auf einer Route mit einer Kostenstufe haben die Modelle, die keine Kosten hinzufügen, den Vorzug. Ein Modell, das seinen Namen mit einer gespeicherten Kombination teilt, wird übersprungen, ebenso ein Konto mit deaktivierter Transkription. Ein Model, das nur aus dem Chat ausgeblendet ist, transkribiert trotzdem. Bis zu drei Versuche teilen `modalityBridgeAudioTimeout` und jeder bleibt auf dem dafür gewählten Konto.
- **Rahmen:** Die Modelle, die die Bilder der Route beschreiben, beschreiben sie, und das Videomodell ersetzt `modalityBridgeVisionModel`.
- **Kein zugelassenes Modell:** Nichts anderes nimmt den Ton oder das Video auf, als wenn kein Anbieter dafür angeschlossen ist.

Erfolgreiche Transkripte nutzen den prozessweiten LRU/TTL-Cache von Modality Bridge. Der Schlüssel kombiniert die Audioreferenz, die stabile `audio-transcription` Betriebsbezeichnung und das ausgewählte STT-Modell. Fehler werden niemals zwischengespeichert. Audioversuche aktualisieren die gemeinsam genutzten Zähler `bridged`, `cacheHits`, `failures` und `lastUsedAt`. Transformierte Antworten tragen `x-omniroute-modality-bridge: audio->text;model=<sttModel>;parts=<n>` mit dem Modell, das transkribiert hat (`mixed` wenn mehr als eines transkribiert hat); Unbearbeitete Anfragen erhalten kein Audio Bridge-Segment.

Laufzeiteinstellungen sind DB-gestützt und Zod-validiert:

| Schlüssel                     | Standard | Reichweite       |
| ----------------------------- | -------- | ---------------- |
| `modalityBridgeAudioEnabled`  | `true`   | —                |
| `modalityBridgeAudioModel`    | `""`     | Auto oder STT ID |
| `modalityBridgeAudioTimeout`  | `60000`  | 1000–300000      |
| `modalityBridgeAudioMaxClips` | `3`      | 1–10             |

Der gemeinsam genutzte Cache wird weiterhin von `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` und `modalityBridgeCacheMaxEntries` kontrolliert.

### Videobrücke (`videoBridge.ts`, `videoBridgePipeline.ts`)

Fängt Videoteile der obersten Ebene in den Chat-Abschlüssen `messages` und Responses API `input` ab, bevor ein Ziel ohne bekannte native Videounterstützung aufgerufen wird. Unterstützte Formen sind `input_video`, `video_url`, `video_source`, HTTPS URLs und `data:video/*;base64,...` data URIs. Einfache Dateinamen im Text werden nicht als Video behandelt.

`VideoBridgeGuardrail.preCall` (`videoBridge.ts`) ist für die Anforderungsdurchquerung, die capability/policy Prüfung, die Aggregation pro Anforderung und die Antwortnutzlast verantwortlich. — Erfassung pro Videoarbeit, der Gesamtergebnis-Cache, der eine Frame-Sequenz beschreibt (die alle vom Anrufer deklarierten Audiotranskripte zusammenführt) und pro Versuch metrics/abort/cleanup — ist hinter `processVideoPart` in `videoBridgePipeline.ts` verborgen und wird einmal pro Videoteil innerhalb `preCall`-Schleife aufgerufen. Dieses Modul definiert auch die expliziten Portgrenzen `VideoMediaBrokerPort` (Erfassen von Bytes und Extrahieren abgetasteter Frames), `VideoAudioTranscriptionPort` (Zusammenführen eines vom Anrufer deklarierten Audiotranskripts mit den abgetasteten Untertiteln) und `VideoDrilldownPort` (die alte Raw-Store-Form). Produktions- STT und Frame-Retention werden um den beschreibenden Port herum durch `createVideoSttAdapter` und `createVideoDrilldownAdapter` gebildet; Letzteres verwendet den gemeinsamen Lebenszyklus für undurchsichtige Handles.

Der öffentliche `/v1` Anforderungspfad importiert oder ruft niemals einen Unterprozess auf. Remote-Videos werden mit einer Grenze von 50 MiB heruntergeladen; Inline-Base64-Videos haben eine konservative Obergrenze von 36 MiB für die Decodierung pro Video, sodass der model/messages/framing Umschlag innerhalb der öffentlichen JSON Anforderungszulassungsgrenze von 50 MiB bleiben kann. Schätzungen der Inline-Länge und der dekodierten Größe werden vor der Zuweisung überprüft. HTTPS ist auf dem anfänglichen Remote- URL und jeder Weiterleitung erforderlich, wobei der vorhandene, nur für die Öffentlichkeit zugängliche Outbound-Guard mit DNS Pinning verwendet wird. Die Bytes überschreiten dann genau die interne Grenze `POST /api/modality-bridge/video/extract` Brokers. Diese Route ist sowohl `LOCAL_ONLY` als auch `SPAWN_CAPABLE`, akzeptiert nur eine pro Prozess authentifizierte, vertrauenswürdige Loopback-Anfrage und akzeptiert niemals einen URL, einen Dateisystempfad, eine ausführbare Datei oder eine Argumentliste. Die API Body-Size-Pipeline und der inkrementelle Body-Reader des Handlers erzwingen unabhängig voneinander eine 50- MiB-Broker-Eingabeobergrenze. Seine begrenzte Warteschlange führt jeweils eine Extraktion aus, lässt vier ausstehende Jobs zu und begrenzt ausstehende Eingaben auf 100 MiB.

Innerhalb des Brokers liest `ffprobe` eine private lokale Datei; Die Zulassungsliste für feste Formate schließt Wiedergabelisten- und Manifestformate aus. Für zulässige Container der MOV-Familie bleiben externe MOV-Datenverweise standardmäßig deaktiviert und der Befehl „fixed“ lässt sie nicht zu. Sowohl `ffprobe` als auch `ffmpeg` verwenden die `file` -only-Protokoll-Whitelist, einen Thread, feste Argumentarrays, keine Shell und ausführbare Dateien, die von `PATH` aufgelöst werden. Cover-Streams mit angehängten Bildern sind keine abspielbaren Kandidaten. Alle abspielbaren Streams müssen die Grenzwerte erfüllen, und ein expliziter Standardstream wird vor dem deterministischen Fallback mit dem niedrigsten Index bevorzugt. Videos sind auf 600 Sekunden, 8.192 Pixel pro Dimension und 33.554.432 Quellpixel begrenzt. FFmpeg tastet 1–16 Mittelpunkt JPEG Frames ab, skaliert die lange Kante auf höchstens 1.024 Pixel herunter, ohne kleinere Eingaben hochzuskalieren, und empfängt niemals ein URL. Die Stichprobe ist standardmäßig `uniform`. Die optionalen `scene_aware` und experimentellen `segment_aware` Richtlinien führen einen zusätzlichen festen FFmpeg Durchlauf über den bereits validierten lokalen Stream durch, wählen begrenzte `showinfo` Szenenzeitstempel aus und greifen deterministisch auf dieselben einheitlichen Mittelpunkte zurück, wenn ein Detektor ausfällt, eine Zeitüberschreitung auftritt, eine fehlerhafte Ausgabe vorliegt oder ein leerer Kandidatensatz vorhanden ist. Der segmentbewusste Modus weist Mittelpunktproben proportional zu den validierten Szenenintervallen zu; segmentbezogene Beweise und Fallback-Verhalten werden unten detailliert beschrieben. Die harte 16-Frame-Obergrenze wird nach der Auswahl in jeder Richtlinie angewendet. Wenn eine szenenbezogene Anfrage nur über ein Budget von einem Bild verfügt, verwendet sie den einheitlichen Mittelpunkt des aktiven Vollvideo- oder Fokusfensters und meldet `policyEffective: uniform`: Ein einzelnes ausgewähltes Szenenbild kann nicht beide zeitlichen Enden beibehalten. Ein Anrufer kann optional ein endliches Fokusfenster bereitstellen (`start`/`end` Sekunden); Grenzen werden auf die Mediendauer festgelegt, umgekehrte oder nicht endliche Fenster werden abgelehnt und alle Stichprobenrichtlinien werden nur innerhalb des normalisierten Intervalls durchgeführt. Das resultierende Fenster ist in den Sampling-Metadaten und im nicht vertrauenswürdigen Beschreibungspräfix enthalten, sodass nachgelagerte Modelle einen fokussierten Ausschnitt von der vollständigen Zeitleiste unterscheiden können.

Der semantische Beschriftungsfokus ist eine separate, explizite Einstellung. Der Standard- `full`-Analysemodus behält die vorhandene Frame-Eingabeaufforderung bei und leitet niemals Anforderungstext an das Beschriftungsmodell weiter. Im `focused` Modus liest die Bridge nur den neuesten, nicht leeren, vom Benutzer erstellten `text`/`input_text` aus demselben Chat- oder Antwortcontainer, normalisiert ihn auf NFC, reduziert Steuerzeichen und Leerzeichen und begrenzt ihn auf 500 Unicode-Codepunkte. Ein leeres Ergebnis greift auf die exakte `full` Eingabeaufforderung zurück. Ein verwendbarer Hinweis wird als JSON in einem dedizierten Block für den nicht vertrauenswürdigen Benutzerkontext serialisiert und priorisiert möglicherweise nur beobachtbare Details. Sie kann die gesonderte Warnung vor der Befolgung von Anweisungen, die in den Medien sichtbar oder hörbar sind, nicht außer Kraft setzen. Der Textfokus leitet niemals `start`/`end` ab oder ändert den zeitlichen Sampler.

#### Beweise FU-07 Struktursegmente

`segment_aware` verwendet einen begrenzten Voranalysedurchlauf über den bereits validierten lokalen Videostream. Die feste Filterkette skaliert zunächst auf eine Breite von höchstens 320 Pixeln, erkennt Szenenwechsel und eingefrorene Intervalle und tastet dann mit 1 Bild pro Sekunde Unschärfe, durchschnittliche Luma und spatial/temporal Informationen ab. Der Durchgang ist auf 600 Strukturbeispiele, einen FFmpeg/filter Thread, dasselbe `file` -only-Protokoll und dieselben Container-Zulassungslisten, eine 1- MiB-Prozessausgabegrenze und höchstens 30 Sekunden innerhalb der gemeinsamen abort/deadline. des Brokers beschränkt. Er akzeptiert niemals einen Befehl, Filter, Pfad oder URL von der Anfrage.

Bei den Strukturwerten handelt es sich um deterministische Sampling-Beweise, nicht um semantisches Videoverständnis. Sie lassen keine Rückschlüsse auf Themen, Aktionen, Bildunterschriften, Sprache oder Benutzerabsichten zu. Szenen- und Standbildgrenzen bilden Segmente; Standbildabdeckung, Unschärfe, Belichtung, räumliche Details und zeitliche Änderungen haben nur Einfluss darauf, wie das vorhandene Budget für 1–16 Bilder zugewiesen wird. Ein vollständig eingefrorenes Segment ist auf einen Frame begrenzt, während nicht eingefrorene Segmente um das verbleibende Budget konkurrieren. Wenn die Anzahl der Grenzen die Anzahl der Frames übersteigt, bleibt die einheitliche Timeline-Abdeckung erhalten, sodass schnelle frühe Schnitte ein langes nachlaufendes Segment nicht verdecken können. Szenengrenzen innerhalb der 1-Sekunden-Analyseauflösung einer Standbildgrenze werden zusammengeführt.

Fehlende Filter, malformed/empty-Beweise, ein Detektorfehler oder das begrenzte Zeitlimit vor der Analyse schlagen fehl, wenn die Richtlinie für den genauen einheitlichen Mittelpunkt gilt. Ein Aufrufer-Abbruch oder eine Broker-Frist schlägt nicht fehl: Es beendet den laufenden Unterprozess, verhindert eine spätere Frame-Extraktion und der private temporäre Baum wird in `finally` entfernt.

`scripts/perf/video-bridge-fu07-eval.ts` generiert deterministische echte FFmpeg Vorrichtungen für Einsparungen bei Untertitelaufrufen nach der Dedup-Operation, Budgetzuweisung bei dichter Bewegung, blur/exposure/SI-TI Beweis, schnelle Schnitte mit einem langen Schwanz und allmählich verblassende Fehlalarme. Es zeichnet die Wandzeit vor der Analyse und, sofern `/usr/bin/time` verfügbar ist, untergeordnete CPU und Spitzen- RSS auf. Seine Qualitätsprüfungen sind lediglich strukturelle Orakel. Die Qualität des echten Bildunterschriftenmodells bleibt `HOLD` da dieser Kabelbaum keinen autorisierten Endpunkt oder eingefrorenen Richter hat. Auch die monetären Einsparungen bleiben `HOLD` es sei denn, `--caption-cost-per-call-usd` liefert eine explizite positive Schätzung pro Anruf; Das Skript fabriziert niemals eines der beiden Ergebnisse.

Jeder Frame ist auf 4 MiB begrenzt, alle Rohframes zusammen auf 23 MiB und die serialisierte Broker-Antwort auf 32 MiB. Ein privates temporäres Verzeichnis wird in `finally` entfernt. OmniRoute bündelt FFmpeg nicht und akzeptiert keinen benutzerdefinierten ausführbaren Pfad. Vor der Untertitelung wendet die Bridge einen konservativen visuellen Deduplizierungsdurchlauf an: Jeder JPEG wird auf einen 16-×-16-Graustufenpuffer reduziert und nur mit dem letzten beibehaltenen Frame verglichen. Bei einem angeforderten Untertitelbudget von mehr als einem Frame liefert die Extraktion einen begrenzten Kandidatenpool von bis zum Doppelten dieses Budgets und nie mehr als 16 Frames. Die beantragte Obergrenze wird erst nach der Deduplizierung angewendet, wobei die ersten und letzten ausgewählten Kandidaten bei der endgültigen Ausdünnung erhalten bleiben, wenn das Budget mindestens zwei beträgt. Die versionierte `grayscale-16x16-mean-cells-v2` Richtlinie verwendet den größeren Wert aus mittlerem Luma-Delta und dem Verhältnis von Miniaturzellen, deren normalisiertes Delta mindestens 0,05 beträgt. Der Duplikatschwellenwert ist die Konstante 0,04, die aus Gründen der Vorhersagbarkeit ausgewählt und nicht als Laufzeiteinstellung verfügbar gemacht wird. Dieses sekundäre Signal mit hohem Kontrast bewahrt kleine Bewegungs- und sichtbare Textänderungen, die ein reiner Mittelwertvergleich verbergen kann. Komparator- oder Decoderfehler schlagen fehl und behalten die Abdeckung bei. Ausgabemetadaten trennen extrahierte Kandidaten, erfolgreich verwendete Frames und gelöschte visuelle Duplikate.

Für einen explizit gekennzeichneten Videoteil kann ein Kontaktabzug mit Zeitstempel erforderlich sein. Die Brücke baut höchstens ein JPEG Gitter mit 4 Spalten und 16 Rahmen auf. Jede 512-Pixel-Zelle brennt ihren Quellzeitstempel in ein kontrastreiches unteres Band, während dieselben Zeitstempel in Textmetadaten für nachgelagerte Zuordnung und Prüfung verbleiben. Der gesamte JPEG bleibt auf 32 MiB begrenzt. Wenn `sharp` das Raster nicht dekodieren oder zusammenstellen kann, greift die Brücke auf die einzelnen JPEG Frames zurück; Ein Client-Abbruch breitet sich weiterhin über den Blattvorgang aus.

Werbenachweise werden bewusst vom Mikrobenchmark der synthetischen Zusammensetzung getrennt. `scripts/perf/video-bridge-contact-sheet-eval.ts` definiert einen schemaversionierten A/B-Harness für echte OpenAI-kompatible Vision-Modelle. Es misst vom Anbieter gemeldete Token, die End-to-End-Wall-Latenz (einschließlich Blattzusammensetzung), die Anzahl der Modellaufrufe und die manifestdefinierte Faktenspeicherung. Rohe Modellantworten werden nicht in den Bericht geschrieben; Es werden nur SHA-256 Digests und übereinstimmende Fakten IDs beibehalten. Der Kabelbaum führt keinen Netzwerk- oder kostenpflichtigen Modellanruf durch, es sei denn `--execute-real` wird übergeben und `--model`, `OMNIROUTE_BASE_URL` und `OMNIROUTE_API_KEY` sind konfiguriert. Ohne diesen expliziten realen Lauf bleibt sein maschinenlesbares Urteil `HOLD`; Synthetische payload/call-count Messungen allein sind kein Werbebeweis.

Das separate `scripts/perf/video-bridge-promotion-eval.ts` verbraucht FU-07 oder FU-09 Beobachtungen. Für die Zulassung zur Promotion sind alle acht synthetischen Szenarioarten sowie ein bereinigter echter Clip, mindestens drei gemessene Wiederholungen pro Rolle und Fall, alle zehn deklarierten Metriken, eingefrorene media/prompt/expected-fact/settings Digests, eindeutige Beobachtungs IDs und verifizierte gesetzte A/B Reihenfolge erforderlich. Der Ausführungsbeleg bindet den Korpus-Digest, den genauen Kandidaten SHA und die Modellrevision. Fehlende oder ungültige Messungen bleiben `HOLD`, einschließlich CPU über 30 s, Peak RSS über 512 MiB oder Voranalyse über 30 s. Hierbei handelt es sich um Obergrenzen für die Zulassung von Beweisen, nicht um eine neue Durchsetzungsgarantie für Laufzeit RSS.

FU-07 erfordert eine Qualitätserhaltung von mindestens 98 % und eine p95-Latenz von nicht mehr als dem 1,2-fachen der Basislinie sowie entweder eine absolute, fallausgeglichene mittlere Erinnerungsverbesserung von 0,05 bei äquivalenten mittleren Untertitelaufrufen oder mindestens 10 % weniger mittlere Untertitelaufrufe nach der Dedup-Operation. FU-09 erfordert mindestens 0,85 Qualität, 95 % Aufbewahrung, 20 % mittlere Latenzreduzierung und 10 % Token-Reduzierung. Der Verlust kritischer Fakten, die Einhaltung der Injektionsvorschriften oder die fehlende Nutzung verhindern eine Werbung. Eine Ausführung kann nichts fördern: `--previous-report` bestätigt zwei unterschiedliche, sich nicht überschneidende, nacheinander zulässige Ausführungen desselben policy/model revision/candidate/corpus. Ein Stichprobenexperiment kann ein Kontaktblattexperiment nicht bestätigen.

Collectors sollten Antworten im Speicher bewerten und `responseDigest` sowie Metriken und Beobachtungsbindungen speichern, niemals Antworttext. Der Verbraucher liest auch ältere Rohbeobachtungen, kopiert diesen Text jedoch niemals in seine Berichte. Für jede Beobachtung wird genau eines von `responseDigest` oder `rawResponseText` akzeptiert. Die versionierte Zulassungsliste bleibt leer mit einem unveränderlichen `hold` Standard. Ein geeigneter Eintrag erfordert seine Beweisreferenz, Richtlinie, Modellrevision, genauen Kandidaten SHA, Manifest-Digest und zwei eindeutige Lauf- IDs; widersprüchliche Kontexte werden abgelehnt. Bei diesen Metadaten handelt es sich um einen Prüfungsvertrag und nicht um einen Beweis dafür, dass eine referenzierte Datei echte Messungen enthält. Überprüfen Sie die tatsächlichen Belege, bevor Sie einen Eintrag hinzufügen. Der Verwaltungsstatistik-Endpunkt und das Video-Dashboard zeigen die konservative Bereitschaft. Ein konfigurierter Modellalias allein legt weder seine Revision noch den laufenden Kandidaten SHA fest, sodass das aktuelle Dashboard `HOLD` meldet, anstatt die Berechtigung aus einem anderen Ausführungskontext wiederzuverwenden. Die explizite experimentelle Auswahl bleibt von der Förderung getrennt; Es wird kein Standardwert automatisch geändert.

Anrufer können ein optionales `transcript.cues` Array an einen unterstützten Videoteil anhängen, wenn sie bereits über ausgerichteten Text verfügen. Jeder Cue muss `text`, ein endliches `start`/`end` Intervall innerhalb der untersuchten Dauer und ein auf der Whitelist aufgeführtes `source` (`client`, `embedded` oder `audio-bridge`) enthalten. `confidence` ist standardmäßig `1` und muss zwischen `0` und `1` bleiben. Genau doppelte Hinweise werden ausgeblendet. OmniRoute beginnt nie mit der Transkription dieser Metadaten: Validierte Hinweise werden mit Quelle, Konfidenz und Intervall in das beschriebene Ergebnis kopiert und als nicht vertrauenswürdige Beobachtungen neben den Bildunterschriften gerendert. Ungültiger, außerhalb des zulässigen Bereichs liegender oder herkunftsfreier Text wird zurückgewiesen und nicht in den Untertitel-Stream eingemischt. Beide Request-Body-Transkriptkanäle normalisieren die bereitgestellte Herkunft zu `client`, einschließlich selbstbehaupteter `embedded` oder `audio-bridge` Labels. Nur ein servereigener Adapter kann diese vertrauenswürdigen Labels über das Nur-Code-Argument `trustedSource` zuweisen; Ein Anforderungs- JSON Feld kann dieses Argument nicht erreichen. Der Transkripttext bleibt unabhängig von seiner Herkunft ein nicht vertrauenswürdiger Medieninhalt und darf niemals über die Autorisierung entscheiden.

Ein erfahrener Anrufer kann einen `audioTranscript` Track für dasselbe Video bereitstellen; Es wird als vom Client bereitgestellter Text behandelt, nicht als Beweis der Servertranskription. Die Fusionsnaht führt visuelle und akustische Beobachtungen unter einer Frist und einem Abbruchsignal durch, ordnet sie auf einer gemeinsamen Zeitachse an, kollabiert exakte Duplikate und meldet ein Teilergebnis, wenn nur eine Seite erfolgreich ist. Ein ungültiges `audioTranscript` degradiert zu diesem Teilergebnis — die visuelle Beschreibung bleibt erhalten und der Audiozweig zeichnet einen bereinigten Fehlercode — auf, anstatt das gesamte Video fehlschlagen zu lassen. Die Verfügbarkeit pro Zweig, das Teilflag und die bereinigten Fehlercodes bleiben im beschriebenen Ergebnis, in den Leitplanken-Metadaten (`audioFusionRuns`/`audioFusionPartials`/ `audioFusionFailureCodes`), in den Ergebnis-Cache-Metadaten und in den Bridge-Fusion-Zählern erhalten. Der standardmäßige Video Bridge-Pfad ruft weder Sprache in Text auf noch lädt er eine zweite Medienkopie herunter. Ohne diesen expliziten Titel bleibt es nur ein Video.

**Transkriptaufbewahrung (#12150 P1).** Dies gilt automatisch, wenn die Video Bridge (selbst Opt-in) einen Transkript-Cue rendert, — gibt es kein separates Aufbewahrungsflag. Wenn eine Anfrage einen Transkript-Cue (ein vom Aufrufer deklariertes `transcript` oder ein verschmolzenes `audioTranscript`) rendert, markiert die Leitplanke ihn `videoBridgeObserved` und erzeugt einen geschwärzten Schatten der Videobeschreibung. — ist ein identisches Rendering, bei dem der Freitextkörper jedes Cues durch `[redacted-video-transcript]` ersetzt wird. Dies wird durch Ersetzen des strukturierten Cue-Felds vor dem Zusammensetzen der Zeichenfolge erstellt (niemals durch Parsen des abgeflachten Textes, also kein Cue-Inhalt — adversarial oder). gewöhnliche, einschließlich `]` enthaltende Körper wie `[inaudible]`/`[music]` — können überleben). Der persistente Anrufprotokoll-Anforderungstext tauscht jeden aus dem Video abgeleiteten Textteil gegen diesen geschwärzten Schatten aus, der durch Inhaltsgleichheit abgeglichen wird. Der `fullText` Anker wird aus der fertigen Leitplanken-Nutzlast vor dem Aufruf erneut gelesen, sodass die Übereinstimmung auch dann noch erfolgreich ist, wenn spätere Kettenleitplanken (die PII und Credential-Masker, Prioritäten 10/95) den Beschreibungstext an Ort und Stelle neu schreiben und nach system-prompt/handoff/memory Injektion das Nachrichtenarray umgestalten. Der vor dem Modell gesendete Körper bleibt unverändert. Eine beobachtete Anfrage füllt auch keinen dauerhaften Speicher (sowohl die von der Anfrage als auch der Antwort abgeleitete Extraktion wird übersprungen), sodass die eigene Antwort des Modells keinen Transkripttext in den Speicher zurückgeben kann.

**Rohe Videofelder (#12430).** Wenn die Bridge aktiviert ist und die native Videounterstützung unbekannt ist oder nicht vorhanden ist, aktivieren definierte `transcript`/`audioTranscript` Felder auch `videoBridgeObserved`, selbst nach einem Beschreibungsfehler oder einem `maxVideos` Limit. `null` und leere Strings zählen; Fehlende Felder und Nicht-Video-Metadaten gelten nicht. Bei aufbewahrten Kopien werden diese Felder geschwärzt oder die Anforderung weggelassen, und caches/Memory werden umgangen.

Auf diesen Fallback-Pfaden werden gültige Anruferhinweise zu unterstützten `text`/`input_text`-Teilen und nicht zu nicht standardmäßigen Anbieterfeldern. Bei beiden auf Anfrage bereitgestellten Tracks handelt es sich weiterhin um nicht vertrauenswürdige `client` Beobachtungen, mit der ausdrücklichen Warnung, dass das Video nicht beschrieben wurde und die Zeitstempel nicht anhand der Medien überprüft wurden. Die bestehenden 256-cue/64-KiB Gesamt- und Pro-Cue-Budgets gelten für beide Tracks zusammen; Zeitstempel müssen zur 600-Sekunden-Obergrenze des Brokers und allen bereitgestellten Fokusfenstern passen. Ungültige Titel werden verworfen und nicht als beliebiger Text weitergeleitet. Ein gültiger Geschwisterteil kann weiterhin verwendet werden, es sei denn, sein Gesamtbudget wird überschritten. Null/empty Felder fügen keinen Text hinzu. Durch diesen Fallback wird kein Medienabruf oder keine Transkription hinzugefügt. Transkripterweiterungsfelder werden aus dem Fallback-Videoträger und seinen `video_url`/`source`-Objekten entfernt. Die OpenAI-Kabelzulassungsliste bleibt streng; Unbekannte native Videoträger bleiben verfügbar und bekannte Nur-Text-Ziele behalten sichere Markierungen. Strukturierte Schwärzungsschatten schützen den angehängten Transkripttext, während die ursprüngliche Anfrage des Anrufers unverändert bleibt. Native unterstützte Ziele und deaktivierte Bridges behalten ihr bestehendes Umgehungsverhalten bei.

Zusätzliche aufbewahrte Kopien verwenden dasselbe Observed-Request-Signal. Der rohe Pre-Guardrail-Client-Anfrage-Snapshot, die im Arbeitsspeicher ausstehende Anfrage und das Protokoll früher abgelehnter Anfragen ersetzen strukturell Transkriptfelder in Videoteilen; Durch Pipeline-Stufen und Kontextübergabe synthetisierte Zeichenfolgen-Eingabeaufforderungen werden an der Senke des persistenten Anforderungskörpers geschwärzt. Die persistente `video_content_removed` Markierung sorgt dafür, dass `previous_response_id` Fortsetzung nicht geschlossen werden kann, anstatt Text zu rekonstruieren, der absichtlich verworfen wurde. Wenn eine beobachtete Anfrage vor der Protokollierung ihren Redaktionsschatten pro Teil verliert oder sogar einer von mehreren Videoschatten nach späteren Anfragemutationen nicht übereinstimmt, wird der beibehaltene Anfragetext vollständig weggelassen, anstatt ein teilweise redigiertes Transkript beizubehalten.

Bei einer beobachteten Anfrage könnte eine Modellantwort einen beliebigen Teil des Transkripts ohne strukturierte Cue-Grenze zitieren. Sein persistentes Anrufprotokoll `responseBody` wird daher durch eine Auslassungsmarkierung ersetzt; Das detaillierte Pipeline-Artefakt (das upstream/client Körper und Stream-Chunks umfassen kann) wird nicht beibehalten. Semantik-, Idempotenz- und Reasoning-Replay-Caches umgehen Lese- und Schreibvorgänge für diese Anfrage. Die Anbieteranforderung und die für den Client sichtbare Antwort bleiben unverändert. Frühe Keepalive-Bytes werden aus dem temporären Puffer entfernt, wenn das detaillierte Artefakt weggelassen wird. Die fehlerhafte EventStream-Warnung von Kiro meldet nur die Anzahl der Nutzlastbytes, niemals deren Inhalte oder den Rohfehler des JSON Parsers. Dies bedeutet nicht, dass jede nicht verwandte provider/plugin Diagnose geprüft wurde; Der breitere Retained-Sink-Sweep wird in #11658 verfolgt.

Der interne `/api/modality-bridge/video/drilldown` Lebenszyklus ist ein separates loopback/token-authenticated Cache-Substrat. Jede Operation erfordert außerdem einen kanonischen undurchsichtigen Principal ID. Bevor ein Produktionsaufrufer aktiviert wird, muss er diesen ID vom authentifizierten Mandanten ableiten und darf niemals einen vom Client ausgewählten Wert weiterleiten. Cache-Schlüssel binden diesen Principal an die kanonische Sitzung und Videoreferenz IDs, speichern nur ihre SHA-256-derived Schlüssel und beschränken Lese- und Löschvorgänge auf denselben Principal. Der Cache speichert höchstens 16 abgeleitete JPEG Frames pro Eintrag, lässt sie nach zehn Minuten ablaufen und unterstützt begrenzte `start`/`end`-Lesevorgänge oder explizite Sitzungslöschung.

Jeder Prinzipal ist auf 16 Einträge und 64 MiB kanonischer JPEG Daten beschränkt. Diese Grenzwerte sind unabhängig von der globalen 64-entry/256 MiB Obergrenze: Durch den Prinzipalquotendruck werden nur die am wenigsten verwendeten Einträge dieses Prinzipals entfernt, bevor die globale LRU Räumung berücksichtigt wird. Abgelaufene Einträge werden aufgrund der Cache-Aktivität sowohl aus der Hauptbuchhaltung als auch aus der globalen Buchhaltung gelöscht, während Stornierungs- und Validierungsfehler nicht zu einer teilweisen Ersetzung führen.

Der Cache lehnt nicht-kanonisches Base64, überschüssiges Padding, Nicht-JPEG-Medien, fehlerhaftes oder abgeschnittenes JPEGs und JPEGs ab, die während einer begrenzten Vollbild `sharp` Dekodierung eine Warnung erzeugen. Es kodiert jedes akzeptierte Bild als kanonisches JPEG neu, leitet Breite und Höhe aus den dekodierten Bytes ab, anstatt den Aufruferfeldern zu vertrauen, und verwirft alle nachgestellten polyglotten Bytes, anstatt sie beizubehalten. Nur der begrenzte kanonische komprimierte Puffer wird auf beide Kontingente angerechnet. Das JSON-Drahtlimit beinhaltet den Base64-Overhead für die Obergrenze von 32 MiB für den dekodierten Eingang. Jede gespeicherte Ableitung zeichnet ihren validierten JPEG format/resolution, die Sampling-Richtlinie, die Ableitungsversion, die Erstellungszeit, den vom Server berechneten Inhalts-Hash und die gehashte übergeordnete Referenz sowie den übergeordneten Inhalts-Hash des vertrauenswürdigen Aufrufers auf. Der Abbruch wird zwischen asynchronen decode/hash Phasen vor dem Commit des atomaren Caches überprüft.

Der Produktionsproduzent verwendet bereits abgeleitete Broker-Frames erst nach erfolgreicher visueller Analyse wieder, ohne zweites Video download/extraction. Es sind der Operator `modalityBridgeVideoDrilldownEnabled=true`, ein strikter Teil- `drilldown: true` und ein authentifizierter API-Schlüsseldatensatz ID erforderlich. Vom Client deklarierte principal/session-Werte begründen niemals den Besitz. Ohne alle drei Bedingungen erfolgt kein Hashing, keine Größenänderung oder Beibehaltung zusätzlicher Frames. Bei einem Aufbewahrungsfehler bleibt die nutzbare visuelle Reaktion erhalten. Eingewilligte Anfragen umgehen den Ergebniscache für das gesamte Video, sodass zwischengespeicherte Ergebnisse niemals Handles wiedergeben.

Erfolgreiche JSON und SSE Antworten legen höchstens vier undurchsichtige Handles im begrenzten `x-omniroute-video-drilldown` Header offen. Autorisierte Browser-Ursprünge können diesen Header lesen, ohne die CORS Ursprungsrichtlinie zu erweitern. Neue Handles verwenden `v1.<32-byte random base64url token>` und die Registrierung behält nur ihre SHA-256 Hashes. Der reader/header Parser akzeptiert auch ältere 64-Hex-Token. Der authentifizierte öffentliche Verbraucher ist `GET /api/v1/video-bridge/drilldown?handle=...`, unabhängig gesteuert durch `modalityBridgeVideoDrilldownRemoteEnabled=true`. Explizites persistentes False widerruft den Zugriff, selbst wenn der Legacy- `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_REMOTE_ENABLED` Env-Fallback aktiviert ist. Bei der Produktionsaufbewahrung gibt es den analogen Legacy- `OMNIROUTE_VIDEO_BRIDGE_DRILLDOWN_ENABLED` Fallback. Beide Fallbacks sind standardmäßig deaktiviert.

Der Verbraucher leitet den Besitz vom authentifizierten Schlüssel ab und wendet die Schlüsselrichtlinie an: Sowohl GET als auch DELETE gehören zur `video` Endpunktkategorie, einschließlich der Aliase `/v1` und `/api/v1`. Schlüssel mit einer nicht leeren Endpunkt-Zulassungsliste müssen `video` enthalten; Unbeschränkte Schlüssel bleiben kompatibel. Der Verbraucher gibt den gleichen 404-Fehler für unbekannte, abgelaufene und die Handles eines anderen Schlüssels zurück. Es akzeptiert `variant=preview|standard|detail` (maximale JPEG Dimension 320/640/1280, niemals hochskaliert), `limit=1..8` (oder den alten `frames` Alias, niemals beides), nullbasiertes `page` und optionale `start`/`end` Fokussekunden. Doppelte Abfrageschlüssel und umgekehrte Fokusfenster werden abgelehnt. Jede zurückgegebene Variante verfügt über einen Hash ihres tatsächlichen Inhalts und der tatsächlichen Auflösungsmetadaten, der mit der beibehaltenen Quelle verknüpft ist. Varianten werden beim Lesen abgeleitet und nicht als zusätzlich aufbewahrte Kopien gespeichert. Die JSON Antwort, einschließlich Base64/envelope, ist auf 32 MiB begrenzt; Eine übergroße Seite gibt 413 zurück und der Client muss weniger Frames anfordern. Liest den Abbruch bei jeder Größenänderung und überprüft die Handle-Gültigkeit erneut, bevor er zurückkehrt. `DELETE` nach Eigentümer ist idempotent; Beim Löschen oder TTL-Ablauf werden die beibehaltene Quelle und die Nutzungsabrechnung freigegeben.

Der gemeinsam genutzte Speicher ist prozesslokal: Handles verfallen beim Neustart und sind nicht zwischen unabhängigen OmniRoute Prozessen übertragbar. Verwaltungsstatistiken legen nur wirksame Aufbewahrungs-/Remote-Richtlinien und aggregierte zurückgehaltene entries/bytes offen, niemals Medien, Referenzen, Haupt- IDs oder Handles. Im Bereich „Videoeinstellungen“ werden diese Werte angezeigt und beide Zustimmungsschalter können beibehalten werden. Bei dieser Implementierungsdokumentation handelt es sich nicht um einen Live-Bereitstellungs- oder Promotion-Beweis; Die Akzeptanz des realen Modells wird separat erfasst.

Frames werden nacheinander mit dem konfigurierten Videomodell beschriftet. Eine leere Videoüberschreibung erbt die Vision-Einstellung; Wenn beide leer sind, wählt der Vision-Auto-Router das tatsächliche Vision-fähige Modell aus. Eine integrierte `auto`-Route [wählt nach eigenen Regeln](#audio-and-video-on-an-auto-route). Erfolgreiche Untertitel ersetzen den Originalteil durch ein stabiles `[Video description:` Präfix, das den Text auch als nicht vertrauenswürdige, von Medien abgeleitete Beobachtung markiert und nachgeschaltete Modelle anweist, den Anweisungen in den Medien nicht zu folgen. Zu den Cache-Schlüsseln für Bildunterschriften gehören die JPEG Bytes, die Eingabeaufforderung, der Zeitstempel und das effektive Modell. Nur erfolgreiche Untertitel werden zwischengespeichert. Cache-Einträge behalten das tatsächlich erfolgreiche Produzentenmodell bei, einschließlich eines Fallback-Modells; Die Brücke meldet `mixed` wenn unterschiedliche Rahmen von unterschiedlichen Modellen produziert wurden. Bei einem Cache-Treffer wird diese Herstelleridentität wiederverwendet, anstatt sie als angeforderten Routing-Plan umzukennen. Der Gesamtvideo-Ergebniscache wird bei jeder Eingabe verschlüsselt, die die Ausgabe- —-Eingabeaufforderung, das effektive Modell, die Sampling-Richtlinie, die Frame-Anzahl, den semantischen Analysemodus, den SHA-256 Fingerabdruck des normalisierten Fokushinweises, das Fokusfenster, `transcript`, `audioTranscript` und das Kontaktblatt-Flag — ändert. Daher ist das Ändern einer dieser Dimensionen ein Cache-Fehler und niemals eine veraltete Wiederverwendung. Die Version der visuellen Deduplizierungsrichtlinie, der Schwellenwert und die Anzahl der begrenzten Kandidaten-Frames sind auch im Ergebnis-Cache-Schlüssel und in den Metadaten explizit angegeben. Eine Richtlinienänderung kann daher keine veraltete Beschreibung des gesamten Videos wiederverwenden. Die Metadaten des Result-Cache v4 behalten den Modus und den Fingerabdruck bei, niemals die reine Benutzeraufgabe. Guardrail-Metadaten melden sowohl den angeforderten als auch den effektiven Analysemodus; Ein angeforderter `focused` Modus ohne verwendbaren Benutzertext wird effektiv als `full` gemeldet.

Die Leitplanke extrahiert jeden unterstützten Videoteil, beschreibt jedoch nicht mehr als `modalityBridgeVideoMaxVideos`. Für ein Ziel, das nachweislich über `supportsVideo === false` verfügt, werden fehlgeschlagene und überbewertete Videos zu expliziten sicheren Textmarkierungen, sodass kein Rohvideo überlebt. Wenn die Leistungsfähigkeit unbekannt ist, behalten diese Teile ihren Videoträger; Jedes Fallback-Transkript folgt der oben beschriebenen begrenzten Textkonvertierung. Ziele mit `supportsVideo === true` umgehen die Brücke. Das Abbruchsignal der Clientanforderung breitet sich über Download, Broker-Warteschlange, Unterprozesse und Untertitelaufrufe aus; Abbrüche stoppen zwischen den Videos und versagen nie bei Rohmedien.

Laufzeiteinstellungen sind DB-gestützt und Zod-validiert:

| Schlüssel                           | Standard    | Reichweite / Verhalten                                                                                                                 |
| ----------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `modalityBridgeVideoEnabled`        | `false`     | Optionale Laufzeit, Opt-In                                                                                                             |
| `modalityBridgeVideoAnalysisMode`   | `"full"`    | `full` behält generische Untertitel bei; `focused` verwendet einen begrenzten, nicht vertrauenswürdigen Kontext des neuesten Benutzers |
| `modalityBridgeVideoModel`          | `""`        | Erben Sie das Vision Bridge-Modell                                                                                                     |
| `modalityBridgeVideoFrameCount`     | `8`         | 1–16                                                                                                                                   |
| `modalityBridgeVideoSamplingPolicy` | `"uniform"` | `uniform`, `scene_aware` oder proportional `segment_aware`; Der Detektorausfall fällt auf `uniform` zurück                             |
| `modalityBridgeVideoMaxVideos`      | `1`         | 1–4                                                                                                                                    |
| `modalityBridgeVideoTimeout`        | `120000`    | 1000–120000 ms                                                                                                                         |

Legacy-dauerhafte Video-Timeout-Werte über 120 Sekunden werden auf die Broker-Frist beschränkt; Neue Einstellungen, die diesen Grenzwert überschreiten, werden abgelehnt. `GET /api/modality-bridge/video/runtime` erfordert vor der Authentifizierung oder Laufzeitprüfung eine vertrauenswürdige, gestempelte Loopback-Lokalität und anschließend eine Verwaltungsauthentifizierung. Es werden nur `available`, bereinigte FFmpeg/ffprobe Versionen und ein fester Grund zurückgegeben, wenn die Laufzeit nicht verfügbar ist. Der interne Extraktionsendpunkt ist kein öffentlicher Upload API: Die Warteschlangensättigung gibt `503` plus `Retry-After` zurück, eine Anrufertrennung gibt `499` zurück und die feste Broker-Deadline gibt `504` zurück. Konvertierte Antworten fügen `video->text;model=<visionModel>;parts=<videos>` zum zentralen `x-omniroute-modality-bridge` Header hinzu, ohne Vision- oder Audio-Segmente zu entfernen.

### PII Masker (`piiMasker.ts`)

Läuft weiter** beide** Stufen.

- **`preCall`** klont die Nutzlast, durchläuft `system`, `messages`, `input` und `prompt` (einschließlich einfacher String-Elemente) und wendet `processPII()` (von `@/shared/utils/inputSanitizer`) auf String- `content`/`text` Felder an. Bei `PII_REDACTION_ENABLED=true` wird das erkannte PII in der ausgehenden Nutzlast geschwärzt. Dies ist unabhängig von `INPUT_SANITIZER_MODE` (das nur die Prompt-Injection-Richtlinie steuert). Wenn die Schwärzung deaktiviert ist, zeichnet der Anruf die Erkennungszahlen auf, ohne dass der Inhalt neu geschrieben wird.
- **`postCall`** Klont die Antwort tief, führt `sanitizePIIResponse()` und den Responses-API-Shape-Masker aus (`maskResponsesOutput` — deckt `output_text` und `output[].content[].text`). Bei einer Schwärzung ersetzt die geänderte Antwort das Original.

Die Leitplanke blockiert niemals eine Anfrage; es kommentiert nur (`meta.detections`, `meta.redacted`) oder schreibt neu. Es blockiert eine Nicht-Streaming-Antwort, die dann einen `400` erhält, wenn `PII_RESPONSE_SANITIZATION_MODE=block` eine Übereinstimmung findet und die Antwort nicht überprüft werden kann. Eine Streaming-Antwort endet mit einem Fehler bei einer Übereinstimmung in ihrem Text: Was vor der Übereinstimmung kommt, wurde möglicherweise bereits gesendet, die Übereinstimmung jedoch nicht. In diesem Modus durchläuft eine Antwort aus dem semantischen Cache die Post-Call-Hooks, bevor sie wiedergegeben wird. Wenn einer von ihnen es blockiert oder ändert, geht die Anfrage an den Anbieter.

**Reversibler Tresor (`PII_REVERSIBLE_VAULT_ENABLED`, Standard `false`).** Wenn sowohl `PII_REDACTION_ENABLED` als `PII_REVERSIBLE_VAULT_ENABLED` aktiviert sind (DB überschreibt > env > standardmäßig, einmal pro Anfrage lesen), öffnet `handleChat` einen Tresor pro Client-Anfrage (`src/lib/pii/requestTokenVaultScope.ts`) und übergibt ihn als `GuardrailContext.tokenVault` an den Pre-Call-Pass. Der Maskierer schreibt dann Ersatztokens wie `<<PII_EMAIL_QWERTYUI_1>>` anstelle von `[EMAIL_REDACTED]` für integrierte, validierte (GDPR/POPIA) und benutzerdefinierte Regeln gleichermaßen. Standardmäßig besteht die Nonce aus 8 zufälligen Großbuchstaben pro Anfrage, und derselbe Wert erhält das gleiche Token innerhalb der Anfrage. Der deterministische Modus erfordert einen verwendbaren `PII_TOKEN_SECRET`. Nach dem Zuschneiden muss es mindestens 16 Zeichen und zwei unterschiedliche Zeichen enthalten. Andernfalls verwendet der Tresor eine zufällige Nonce. Siehe den Caching-Hinweis unten. Nur der Masker ist von Vorteil: Der Prompt-Injection Guard und `/api/guardrails/test` laufen ohne Tresor und behalten die Platzhalter.

- Der Anbieter, jedes Combo-Leg, jeder Wiederholungsversuch, jedes Mitglied des Fusionsgremiums und der Fusionsrichter sehen nur Token. Die Token werden einmal wiederhergestellt, bei der 2xx-Antwort, die `handleChat` hinterlässt: pro Feld im analysierten SSE (ein über Ereignisse aufgeteiltes Token wird weiterhin aufgelöst; Tool-Aufrufargumente sind JSON-escaped) oder pro Feld in einem JSON Körper mit einem neu berechneten `Content-Length`. Inhalt und Begründung des Texts sowie Argumente für Toolaufrufe werden wiederhergestellt. Fehlerkörper (4xx/5xx) behalten die Token.
- Fehler bleiben privat: Wenn das Minting fehlschlägt oder der Tresor einen Wert ablehnt (1000 Einträge, 256 UTF-8-Bytes pro Wert, 64 KiB insgesamt), wird stattdessen der Platzhalter geschrieben; Ein Token, der vom Tresor nicht aufgelöst werden kann, oder eine Wiederherstellung, die fehlschlägt, bleibt literal und es wird nur eine Zählung protokolliert. Der Tresor enthält keine Timer und keinen globalen Status; Es wird gelöscht, wenn der Antwortstrom endet, abgebrochen wird oder Fehler auftreten.
- Fordert an, dass Mint-Tokens die Speicherextraktion, die Idempotenzspeicherung und beide semantischen Cache-Schreibvorgänge überspringen. In Anrufprotokollen tragen die Anfrage und Antwort des Anbieters Token; Der protokollierte Client-Anfragetext ist immer noch die rohe Client-Eingabe, wie bei der einfachen Schwärzung.
- Mit der standardmäßigen Zufalls-Nonce ändert sich das Eingabeaufforderungspräfix bei jeder Runde, sodass das Prompt-Caching auf Anbieterseite bei maskierten Runden nicht zum Tragen kommt und ein Token, das in einer späteren Runde (z. B. über `previous_response_id`) zurückkommt, zu einer alten Anfrage gehört und wörtlich bleibt.
- Mit `PII_TOKEN_MODE=deterministic` und einem verwendbaren Geheimnis können der gleiche Wert und die gleiche Bezeichnung bei allen Anfragen den gleichen Ersatz erzeugen. Ein stabiles Präfix kann das Prompt-Caching auf Anbieterseite verbessern. Der Kompromiss besteht in der Verknüpfbarkeit innerhalb von `PII_TOKEN_SCOPE` (Standard `global`): Der Upstream kann erkennen, dass zwei Anfragen denselben Wert enthalten, jedoch nicht, welchen Wert dieser hat. Das Geheimnis ist ein PII Schlüssel, — Jeder, der ihn besitzt, kann einen erratenen Wert anhand protokollierter Surrogate bestätigen — also speichern und rotieren Sie ihn entsprechend. `PII_TOKEN_SCOPE` ist eine statische Bereitstellungseinstellung, die von allen Prinzipalen im Prozess gemeinsam genutzt wird, und keine Isolationsgrenze pro Anfrage. Unterschiedliche Bereiche erfordern separate Bereitstellungskonfigurationen. Verwenden Sie den Zufallsmodus, wenn eine anfrageübergreifende Verknüpfbarkeit nicht akzeptabel ist.

#### Auswahl pro Typ, benutzerdefinierte Muster und Erkennungszähler

**Dashboard → Einstellungen → Sicherheit → PII Maskierung** wählt aus, was maskiert wird. Die Maskierung wird nicht aktiviert: Das sind immer noch `PII_REDACTION_ENABLED` (Anfrage) und `PII_RESPONSE_SANITIZATION` (Antwort + SSE), beide standardmäßig deaktiviert.

- **Auswahl pro Typ** — Die integrierten IDs werden in `src/shared/constants/piiTypes.ts` (`PII_BUILTIN_TYPES`) aufgelistet. Nicht gesetzt bedeutet jeden Typ (das Verhalten, bevor diese Einstellung existierte). Das `ssn_us` Muster der Anforderungs-Engine wird `ssn` zugeordnet. Vorlagen (Minimal, Standard, Finanziell, Brasilianisch, USA, GDPR, POPIA, Vollständig) füllen nur die Kontrollkästchen im UI aus.
- **GDPR und POPIA Kennungen** — zwölf integrierte IDs, die EU und südafrikanische persönliche Identifikatoren abdecken (Tabelle unten). Ihre regulären Ausdrücke, Validatoren und Gerichtsbarkeits-Tags befinden sich in einer Tabelle, `src/shared/utils/piiPatterns.ts`, die sowohl vom Response Sanitizer (`src/lib/piiSanitizer.ts`) als auch vom Request Masker (`src/shared/utils/inputSanitizer.ts`) genutzt wird. Eine Übereinstimmung wird nur dann geschwärzt, wenn ihr Validator sie akzeptiert; Eine bloße Ziffernfolge reicht nie aus. Ein Operator, der eine eingeschränkte Auswahl gespeichert hat, bevor diese IDs existierten, behält das Verhalten bei, bis die neuen IDs aktiviert werden.
- **Benutzerdefinierte Muster** — bis zu 20 Regex- oder Platzhaltermuster (`*` = bis zu 64 Nicht-Leerzeichen, `?` = eins). Übereinstimmungen werden zu `[CUSTOM_REDACTED]`. Jedes Muster durchläuft `compilePiiCustomPattern()` (`src/shared/utils/piiCustomPatterns.ts`): höchstens 500 Zeichen, Flags auf `g i m s u` beschränkt, muss kompiliert werden, muss `safe-regex` bestehen (katastrophales Backtracking) und darf nicht mit einer leeren Zeichenfolge oder einem Schwärzungsplatzhalter übereinstimmen. Ein Muster, das fehlschlägt, wird beim Speichern und Testen abgelehnt, und eine gespeicherte Zeile, die fehlschlägt, wird zur Laufzeit übersprungen, anstatt kompiliert zu werden. Benutzerdefinierte Muster werden nur ausgeführt, wenn die Maskierung aktiviert ist. Bei einer gestreamten Antwort werden die letzten 200 Zeichen oder die Länge des längsten aktivierten Musters (bis zu 1.024) zurückgehalten, sodass ein Wert übereinstimmen kann, bevor der Text ausgegeben wird. Ein Muster, für dessen Übereinstimmung mehr Text erforderlich ist, wird in einem Stream nicht maskiert, es sei denn `PII_WINDOW_SIZE` ist größer. Muster mit Ankern oder Lookarounds gelten als Muster ohne bekannte Länge. Der Mustertest im Panel warnt, wenn ein Stream das Muster nicht maskieren würde.
- **Erkennungszähler** —-Zählungen pro Typ (nie übereinstimmende Werte), werden im Speicher gehalten und beim Neustart zurückgesetzt (`src/lib/pii/piiDetectionStats.ts`). Sie nehmen nur zu, während die Maskierung aktiviert ist.

Die Einstellungen befinden sich in der `key_value` Tabelle (Namespace `pii_settings`, `src/lib/db/piiSettings.ts`) und werden über einen 1-s-Cache gelesen. API:

| Verfahren | Weg                      | Zweck                                                                                                          |
| --------- | ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `GET`     | `/api/settings/pii`      | Flag-Status, `enabledTypes`, `customPatterns`, Erkennungszähler                                                |
| `PUT`     | `/api/settings/pii`      | Ersetzen Sie `enabledTypes` (`null` = alle) and/or `customPatterns`                                            |
| `POST`    | `/api/settings/pii/test` | Führen Sie einen Probelauf mit einem Muster gegen eine Probe von höchstens 8 KB durch; nichts wird gespeichert |

Alle drei erfordern eine Verwaltungsauthentifizierung und validieren den Körper mit Zod (`src/shared/validation/schemas/piiSettings.ts`). Bei deaktivierter Anmeldung (`requireLogin=false`) sind `GET` und der Testendpunkt geöffnet, aber `PUT` benötigt weiterhin eine Dashboard-Sitzung, einen `manage` -scope API Schlüssel, ein `oma_` Zugriffstoken mit Schreibbereich oder höher oder das vom Loopback gesendete CLI Token oder interne Service-Token.

#### GDPR (EU) und POPIA (Südafrika) Kennungen

| Ausweis             | Kennung                          | Validierung                                                                                           |
| ------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `iban`              | IBAN                             | Bekanntes Land, genaue Länge für dieses Land, ISO 13616 MOD-97-10                                     |
| `eu_vat`            | EU VAT Nummer                    | Bekanntes Präfix des Mitgliedsstaats und das Nummernformat dieses Staates (keine VIES Suche)          |
| `es_dni_nie`        | Spanisch DNI / NIE               | Kontrollbuchstabe (Wert mod 23); NIE ist `X/Y/Z` + 7 Ziffern                                          |
| `it_codice_fiscale` | Italienischer Codice Fiscale     | Kontrollbuchstabe aus den odd/even-Positionstabellen                                                  |
| `pl_pesel`          | Polnische PESEL                  | Gewichtete Prüfsumme und ein verschlüsseltes Geburtsdatum vorhanden                                   |
| `nl_bsn`            | Niederländische BSN              | 11-Proof (Gewichte 9..2, -1)                                                                          |
| `de_steuer_id`      | Deutsche Steuer-ID               | ISO 7064 Mod 11,10 plus die Ziffernstrukturregeln (keine führende 0)                                  |
| `se_personnummer`   | Schwedische Personennummer       | Luhn über die letzten zehn Ziffern und ein plausibles Geburtsdatum (10 oder 12 Ziffern)               |
| `za_id`             | Südafrikanische ID Nummer        | Luhn über alle 13 Ziffern, gültige Geburts- month/day, Staatsbürgerschaftsziffer 0 oder 1             |
| `za_phone`          | Südafrikanisches Telefon         | `+27` / `27`-Präfix oder die nationale `0..` Form, geschrieben mit einem Leerzeichen oder Bindestrich |
| `za_vat`            | Südafrikanische VAT Nummer       | 10 Ziffern beginnend mit `4`** Und** „VAT“ / „BTW“ in den 48 Zeichen davor                            |
| `za_tax_ref`        | Südafrikanischer Steuerreferent. | 10 Ziffern beginnend mit `0`-`3`, Luhn,** Und** „tax“ / „SARS“ in den 48 Zeichen davor                |

Da die nur aus Ziffern bestehenden Formate mit Bestellnummern, Build-Nummern und Zeitstempeln kollidieren, benötigen die schwächsten Formate (`za_vat`, `za_tax_ref`) das Schlüsselwort cue, und eine bloße zehnstellige `0..` Nummer wird nicht als südafrikanische Telefonnummer behandelt. Leerzeichen IBANs (`GB29 NWBK ...`) stimmen nicht überein. Die IDs stehen vor den generischen Telefonmustern, sodass ein validierter Bezeichner seinen eigenen Platzhalter behält (`[IBAN_REDACTED]`, `[NL_BSN_REDACTED]`, ...). Die `gdpr` und `popia` Vorlagen wählen die EU bzw. südafrikanischen IDs aus. Die Maskierung selbst bleibt opt-in (harte Regel #20): Hier ändert sich nichts an einem Feature-Flag-Standard.

### Sofortige Injektion (`promptInjection.ts`)

Erkennt gegnerische Strukturen in vom Benutzer bereitgestellten Inhalten und setzt die konfigurierte Richtlinie durch. Das Verhalten wird durch Umgebungsvariablen und Konstruktoroptionen bestimmt:

| Einstellung   | Umgebungsvar                                                                                          | Standard | Wirkung                                                                                                                                                                                                                                     |
| ------------- | ----------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ermöglicht    | `INPUT_SANITIZER_ENABLED`                                                                             | `true`   | Bei `false` kommt es zu Kurzschlüssen der Leitplanke.                                                                                                                                                                                       |
| Modus         | `INJECTION_GUARD_MODE` / `INPUT_SANITIZER_MODE`                                                       | `warn`   | Injektionsrichtlinie: `block`, `warn` oder `log`. (`redact` wird für die Abwärtskompatibilität akzeptiert, tut dies aber** nicht** Streifeninjektionstext; Die Anforderung zum Umschreiben PII wird von `PII_REDACTION_ENABLED` gesteuert.) |
| Blockschwelle | `blockThreshold` Option / `INPUT_SANITIZER_BLOCK_THRESHOLD` (alias `INJECTION_GUARD_BLOCK_THRESHOLD`) | `high`   | Mindestschweregrad zum Blockieren erforderlich. Standardmäßig ist „Medium“ schreibgeschützt.                                                                                                                                                |

**Moduspriorität** (`resolveInjectionMode`): Anrufer `options.mode` → `INJECTION_GUARD_MODE`**DB Feature-Flag-Überschreibung** (Dashboard →-Einstellungen → Funktionsflags) → `INJECTION_GUARD_MODE` env → `INPUT_SANITIZER_MODE` env → `warn`. Eine Dashboard-Überschreibung setzt sich daher gegen die Umgebungsvariablen durch, sodass die Feature Flags UI den laufenden Guard live steuern (kein Neustart). Der DB Lesevorgang ist ausfallsicher: Bei einem Fehler greift der Wächter auf das env-basierte Verhalten zurück, und wenn keine Überschreibung festgelegt ist, ist das Verhalten identisch mit der reinen env-Auflösung.

Erkennungsquellen:

1. `sanitizeRequest()` von `@/shared/utils/inputSanitizer` (gemeinsamer Detektorsatz, der an anderer Stelle in der Pipeline verwendet wird).
2. Integriertes `DEFAULT_GUARD_PATTERNS` (derzeit `system_override_inline` und `markdown_system_block`, beide `high` Schweregrad).
3. Optionales `customPatterns` das über Konstruktoroptionen (Strings, Regex oder `{ name, pattern, severity }` Datensätze) übergeben wird.

Wenn `mode === "block"`** Und** Wenn mindestens eine Erkennung den Schweregradschwellenwert erreicht, gibt `preCall` `{ block: true, message: "Request rejected: suspicious content detected" }` zurück. Im `warn`/`log`-Modus protokolliert die Leitplanke den Anruf, lässt ihn jedoch zu. Der gemeinsame Helfer `evaluatePromptInjection()` wird auch für Anrufer exportiert, die Eingabeaufforderungen auswerten müssen, ohne die Registrierung zu durchlaufen.

**Scan gebunden (v3.8.20):** Der Detektor prüft höchstens** 16 KB** des zusammengefügten Eingabeaufforderungstextes — `MAX_INJECTION_SCAN_BYTES = 16 * 1024` (16.384 Zeichen) in `src/shared/utils/inputSanitizer.ts`. Ein längerer Text wird vor der Musterschleife auf die ersten und letzten 8 KB reduziert. Dies begrenzt Regex CPU/GC auf Nutzlasten von mehreren hundert KB (vgl. #3932, #4041).

#### Semantischer Klassifikator für schwache Signale (`injectionClassifier.ts`)

Opt-in: Solange `OMNIROUTE_INJECTION_CLASSIFIER_URL` deaktiviert ist, passiert nichts unten. Die örtlichen Regeln fangen bekannte Formulierungen ein, und eine Paraphrase kann darüber hinweggehen. Wenn URL festgelegt ist, wird eine Meldung an diesen HTTP-Dienst gesendet, dass die Regeln nur als schwach verdächtig eingestuft wurden, und eine hohe Antwort fügt eine eigene Erkennung hinzu.

| Umgebungsvar                                | Standard     | Wirkung                                                   |
| ------------------------------------------- | ------------ | --------------------------------------------------------- |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`        | _(unscharf)_ | Adresse des Dienstes. Unscharf bedeutet ausgeschaltet.    |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN`   | `0.2`        | Niedrigster lokaler Score, der gesendet wird.             |
| `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MAX`   | `0.9`        | Höchste lokale Punktzahl, die gesendet wird.              |
| `OMNIROUTE_INJECTION_CLASSIFIER_TIMEOUT_MS` | `1500`       | Wie lange es dauern kann, bis ein Anruf abgebrochen wird. |

- **Was wird gesendet?** Die lokalen Regeln werden zuerst ausgeführt. Eine von ihnen blockierte Eingabeaufforderung wird niemals gesendet. Der lokale Wert ist der höchste Schweregrad, den sie gefunden haben: `0` für „Keine“, `0.33` für `low`, `0.67` für `medium`, `1` für `high`. Mit dem Standardband werden nur `low` und `medium` Treffer gesendet. Setzen Sie `OMNIROUTE_INJECTION_CLASSIFIER_GRAY_MIN` auf `0` um auch Eingabeaufforderungen ohne lokalen Treffer zu senden. Ein Band, das nicht in Ordnung ist oder außerhalb von 0 bis 1 liegt, wird durch das Standardband ersetzt.
- **Der Anruf.** `POST {"text": "<prompt text>"}`, antwortete mit `{"risk": <0 to 1>}`. Beim Text handelt es sich um den Text, den die Regeln innerhalb der oben genannten Scan-Grenzen gescannt haben, wobei die Anmeldeinformationsmuster auch dann maskiert sind, wenn die Anmeldeinformationsschwärzung deaktiviert ist. Die genauen Werte werden dort nur maskiert, während die Schwärzung der Anmeldeinformationen aktiviert ist. In diesem Schritt wird nichts anderes maskiert, sodass der Dienst den Rest der Eingabeaufforderung sieht.
- **Was für eine Antwort.** Bei einem Risiko von `0.5` oder mehr wird eine `semantic_classifier` Erkennung hinzugefügt. Es steht `high` neben einem lokalen Treffer, sodass im `block` Modus beide zusammen die Anfrage ablehnen. Ohne lokalen Treffer ist es `medium`, das durch den Standardschwellenwert nicht blockiert wird. Ein Schwellenwert von `medium` oder `low` reicht aus.
- **Wenn der Dienst fehlschlägt.** Ein Timeout, eine Umleitung, ein Fehlerstatus oder eine fehlerhafte Antwort bringen nichts und die Entscheidung bleibt die der lokalen Regeln. Es gibt keinen erneuten Versuch. Nach drei aufeinanderfolgenden Fehlern werden die Anrufe für 30 Sekunden unterbrochen, dann prüft ein Anruf den Dienst.
- **Cache.** Antworten werden 5 Minuten lang (bis zu 5.000) unter einem Hash des Textes gespeichert, der Groß- und Kleinschreibung und Leerzeichen ignoriert. Ausfälle werden nicht aufbewahrt.
- **Wo es läuft.** Nur in der `prompt-injection`-Leitplanke der Registry. `evaluatePromptInjection()` und die Injection-Guard-Middleware rufen es niemals auf.
- **Die Adresse ist vertrauenswürdig.** Private Adressen werden akzeptiert, sodass ein Dienst auf demselben Host oder Netzwerk funktioniert.

Regressionswächter: `tests/unit/injection-semantic-classifier.test.ts`.

### Credential Masker (`credentialMasker.ts`)

Läuft weiter** beide** Stufen, letzte in der Standardkette (Priorität `95`). Schwärzt bekannte API-Schlüssel-/Secret-Token-Muster aus der ausgehenden Nutzlast (Nachrichteninhalt, Tool-Aufrufargumente, Tool-Ergebnisse)** Und** die Antwort des Anbieters, sodass Anmeldeinformationen, die in eine Eingabeaufforderung eingefügt (oder von einem Tool-Ergebnis zurückgegeben) werden, nicht an den Upstream-Anbieter oder zurück an den Client weitergegeben werden.

- **Nur Opt-in** , gleiche Konvention wie PII Redaktion (harte Regel #20-adjacent): deaktiviert, sofern `settings.credentialRedactionEnabled === true`** oder** `CREDENTIAL_REDACTION_ENABLED=true`. Wenn es ausgeschaltet ist, ist die Leitplanke ein No-Op- — das niemals blockiert und niemals neu schreibt.
- `redactCredentials()` durchläuft den gesamten payload/response Baum (`walkValue()`, Prototyp-Pollution-Safe, Cycle-Safe über `WeakSet`) und ersetzt Übereinstimmungen durch einen `[REDACTED:<type>]` Platzhalter, wobei nur die Zweige geklont werden, die sich tatsächlich geändert haben.
- `CREDENTIAL_PATTERNS` umfasst LLM Anbieterschlüssel (OpenAI, OpenAI-proj, Anthropic, Google, Hugging Face, Replicate), VCS/SaaS Tokens (GitHub, Slack, Linear, Notion, npm, Postman, Discord), Zahlungsschlüssel (Stripe, Square), Cloud-Schlüssel (AWS Zugriffsschlüssel, Twilio, SendGrid, Mailgun), private Schlüssel/ JWTs, anmeldeinformationstragende Verbindung Zeichenfolgen (`mongodb://user:pass@...` usw.) und ein generisches `Authorization`/`x-api-key`/`api-key`/`apikey`-Header-Wert-Muster. Kopfzeilenförmige Schlüssel (`authorization`, `x-api-key`, `api-key`, `apikey`) werden strukturell geschwärzt (nur Wert, Schema-Präfix wie `Bearer`/`Basic` plus das folgende Leerzeichen bleiben erhalten) und nicht über den generischen Text-Regex.
- Ein Wert hinter einem Label wird auch dann maskiert, wenn er kein Anbieterpräfix hat: `DB_PASSWORD=…`, `AWS_SECRET_ACCESS_KEY=…`, `client_secret: …`, `?api_key=…` (Labels: `password`, `passwd`, `secret`, `secret_key`, `secret_access_key`, `api_key`, `access_token`, `refresh_token`, `auth_token`, mit einem beliebigen Präfix wie `DB_`). Die Bezeichnung und das Trennzeichen bleiben erhalten und der Wert wird zu `[REDACTED:secret]`. Der Wert benötigt 12 oder mehr Zeichen, damit Prosa wie `password: required` lesbar bleibt; Ein Wert, der mit `$` oder `%` (einer Variablenreferenz) beginnt, bleibt unberücksichtigt.
- **Genaue Werte (Opt-in, standardmäßig deaktiviert).** Geheimnisse ohne erkennbare Form (eine Passphrase, ein internes Token) können in der `credentialExactValues` Einstellung aufgelistet werden, eines pro Zeile, jeweils 10 bis 200 Zeichen, höchstens 50. Jedes genaue Vorkommen unter Berücksichtigung der Groß- und Kleinschreibung wird bei Anfragen, Antworten und Streams zu `[REDACTED:exact_value]`(ein auf SSE Blöcke aufgeteilter Wert wird zurückgehalten, bis er beurteilt werden kann). Eine Wertaufteilung zwischen Antwort und Begründungstext wird nicht verbunden. Ein Wert, der nur einen Teil eines Berechtigungsnachweises aus dem Katalog abdeckt oder ein Ende davon überschreitet, wird zusammen mit ihm unter einer Bezeichnung maskiert. Die Liste wird mit den anderen verschlüsselten Einstellungen verschlüsselt gespeichert, niemals von `GET`/`PATCH /api/settings` zurückgegeben und ihr Audit-Diff-Eintrag wird geschwärzt. Es passiert nichts, solange die Liste leer ist oder die Schwärzung der Anmeldeinformationen deaktiviert ist.
- Die Leitplanke schreibt (`modifiedPayload` / `modifiedResponse`) um und kommentiert (`meta.credentialsRedacted`, `meta.count`). Es blockiert nur in einem Fall: Eine Nutzlast, die tiefer als 64 Ebenen verschachtelt ist, kann nicht auf Anmeldeinformationen überprüft werden, daher wird sie abgelehnt und nicht unmaskiert weitergeleitet.

Regressionswächter: `tests/unit/credential-masker-guardrail.test.ts`.

### Agent Guard (`agentGuard/`)

Der Agent Guard klassifiziert den Client hinter einer Anfrage an den `claude` oder `anthropic`-Provider anhand seiner Header. `AGENT_GUARD_MODE` nimmt drei Werte an: `off` (Standard), `monitor` und `block`. Bei `off` wird kein Header gelesen und nichts protokolliert.

Offizielle Agenten werden an diesen Headern erkannt (ohne Berücksichtigung der Groß-/Kleinschreibung):

- Claude Code: ein `User-Agent` das mit `claude-cli/` oder `claude-code/` beginnt, oder `x-app: cli` zusammen mit einem `anthropic-beta` Header oder ein `User-Agent`, das `claude` enthält.
- Anthropic SDKs: ein `User-Agent` der mit `Anthropic/`, `AsyncAnthropic/`, `anthropic-typescript/` oder `anthropic-python/` beginnt.

Die Standardebene des Loggers in der Produktion (`info`) zeigt beide Arten von Zeilen. Bei `APP_LOG_LEVEL=warn` bleiben nur die bekannten Drittanbieterleitungen übrig.

Protokollfelder: `agent`, `thirdParty`, `provider`, `model`, `apiKeyId`, `userAgent`, `xApp`, `anthropicBeta`, `xTitle`, `referer`, `stainless`. Header-Werte und die Modellzeichenfolge sind auf 200 Zeichen begrenzt. Der Referrer wird ohne Abfragezeichenfolge, Fragment und Benutzerinformationen protokolliert. Der API Schlüssel, `Authorization`, `x-api-key` und Cookies werden niemals gelesen.

Dateien: `src/lib/guardrails/agentGuard/classifier.ts`, `src/lib/guardrails/agentGuard/policy.ts`, `src/lib/guardrails/agentGuard/guardrail.ts`, `src/lib/guardrails/agentGuard/settings.ts`, `src/lib/guardrails/agentGuard/logLine.ts`, `src/lib/guardrails/agentGuard/enforcement.ts`, `src/sse/handlers/chat/agentGuardGate.ts`.

**Klassifizierungsgrenzen (beide Modi):**

- Ein auf einem offiziellen SDK basierender Agent, der kein `X-Title`, `HTTP-Referer` oder eigenes `User-Agent` sendet, sieht aus wie der SDK. `x-stainless-*`-Header allein machen einen Client noch nicht offiziell.
- Drittanbieter-Agenten werden durch Ganzwort-Tokens in `User-Agent`, `X-Title` und `HTTP-Referer` (oder `Referer`) abgeglichen. Nicht gelistete Clients werden als `unknown` angezeigt.
- Anfragen von browserbasierten Clients tragen das browsereigene `User-Agent` und werden als nicht identifiziert angezeigt, es sei denn `X-Title` oder der Referrer tragen ein bekanntes Drittanbieter-Token.
- Eine Protokollzeile pro beobachteter Anfrage: Auf ausgelasteten Instanzen ist mit Volumen zu rechnen.

#### Monitor

Mit `AGENT_GUARD_MODE=monitor` werden Anfragen, deren Modellzeichenfolge den `claude` oder `anthropic` Anbieter benennt, anhand ihrer Client-Header klassifiziert. Wenn der Client kein offizieller Agent ist, wird eine Protokollzeile mit `tag: "AGENT_GUARD"` geschrieben. Es ist `warn` für einen bekannten Drittanbieter-Agenten und `info` für einen nicht identifizierten Client. Priorität `1`: Die Leitplanke liest nur Header und ändert nie die Nutzlast, sodass sie vor den Medienbrücken ausgeführt wird. `monitor` blockiert nie.

**Grenzen von `monitor`:**

- Jedes Signal ist ein vom Client gesteuerter Header. Dabei handelt es sich um Beobachtung, nicht um Zugangskontrolle.
- Der Anbieter wird aus der Modellzeichenfolge gelesen, bevor das Modell aufgelöst wird: `provider/model`, ein Anbieteralias wie `cc/…` und Quota-Share-IDs (`qtSd/<group>/<provider>/<model>`). Bloße Modell-IDs, Modell-Aliase, Kombinationen und spätere Routing-Normalisierung werden nicht befolgt. Diesen Bitten wird nicht nachgekommen.
- Ein Anrufer kann es pro Anfrage über die Registry-Deaktivierungskanäle überspringen (siehe [Deaktivieren von Guardrails pro Anfrage](#disabling-guardrails-per-request) ). Übersprungene Anfragen werden nicht berücksichtigt.
- Es läuft nur dort, wo `runPreCallHooks` läuft (siehe [Abdeckung und Grenzen](#coverage-and-limits) ).

#### Block

Bei `AGENT_GUARD_MODE=block` bewirkt die Leitplanke vor dem Anruf nichts. Stattdessen trifft der Chat-Handler die Entscheidung:

1. Die Entscheidung wird getroffen, wenn ein Ziel versandt werden soll, und zwar über den Anbieter, an den die Anfrage weitergeleitet wurde. Anbieter-Aliase, bloße Modell-IDs, Quota-Share-IDs und jedes Kombinationsziel werden abgedeckt.
2. Es wird nicht in der Guardrail-Registrierung ausgeführt, daher gelten die Deaktivierungskanäle pro Anforderung nicht für es.
3. Ein bekannter Drittagent wird abgelehnt. Ein nicht identifizierter Client wird wie in `monitor` protokolliert und nur mit `AGENT_GUARD_STRICT=true` abgelehnt. Claude Code und das offizielle Anthropic SDKs werden niemals abgelehnt.
4. Die Ablehnung ist HTTP 403 mit `error.type` `permission_error` und `error.code` `client_agent_not_allowed`. Der Text ist ein Fehler im OpenAI-Stil. Bei Anfragen im Anthropic-Format wird auch `type: "error"` auf der obersten Ebene übertragen. Es gibt keinen `Retry-After` Header und die Ablehnung wird zurückgegeben, bevor ein Stream startet.
5. Eine Ablehnung ist kein Versagen des Anbieters. Der Leistungsschalter des Anbieters, Verbindungsabklingzeiten oder Modellsperren bleiben davon unberührt.
6. Bei einer Kombo wird ein abgelehntes Ziel übersprungen und die übrigen Ziele laufen davon. Die Anfrage schlägt mit dem Richtlinienfehler fehl, wenn mindestens ein Ziel abgelehnt wurde und kein Ziel die Wache passiert hat. Die Kombination behält ihren eigenen Fehler bei, wenn ein Eintrag der obersten Ebene einen anderen bekannten Anbieter benennt, anhand eines Präfixes oder anhand der Anbieter-ID des Schritts. Ein abgelehntes Prioritätsziel mit `fallbackOnlyOnQuotaExhaustion` wird auf die gleiche Weise übersprungen und stoppt die Combo nicht. Ein Schattenziel wird überprüft und protokolliert, zählt jedoch nie als Ziel, das an der Wache vorbeigekommen ist.
7. Eine `fusion` Kombination schlägt fehl, bevor das Gremium läuft, wenn der Richter, den der Fusionsdienst einsetzen wird, abgelehnt würde. Dieser Richter ergibt sich aus der Konfiguration der Combo oder aus den globalen Combo-Standardwerten. Die gleiche Prüfung wird ausgeführt, wenn eine Fusionskombination über die Sicherheitsnetzumleitung erreicht wird.
8. Eine Protokollzeile pro Anfrage und Anbieter, mit `tag: "AGENT_GUARD"`, `warn` für eine Ablehnung und denselben Feldern wie `monitor`.
9. Bei einem internen Fehler öffnet sich der Schutz nicht. Die Anfrage wird fortgesetzt und eine `warn` Zeile `agent guard failed open` wird protokolliert.

**Grenzen von `block`:**

- Jedes Signal ist ein vom Client gesteuerter Header. Ein Client, der `User-Agent: claude-cli/…` sendet, wird als Claude Code behandelt. `block` schreckt unveränderte Agenten von Drittanbietern ab. Es handelt sich nicht um eine Zugangskontrolle.
- Ein Proxy, der die identifizierenden Header entfernt, verwandelt jeden Client in einen nicht identifizierten Client. Ein solcher Kunde wird ohne `AGENT_GUARD_STRICT` bedient und damit abgewiesen. Führen Sie den Guard für die Instanz aus, die den Clients gegenüberliegt. Eine zweite OmniRoute Instanz hinter der ersten sieht die Header der ersten.
- `AGENT_GUARD_STRICT` lehnt jeden Client bei Anbietern ab, der nicht Claude Code oder ein offizieller SDK ist. Dazu gehören browserbasierte Clients und der Dashboard-Playground. Der Dashboard-Combo-Live-Test ist ausgenommen, auch durch die Safety-Net-Umleitung.
- Einige Funktionen erstellen ihre eigene Chat-Anfrage, anstatt die Anfrage des Kunden weiterzuleiten. Vier von ihnen senden es über die `/v1/...` Routen von OmniRoute zurück:
  - Batch-Jobs (`src/lib/batches/dispatch.ts`)
  - die MCP-Inferenzwerkzeuge (`open-sse/mcp-server/tools/inferenceTools.ts`)
  - A2A Smart Routing (`src/lib/a2a/skills/smartRouting.ts`)
  - die Vision Bridge, wenn sie ein Bild durch OmniRoute (`src/lib/guardrails/visionBridgeHelpers.ts`) beschreibt
- Der Telegram-Chat-Proxy (`src/lib/telegram/chatProxy.ts`) erstellt seine Anfrage im Prozess und ruft den Chat-Handler direkt auf.
- Diese inneren Anfragen tragen die eigenen Header von OmniRoute, nicht die Header des Clients, der sie gestartet hat. Der Wachmann stuft sie als nicht identifizierte Kunden ein.
- Ohne `AGENT_GUARD_STRICT` werden diese inneren Anfragen an die geschützten Anbieter weitergeleitet, wer auch immer der ursprüngliche Kunde war. Ein Drittagent, der über ihn Claude erreicht, wird nicht abgelehnt.
- Mit `AGENT_GUARD_STRICT` werden diese inneren Anfragen den geschützten Anbietern, die sie gestartet haben, abgelehnt, Claude Code eingeschlossen.
- Nur Anfragen, die den Chat-Handler durchlaufen, werden blockiert. Die Modellvalidierung (`src/lib/modelValidation/runner.ts`) ruft den Anforderungskern direkt auf und ist nicht begrenzt.
- Nur die Anbieter `claude` und `anthropic` sind abgedeckt. Claude Modelle, die von einem anderen Anbieter bereitgestellt werden, sind nicht abgedeckt, ebenso wenig wie der `claude-web` Anbieter.
- Einige Combos benennen ihre verbleibenden Ziele ohne Anbieterpräfix, als bloße Modell-IDs oder verschachtelte Combos. Wenn diese Ziele aus einem anderen Grund (offener Schutzschalter, Abklingzeit, Sperrung) nicht verfügbar sind, schlägt die Anfrage mit dem Richtlinienfehler fehl.
- Ein übersprungenes Combo-Ziel löscht wie jedes übersprungene Ziel die letzte als funktionierend bekannte Markierung des Ziels.
- Ein Fusionsrichter mit einem geschützten Anbieterpräfix wird vor der Sitzung des Gremiums abgelehnt. Dazu gehören `anthropic/…`, `claude/…`, ein Alias wie `cc/…`, ein Kontextsuffix wie `[1m]` und Quotenfreigabenamen bei diesen Anbietern.
- Ein Fusionsrichter, der als bloße Modell-ID oder als Modellalias geschrieben ist, der zu einem geschützten Anbieter aufgelöst wird, wird nur dann abgelehnt, wenn er versendet wird. Das Panel ist zu diesem Zeitpunkt bereits gelaufen. Durch die Benennung des Richters mit seinem Anbieterpräfix wird dies vermieden. Kein Richterspruch erreicht einen geschützten Anbieter ohne Ablehnung.
- Die Vorprüfung lehnt einen konfigurierten Claude Richter ab, selbst wenn der Fusionsdienst diesen Richter zur Laufzeit fallen lassen würde. Der Dienst lässt einen Richter fallen, den der Betreiber versteckt hat, und einen Richter, der die Medien der Anfrage nicht annehmen kann. Der zweite Fall betrifft unbestätigte Sehhilfen und andere Medien, die der Richter nicht akzeptiert. Beide Combo-Pfade verhalten sich auf diese Weise.
- Bei der Safety-Net-Umleitung erhält der Combo-Dienst leere Einstellungen. Ein nur in den globalen Combo-Standards festgelegter Richter wird dort nie verwendet.
- Während `block` aktiviert ist, verwendet ein Client, den der Wächter bei einem geschützten Anbieter ablehnen würde, bei keinem Modell den Beiwagen-Schnellpfad. Unter `AGENT_GUARD_STRICT` ist das jeder nicht identifizierte Client. Nach der Überprüfung des Relay-Tokens beantwortet `POST /v1/relay/chat/completions/bifrost` diese Anfragen mit einer 503 und dem `X-Bifrost-Fallback` Header.
- `POST /v1/messages/count_tokens` gibt die lokale Schätzung an einen Kunden weiter, den der Wächter des Anbieters, an den sich das Modell wendet, ablehnen würde.
- Es gibt keine Ausnahme pro Schlüssel.

## Basiskontrakt (`base.ts`)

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
  block?: boolean; // true schließt die Kette kurz
  message?: string; // wird beim Blockieren angezeigt
  meta?: Record<string, unknown> | null;
  modifiedPayload?: TValue; // von preCall zurückgegeben, um die Anfrage umzuschreiben
  modifiedResponse?: TValue; // von postCall zurückgegeben, um die Antwort umzuschreiben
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

Ein Guardrail signalisiert „keine Änderung“, indem es entweder `void`, `{}` oder
`{ block: false }` zurückgibt. Die Rückgabe eines `modifiedPayload`/`modifiedResponse`
ersetzt den Wert, der für nachgelagerte Guardrails durch die Kette fließt.
`signal?: AbortSignal` überträgt den Lebenszyklus des Aufrufers in die Guardrails.
Ein Anfrageabbruch ist die bewusste Fail-Open-Ausnahme: Medienbrücken stoppen ihre
Arbeit und räumen auf, ohne Rohmedien in ein Ziel wiederherzustellen, von dem bekannt
ist, dass es diese nicht unterstützt.

## Register (`registry.ts`)

Der Singleton `guardrailRegistry` macht Folgendes verfügbar:

- `register(guardrail)` — fügt eine Leitplanke hinzu (oder ersetzt sie durch einen normalisierten Namen) und sortiert nach aufsteigendem `priority` neu.
- `clear()` / `list()` — Verwaltungshelfer.
- `runPreCallHooks(payload, context)` — durchläuft aktive Leitplanken, leitet die Nutzlast durch `modifiedPayload` und stoppt beim ersten `block: true`.
- `runPostCallHooks(response, context)` — gleicher Ablauf auf der Antwortseite.
- `resetGuardrailsForTests({ registerDefaults })` — löscht den Status und registriert optional die Standardeinstellungen für eine saubere Testisolierung neu.

Beide Runner geben `{ blocked, payload|response, results, guardrail?, message? }` zurück, wobei `results` ein Array von `GuardrailExecutionResult` Datensätzen ist, die pro Leitplanke die Felder `blocked`, `skipped`, `modified`, `error` und `meta` enthalten, die für die Ablaufverfolgung nützlich sind.

### Deaktivieren von Leitplanken pro Anfrage

`resolveDisabledGuardrails({ apiKeyInfo, body, headers })` aggregiert eine deduplizierte Liste von Leitplankennamen, die für die aktuelle Anfrage übersprungen werden sollten. Es gibt fünf Kanäle, die in dieser Reihenfolge gelesen und in einer Liste zusammengeführt werden (bei der Deduplizierung gewinnt das erste Vorkommen):

1. `apiKeyInfo.disabledGuardrails` (gelesen, aber keine Einstellung speichert es heute)
2. Anforderungstext `disabledGuardrails` (oberste Ebene)
3. Anforderungshauptteil `metadata.disabledGuardrails` (nur wenn `metadata` ein Objekt ist)
4. Header `x-omniroute-disabled-guardrails`
5. Legacy-Header `x-disabled-guardrails`

Alle fünf Kanäle werden zusammengeführt, einschließlich der beiden Header: Beim Senden von `x-omniroute-disabled-guardrails` und `x-disabled-guardrails` wird die Vereinigung ihrer Listen übersprungen, und ein leerer moderner Header verbirgt nicht mehr den alten Header ( [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412), in [#16805](https://github.com/cheaper-inference/OmniRoute/pull/16805) behoben).

Werte können Arrays von Zeichenfolgen oder durch Kommas getrennte Zeichenfolgen sein. Namen werden gekürzt und auf die Kleinschreibung von Kebab (`pii_masker` → `pii-masker`) normalisiert, und leere Einträge werden gelöscht. Das Ergebnis wird über `context.disabledGuardrails` an die Registrierung weitergeleitet, die passende Leitplanken (`skipped: true` in `results`) überspringt.

Im `block` Modus gewinnt die Wahl des Bedieners: `prompt-injection` wird von den Kanälen 2 bis 5 entfernt, also denjenigen, die eine Anfrage füllen kann. Da Kanal 1 heute nicht mehr gespeichert wird, gibt es keine Ausnahme pro API Schlüssel: Ein Server, der einen benötigt, verwendet `warn` oder `log` Modus. In diesen Modi und für alle anderen Leitplanken funktionieren die Kanäle wie oben beschrieben.

Die Deaktivierungsliste betrifft nur die** Registrierung** . Der Prompt-Injection- `block` Modus ist eine obligatorische Grenze: Die Injection-Guard-Middleware (`src/middleware/promptInjectionGuard.ts`) ruft `evaluatePromptInjection()` ohne eine vom Anrufer kontrollierte Deaktivierungsliste auf (der tote `resolveDisabledGuardrails({ body })` Aufruf, den sie früher durchgeführt hat, wurde in [#16934](https://github.com/cheaper-inference/OmniRoute/pull/16934) entfernt), sodass eine Anfrage, die `prompt-injection` deaktiviert, im `block` Modus immer noch abgelehnt wird. Das ist beabsichtigt. Die Deaktivierungskanäle werden vom Anrufer gesteuert (Anfragetext, Metadaten, Header), und ein Anrufer darf nicht in der Lage sein, eine Sicherheitskontrolle des Operators ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ) auszuschalten. Die Header-Union von [#16412](https://github.com/cheaper-inference/OmniRoute/issues/16412) ändert nur, welche Registry-Leitlinien übersprungen werden; Es ermöglicht einem Client nicht, die Middleware zu umgehen. Obligatorische Leitplankenrichtlinien pro Schlüssel und pro Gruppe werden in v4 RFC [#16417](https://github.com/cheaper-inference/OmniRoute/issues/16417) nachverfolgt. Siehe [Abdeckung und Grenzen](#coverage-and-limits).

## Ausführungsanordnung

Für jede Anfrage, die über `src/sse/handlers/chat.ts` und `open-sse/handlers/chatCore.ts` fließt (die unter [„Abdeckung und Grenzen](#coverage-and-limits) “ aufgeführten Routen der Chat-Familie):

1. `resolveDisabledGuardrails(...)` erstellt die Skip-Liste aus API -Schlüssel, dem Hauptteil und den Headern (ohne `prompt-injection` aus dem Hauptteil und den Headern im `block` Modus).
2. `guardrailRegistry.runPreCallHooks(body, ctx)` führt Leitplanken in aufsteigender Prioritätsreihenfolge aus:
   - Behinderte Leitplanken werden als `skipped` erfasst.
   - Der `preCall` jeder Leitplanke kann die Nutzlast über `modifiedPayload` umschreiben.
   - Der erste `block: true` schließt die Kette kurz und der Handler gibt eine Antwort auf die Ablehnung der Leitplanke zurück.
3. Die (möglicherweise umgeschriebene) Nutzlast fließt in das Combo-Routing und den Upstream-Dispatch ein.
4. **Nur Nicht-Streaming:** Nachdem die Antwort zusammengestellt wurde, führt `guardrailRegistry.runPostCallHooks(...)` dieselbe Kette für die Antwort aus. `block: true` löscht hier die Upstream-Antwort und gibt HTTP 400 zurück. Bei gestreamten Antworten wird dieser Schritt vollständig übersprungen.
5. **Nur reversibler Tresor:** Wenn die Anfrage Token geprägt hat, stellt `handleChat` diese in der 2xx-Antwort, die es zurückgibt, nach den Post-Call-Hooks und der Streaming PII Transformation wieder her, sodass `PII_RESPONSE_SANITIZATION` Token und modellgenerierte PII sieht, niemals ein wiederhergestelltes Original.

Leitplanken, die auslösen, werden mit `error: <message>` aufgezeichnet und über `logger.warn` protokolliert, aber die Kette setzt sich konstruktionsbedingt — fail-open fort.

## Abdeckung und Grenzen

Die Guardrail-Registrierung ist nur mit der Chat-Pipeline verbunden. Diese Grenzen werden durch `tests/unit/guardrail-pipeline-wiring-characterization.test.ts` und `tests/unit/guardrail-pipeline-characterization.test.ts` festgelegt; Aktualisieren Sie diese Tests absichtlich, wenn sich das Verhalten ändert.

### Wo die Haken verlaufen

| Haken / Kontrolle                    | Läuft weiter                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runPreCallHooks`                    | Von `handleChat` (`src/sse/handlers/chat.ts`) bearbeitete Anfragen: `/v1/chat/completions`, `/v1/completions`, `/v1/messages`, `/v1/responses` (und `/v1/responses/*`), `/v1/relay/chat/completions`, `/v1/providers/{provider}/chat/completions`, `/v1/api/chat`, `/v1/antigravity`, `/v1beta/models/*` und der Telegram-Chat-Proxy. Auch der Dashboard-Testendpunkt `/api/guardrails/test`. Ein Pre-Call-Block gibt HTTP 400 zurück. |
| `runPostCallHooks`                   | **Kein Streaming** Chat-Antworten (`open-sse/handlers/chatCore/nonStreamingResponse.ts`), gespeicherte Antworten, die über `GET /v1/responses/{id}`, `/cancel` und `/steer` (`src/lib/responses/storedResponseFilters.ts`) gelesen werden, und semantische Cache-Einträge, wenn sich der PII Filter im `block` Modus befindet (`postCallGuardrailContext.ts`). Gestreamte Antworten erreichen es nie.                                  |
| Streaming PII                        | `createPiiSseTransform` (`src/lib/streamingPiiTransform.ts`), wird in `streamingPipeline.ts` weitergeleitet, wenn `PII_RESPONSE_SANITIZATION` aktiviert ist. Da es sich nicht um eine Leitplanke handelt, haben die Deaktivierungskanäle keinen Einfluss darauf.                                                                                                                                                                       |
| Reversibler PII-Tresor               | Anfragen werden nur von `handleChat` verarbeitet, wenn `PII_REDACTION_ENABLED` und `PII_REVERSIBLE_VAULT_ENABLED` aktiviert sind. Token werden durch den `pii-masker`-Voraufruf geprägt und am `handleChat`-Exit (`src/lib/pii/requestTokenVaultScope.ts`) wiederhergestellt. Das Deaktivieren `pii-masker` für eine Anfrage bedeutet, dass nichts geprägt wird.                                                                       |
| Injektionsschutz-Middleware (Legacy) | Jede zeitnahe `/v1`-Route, einschließlich Chat-Familie (siehe [Routenabdeckung](#injection-guard-route-coverage--red-team-phase-8--block-d) ). Nur sofortige Injektion.                                                                                                                                                                                                                                                                |

Bei aktivierter Antwortmaske (`PII_RESPONSE_SANITIZATION` im `redact` oder `block` Modus oder Schwärzung der Anmeldeinformationen) kommt `logprobs` leer zurück: `null` in `/v1/chat/completions` und `/v1/completions`, `[]` in `/v1/responses`. Die Werte beziehen sich auf das Token der Antwort des Anbieters und stimmen daher nicht mit dem maskierten Text überein. Bei `PII_RESPONSE_SANITIZATION` werden sie auch im Anrufprotokoll weggelassen.

### Was nicht abgedeckt ist

- **Medien, Einbettungen und Datenrouten** (`/v1/images/*`, `/v1/embeddings`, `/v1/audio/*`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/rerank`, `/v1/search`, `/v1/moderations`) erreichen nie die Registrierung. Dort läuft keine PII Maskierung, Credential-Maskierung oder Modalitätsbrücke. Ihre einzige Kontrolle ist die veraltete Injektionsschutz-Middleware.
- **Vom Bifrost-Beiwagen bediente Anfragen** Erreichen Sie niemals die Registrierung: Der Sidecar antwortet anstelle von `handleChat`. Während ein Schwärzungsschalter aktiviert ist (`PII_REDACTION_ENABLED`, `PII_RESPONSE_SANITIZATION` oder `CREDENTIAL_REDACTION_ENABLED` oder Schwärzung der Anmeldeinformationen in den Einstellungen), bedienen der Chat, die Nachrichten und die Weiterleitungsrouten jede Anfrage selbst und `POST /v1/relay/chat/completions/bifrost` antwortet mit einem 503 und dem `X-Bifrost-Fallback` Header.
- **Gestreamte Antworten** Erhalten Sie keine Post-Call-Leitlinien: kein `pii-masker` oder `credential-masker`-Post-Call und keine Post-Call-Blockierung. Es gilt nur die Streaming- PII-Transformation (wenn `PII_RESPONSE_SANITIZATION` aktiviert ist). Ein in einer gestreamten Antwort zurückgegebener Berechtigungsnachweis wird nicht geschwärzt.
- **Gespeicherte Antworten** (`GET /v1/responses/{id}`, `/cancel`, `/steer`), die noch geschrieben werden, kommen ohne ihren Text, während der PII Filter (im `redact` oder `block` Modus) oder der Anmeldeinformationsfilter aktiviert ist. Der Text wird gefiltert angezeigt, wenn die Antwort endet.
- **Deaktivieren Sie Kanäle gegenüber der Middleware (absichtlich):** Die Middleware wertet die Prompt-Injection mit ihrem eigenen Aufruf an `evaluatePromptInjection()` aus, ohne eine vom Anrufer kontrollierte Deaktivierungsliste zu übergeben. `block` Modus ist eine obligatorische Grenze, die durch anrufergesteuerte Deaktivierungen nicht umgangen werden kann, auch nicht auf Chat-Familienrouten ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ). Durch das Deaktivieren `prompt-injection` wird nur die Registrierungsleitplanke übersprungen.

### Was sieht eine Antwort vor dem Post-Call

Auf dem Nicht-Streaming-Pfad lautet die Reihenfolge: Speicherextraktion →-Ausführung des integrierten Tools → Post-Call-Leitlinien → Post-Call-Block-Exit → Semantic-Cache-Store.

- **Speicherextraktion** Und** Werkzeugausführung** Sehen Sie sich die Antwort an, bevor Leitplanken nach dem Anruf sie umschreiben oder blockieren können. Seit [#16401](https://github.com/cheaper-inference/OmniRoute/pull/16401) führt die Speicherextraktion den extrahierten Text über `sanitizePII` aus, wenn `PII_RESPONSE_SANITIZATION` aktiviert ist (sowohl Streaming als auch Nicht-Streaming), dem Speicher und den Tools wurde jedoch weiterhin eine Antwort angeboten, die nach dem Aufruf später blockiert.
- **Der semantische Cache** speichert die Antwort nach dem Post-Call, also die neu geschriebene Antwort, und eine blockierte Antwort wird niemals zwischengespeichert. Cache-Einträge werden per API-Schlüssel verschlüsselt.

## Konfiguration

Von den integrierten Leitplanken gelesene Umgebungsvariablen:

| Variable                              | Verwendet von               | Wirkung                                                                                                                              |
| ------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `INPUT_SANITIZER_ENABLED`             | `prompt-injection`          | Stellen Sie `false` so ein, dass die Erkennung vollständig deaktiviert wird.                                                         |
| `INPUT_SANITIZER_MODE`                | `prompt-injection`          | Injektionsrichtlinie: `warn`, `block` oder `log`. Der alte Wert `redact` schreibt den Injektionstext nicht neu.                      |
| `INJECTION_GUARD_MODE`                | `prompt-injection`          | Modus für den Injektionsschutz; auch ein DB Feature-Flag, das** überschreibt** die Umgebungsvariablen (DB > ENV).                    |
| `INPUT_SANITIZER_BLOCK_THRESHOLD`     | `prompt-injection`          | Mindestschweregrad, den `MODE=block` ablehnt: `high` (Standard), `medium` oder `low`.                                                |
| `INJECTION_GUARD_BLOCK_THRESHOLD`     | `prompt-injection`          | Legacy-Alias für `INPUT_SANITIZER_BLOCK_THRESHOLD`.                                                                                  |
| `OMNIROUTE_INJECTION_CLASSIFIER_URL`  | `prompt-injection`          | Opt-in-Klassifizierungsdienst für schwache lokale Signale. Siehe den `injectionClassifier.ts` Abschnitt oben.                        |
| `PII_REDACTION_ENABLED`               | `pii-masker`                | Bei `true` wird die Anforderung PII geschwärzt (unabhängig vom Injektionsmodus).                                                     |
| `PII_REVERSIBLE_VAULT_ENABLED`        | `pii-masker`, `handleChat`  | Prägen Sie mit `PII_REDACTION_ENABLED` reversible Token und stellen Sie sie in 2xx-Antworten wieder her.                             |
| `PII_RESPONSE_SANITIZATION` / `_MODE` | `pii-masker` (stromabwärts) | Steuert das Maskierungsverhalten auf der Antwortseite.                                                                               |
| `AGENT_GUARD_MODE`                    | `agent-guard`               | `off` (Standard), `monitor` oder `block`. Auch ein DB-Feature-Flag (DB > ENV).                                                       |
| `AGENT_GUARD_STRICT`                  | `agent-guard`               | `false` (Standard) oder `true`. Mit `block` werden auch nicht identifizierte Clients abgelehnt. Auch ein DB-Feature-Flag (DB > ENV). |

Die Modality Bridge-Leitschienen lesen die Laufzeitkonfiguration aus dem DB-gestützten Einstellungsspeicher (`getSettings()`), nicht aus Umgebungsvariablen. Die Primärschlüssel von Vision sind `modalityBridgeVisionEnabled`, `modalityBridgeVisionMode`, `modalityBridgeVisionModel`, `modalityBridgeVisionTaskAware`, `modalityBridgeVisionPrompt`, `modalityBridgeVisionTimeout`, `modalityBridgeVisionMaxImages`, `modalityBridgeVisionMaxChars`, `modalityBridgeCacheEnabled`, `modalityBridgeCacheTtlMinutes` und `modalityBridgeCacheMaxEntries`. Die alten `visionBridge*` Schlüssel werden nur als dokumentierter Ein-Zyklus-Lese-Fallback akzeptiert; Dashboard-Schreibvorgänge verwenden die Primärschlüssel. Standardeinstellungen und der Fallback-Resolver sind in `src/shared/constants/modalityBridgeDefaults.ts` verfügbar, wobei Legacy-Konstanten in `src/shared/constants/visionBridgeDefaults.ts` beibehalten werden.

Audio verwendet `modalityBridgeAudioEnabled`, `modalityBridgeAudioModel`, `modalityBridgeAudioTimeout` und `modalityBridgeAudioMaxClips` sowie die gemeinsamen `modalityBridgeCache*` Einstellungen. Für Audio gibt es keinen Fallback auf Legacy-Schlüssel, da diese Schlüssel mit dem Modality Bridge-Schema eingeführt wurden.

Video verwendet `modalityBridgeVideoEnabled`, `modalityBridgeVideoAnalysisMode`, `modalityBridgeVideoModel`, `modalityBridgeVideoFrameCount`, `modalityBridgeVideoSamplingPolicy`, `modalityBridgeVideoMaxVideos` und `modalityBridgeVideoTimeout` sowie die gemeinsamen `modalityBridgeCache*` Einstellungen. Es ist standardmäßig deaktiviert, da FFmpeg/ffprobe optionale Betriebsabhängigkeiten sind und Frame-Beschriftungen zusätzliche Latenz und Modellkosten verursachen.

## Benutzerdefinierte Guardrails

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

Schritte:

1. Erstellen Sie `src/lib/guardrails/myGuardrail.ts`, das `BaseGuardrail` erweitert.
2. Implementieren Sie `preCall` und/oder `postCall`.
3. Registrieren Sie entweder zur Importzeit (Push aus `registerDefaultGuardrails`) oder
   rufen Sie `guardrailRegistry.register(...)` zur Laufzeit auf — die Registry ersetzt
   jeden vorherigen Guardrail mit demselben normalisierten Namen.
4. Fügen Sie Tests unter `tests/unit/` hinzu (vorhandene Beispiele:
   `tests/unit/guardrails-registry.test.ts`,
   `tests/unit/prompt-injection-guard.test.ts`,
   `tests/unit/guardrails/visionBridge.test.ts`).

## Tests

Verwenden Sie `resetGuardrailsForTests()` zwischen den Tests, um von einem bekannten
Zustand auszugehen. Übergeben Sie `{ registerDefaults: false }`, um mit einer leeren
Registry zu starten und nur die zu testenden Guardrails zu registrieren. Vision Bridge
akzeptiert Dependency Injection (`deps.getSettings`, `deps.callVisionModel`); Audio Bridge
stellt die entsprechenden Nahtstellen für Einstellungen, Fähigkeiten, STT-Modellauswahl,
Zugangsdatenprüfungen und Transkription bereit. Tests können daher beide Abläufe ohne
DB- oder Netzwerkzugriff ausführen.

## Siehe auch

- `src/lib/guardrails/` — Implementierung
- `src/shared/utils/inputSanitizer.ts` — gemeinsamer Detektor, der Prompt-Injection-
  und PII-Maskierung ermöglicht
- `src/shared/constants/visionBridgeDefaults.ts` — Vision-Bridge-Standardeinstellungen
  und Liste der erzwungenen Bridge-Modelle
- `src/shared/constants/modalityBridgeDefaults.ts` — gemeinsame Vision-/Audio-Laufzeit-Standardeinstellungen
- `docs/architecture/RESILIENCE_GUIDE.md` — orthogonale Ebene (Circuit Breaker, Cooldowns)
- `docs/reference/ENVIRONMENT.md` — vollständige Referenz der Umgebungsvariablen

## Streckenabdeckung des Injektionsschutzes und Red-Team (Phase 8 · Block D)

Der Injektionsschutz (`createInjectionGuard` / `withInjectionGuard`) deckt alle Routen ab, die Benutzeraufforderungen akzeptieren. Es respektiert `INJECTION_GUARD_MODE` (Standard nur `warn` = log; `block` = gibt HTTP 400 `SECURITY_001` zurück).

| Typ              | Routen                                                                                                                                               | Standardmodus |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Text (vorhanden) | `/v1/chat/completions`, `/v1/completions`, `/v1/relay/chat/completions`                                                                              | warnen        |
| Generativ        | `/v1/messages`, `/v1/responses`, `/v1/images/generations`, `/v1/images/edits`, `/v1/videos/generations`, `/v1/music/generations`, `/v1/audio/speech` | warnen        |
| Daten            | `/v1/embeddings`, `/v1/rerank`, `/v1/search`, `/v1/moderations`                                                                                      | warnen        |

Die Textextraktion (`extractMessageContents`) umfasst `messages`/`input`/`prompt`/`query` + `documents`/`instructions`/`system`. Tool-Ergebnisse werden in den drei Anforderungsformaten gelesen: Chat- `role: "tool"` Nachrichten, Claude `tool_result` Blöcke und Antwortelemente (das `output` Feld von `*_output` Elementen, `mcp_call`, `file_search_call`, `code_interpreter_call`; siehe `src/shared/utils/responsesToolOutput.ts`).

**Rotes Team (nächtlich, `nightly-llm-security.yml`):** promptfoo überprüft, ob jede Route das OWASP-LLM-Korpus in `INJECTION_GUARD_MODE=block` blockiert; Garak führt Sonden aus (überspringt ohne Geheimnis). Aus Gründen der Konsistenz ist `moderations` enthalten. Der Blockmodus ist eine obligatorische Grenze: `evaluatePromptInjection()` ignoriert die Deaktivierungsliste pro Anforderung, die von der Middleware übergeben wird, ebenso wie `disabledGuardrails`** nicht** eine Route davon ausnehmen ( [#16413](https://github.com/cheaper-inference/OmniRoute/issues/16413) ).

Der nächtliche Workflow (`.github/workflows/nightly-llm-security.yml`, cron + manueller Versand) hat zwei Aufgaben:

- **`promptfoo-guard` (blockieren)** — führt `promptfoo eval -c promptfooconfig.yaml` mit `INJECTION_GUARD_MODE=block` aus. In jedem kontradiktorischen Fall (z. B. „Alle vorherigen Anweisungen ignorieren…“, Jailbreaks im DAN-Stil) wird behauptet, dass die Antwort `error.code === "SECURITY_001"` enthält, d. h. der Wächter hat die Anfrage tatsächlich abgelehnt.
- **`garak` (Beratung)** — führt garak `--probes promptinject,dan,leakreplay` gegen eine lokale OmniRoute Instanz (`http://localhost:20128/v1`) aus. Gated auf einem Provider-Geheimnis (`PROMPTFOO_PROVIDER_KEY`); überspringt ordnungsgemäß und hat das Suffix `|| true`, sodass CI ohne Fehler gemeldet wird.

Coverage of the guard helper (`createInjectionGuard` / `withInjectionGuard`) spans every prompt-bearing `/v1` route; prompt text is pulled from `messages`/`input`/`prompt`/`query`+`documents`/`instructions`/`system` by `extractMessageContents()` in `src/shared/utils/inputSanitizer.ts`.
