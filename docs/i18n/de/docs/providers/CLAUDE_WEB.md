# Providers — Claude Web (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` sendet Chatanfragen im OpenAI-Format über eine authentifizierte `claude.ai` Browsersitzung. Der Executor normalisiert das bereitgestellte Cookie, löst eine authentifizierte Organisation auf, bereitet den Konversationsstatus vor, wählt einen Direkt- oder Browsertransport aus und übersetzt die Upstream SSE Antwort streng. Die Orchestrierung erfolgt in `open-sse/executors/claude-web.ts:320`.

> **Neu bei Web-Cookie-Anbietern?**
>
> Lesen**`docs/getting-started/WEB-COOKIE-GUIDE.md`** Informieren Sie sich über den allgemeinen Einrichtungsprozess, Anleitungen zur Authentifizierung, Einschränkungen und Fehlerbehebung, bevor Sie dieser anbieterspezifischen Anleitung folgen.

### Modellkatalog

Die Anbieterregistrierung stellt genau diese vier statischen Modelle IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`) bereit:

| Modell ID                | Anzeigename             |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (Web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (Web)  |
| `claude-sonnet-5`        | Claude Sonett 5 (Web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (Web)     |

Jedes andere ID Modell wird mit einer 400 abgelehnt, bevor etwas an `claude.ai` gesendet wird.

> **Auslaufmodell:** `claude-sonnet-4-6` wird vom kostenlosen claude.ai-Picker nicht mehr angeboten (es wurde in der Erfassung vom 07.12.2026 als nicht mehr verfügbar aufgeführt und am 15.12.2026 entfernt), daher ist es nicht in der Registrierung. An `cw/claude-sonnet-4-6` gepinnte Anfragen geben jetzt 400 zurück; Verwenden Sie stattdessen ein aufgelistetes Modell (`claude-haiku-5-5` ist die Standardeinstellung).

Die dynamische Modellerkennung ist für diesen Anbieter nicht implementiert. Die obige Liste ist der Laufzeitkatalog.

> [!WARNING]
> **Claude Web ist eine Möglichkeit für kostenlose claude.ai-Benutzer, Claude zu erreichen, nicht eine Möglichkeit für kostenpflichtige Benutzer.** Ein kostenpflichtiges Konto, das es nutzt, wird höchstwahrscheinlich wegen Verstoßes gegen die Nutzungsbedingungen dauerhaft gesperrt. Aus diesem Grund enthält die Modellliste dieses Anbieters nur die Modelle, die ein kostenloser Account nutzen kann, sowie Opus 3, das Claude Code nicht anbietet.** Bezahlten Benutzern wird dringend empfohlen, stattdessen Claude Code oder Anthropic API zu verwenden** , es sei denn, sie benötigen Opus 3.

### Anmeldeinformationen und Organisationsauflösung

Geben Sie entweder den vollständigen `claude.ai` -Cookie-Header oder einen bloßen Sitzungswert an. Bloße Werte werden auf `sessionKey` normalisiert; Andere Cookies bleiben erhalten, sofern sie bereitgestellt werden. Der Executor akzeptiert das Cookie über `cookie` oder `apiKey` und liest optionale `deviceId` und `orgId` -Werte aus den Verbindungsdaten (`open-sse/executors/claude-web.ts:72`).

Wenn `orgId` nicht vorhanden ist, ruft der Executor `GET https://claude.ai/api/organizations` auf und verwendet die erste Organisation, die von der authentifizierten Claude Websitzung (`open-sse/executors/claude-web.ts:141`) zurückgegeben wird. Es schlägt fehl, wenn keine gültige Organisation zurückgegeben wird, meldet abgelehnte Sitzungsautorisierung als 401 und unterscheidet eine Cloudflare Herausforderung von einem Authentifizierungsfehler.

### Konversationsoperationen

Das optionale `claude_web` -Objekt der obersten Ebene ist streng. Unbekannte Felder werden abgelehnt. Seine akzeptierten Felder sind in `open-sse/executors/claude-web/session.ts:50` definiert:

| Feld                  | Bedeutung                                                                        |
| --------------------- | -------------------------------------------------------------------------------- |
| `operation`           | `completion` standardmäßig; Verwenden Sie `retry` für einen Wiederholungsversuch |
| `conversation_id`     | Explizites UUID für eine bestehende Konversation                                 |
| `parent_message_uuid` | Explizites UUID für die Nachricht des Elternassistenten                          |
| `timezone`            | Gültiger IANA -Zeitzonenname                                                     |
| `locale`              | Strukturell gültiges Gebietsschema                                               |
| `tool_states`         | Optionales Konto-Tool-State-Array, begrenzt auf 128 Einträge                     |

Vorbereitete Anfragen verwenden einen von zwei Upstream-Endpunkten (`open-sse/executors/claude-web.ts:203`):

- Ein neuer oder nachfolgender Turn postet auf `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Ein erneuter Versuch, Beiträge an `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion` zu senden.

Eine neue Runde beinhaltet `create_conversation_params`. Ein zwischengespeichertes oder explizit verknüpftes Follow-up enthält `parent_message_uuid` und lässt `create_conversation_params` aus. Für einen erneuten Versuch sind sowohl der Konversations- als auch der Status der übergeordneten Nachricht erforderlich und es wird keine Eingabeaufforderung (`open-sse/executors/claude-web/session.ts:254`) gesendet. Neue Konversationen öffnen das authentifizierte UI unter `/new`; Zwischengespeicherte oder explizit verlinkte Follow-ups öffnen die genaue Konversationsseite (`open-sse/executors/claude-web/session.ts:324`).

Der Konversationsstatus ist ein In-Memory-Cache, der durch einen SHA-256 -Kontobereich und das kanonische Anrufertranskript verschlüsselt wird. Einträge verfallen nach 30 Minuten und der Cache ist auf 5.000 Einträge (`open-sse/executors/claude-web/session.ts:12`) begrenzt. Der Status wird erst festgeschrieben, nachdem der strikte Stream-Parser `message_stop` beobachtet hat. Der Prozess wird neu gestartet. Verwerfen Sie ihn. Bei einem Cache-Fehler wird eine Anfrage mit mehreren Nachrichten in einer einzigen Wiederherstellungsaufforderung serialisiert, anstatt frühere Nachrichten stillschweigend zu löschen.

Gebietsschema und Zeitzone verwenden diese Priorität: `claude_web` Wert, Verbindungswert, Laufzeitwert anfordern, dann `en-US` für Gebietsschema oder `UTC` für Zeitzone (`open-sse/executors/claude-web/session.ts:218`).

### Tools und Nutzlasten anfordern

Direkte Anfragen transformieren nur strukturell gültige OpenAI -Funktionstools, die vom Aufrufer bereitgestellt werden. Es gibt keine fabrizierte statische Standard-Werkzeugliste (`open-sse/executors/claude-web/payload.ts:102`).

Browseranfragen erfassen stattdessen die authentifizierte UI Anfrage und behalten ihre Kontotools, Toolstatus und personalisierten Stile bei. Vorbereitete Konversations-, Modell-, Begründungs-, Eingabeaufforderungs- und Nachrichten UUID Felder überschreiben weiterhin die erfasste Anfrage (`open-sse/executors/claude-web/browserTransport.ts:175`). Browservorlagen werden durch einen Hash aus Konto, Organisation, Cookie, Gebietsschema und Zeitzone festgelegt und laufen nach 30 Minuten ab (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Wenn eine direkte Anfrage keine Anrufertools hat, kann sie diese bereichsbezogene Vorlage wiederverwenden; Explizite Aufrufer-Tools haben Vorrang (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transportauswahl

Der Standardpfad ist `sendClaudeWebDirect()`, der `tlsFetchClaude()` mit dem konfigurierten Chrome 146-Profil und dem bereitgestellten Cookie (`open-sse/services/claudeTlsClient.ts:23`) aufruft. Es wird kein Solver gestartet und kein Ersatz-Cookie erstellt.

Legen Sie `WEB_COOKIE_USE_BROWSER` auf `1`, `true` oder `on` um den kontobezogenen Browseradapter zum primären Transport zu machen. Legen Sie `OMNIROUTE_BROWSER_POOL` auf einen der gleichen Werte fest, damit eine erkannte Cloudflare 403-Herausforderung vom direkten Transport zum Browser-Adapter (`open-sse/executors/claude-web.ts:195`) zurückgreifen kann. Andere HTTP Fehler lösen diesen Fallback nicht aus.

Der Browseradapter speichert Cookies im selben gepoolten Playwright Kontext, verwendet den oben beschriebenen bereichsbezogenen Hash-Schlüssel und sendet die Vervollständigung aus diesem Kontext (`open-sse/executors/claude-web/browserTransport.ts:444`). Es exportiert niemals ein vom Browser gelöstes Cookie in den direkten TLS Client. Browser-Wiederholungsversuche erfordern eine nicht abgelaufene UI Vorlage, die an denselben tatsächlichen Playwright Kontext (`open-sse/executors/claude-web/browserTransport.ts:467`) gebunden ist. Browser-Antwortlesevorgänge werden inkrementell auf der authentifizierten Seite ausgeführt, berücksichtigen die Stornierung der Anfrage und brechen den Upstream-Body ab, sobald er 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`) überschreitet.

Der Ausführende gibt eine redigierte Prüfprojektion an den gemeinsam genutzten Anforderungslogger zurück: Organisation, Konversation und Nachricht UUIDs, Eingabeaufforderungstext, Tooldefinitionen, Cookies und Gerätekennungen sind ausgeschlossen (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transportausnahmen geben außerdem einen generischen Verbindungsfehler anstelle der ausgegebenen Nachricht zurück.

### SSE -Verhalten

`createClaudeWebResponse()` verarbeitet LF oder CRLF Rahmen und mehrzeilige `data:` Felder. Es ordnet Textdeltas `content` zu, Denkdeltas `reasoning_content` und bekannte Metadatenereignisse der `claude_web` -Antworterweiterung. Jedes Metadatenereignis wird über seine eigene Feldzulassungsliste (`open-sse/executors/claude-web/stream.ts:37`) projiziert. Die Konversations-, Parent-Message-, Assistant-Message- und Vorgangsmetadaten werden auch in `X-OmniRoute-Claude-Web-*` -Headern (`open-sse/executors/claude-web/stream.ts:364`) zurückgegeben.

Der Parser schlägt bei fehlerhaftem JSON, Upstream- `error` Ereignissen, unbekannten Ereignistypen, ungültiger Reihenfolge, nicht übereinstimmenden Inhaltsblöcken oder EOF vor `message_stop` fehl. Die Streaming-Ausgabe gibt einen Finish-Chunk und einen `[DONE]` aus; Die gepufferte Ausgabe verwendet denselben Parser. Der Parser behandelt `message_stop` sofort als Terminal, löscht nachfolgende Upstream-Daten und gibt die Downstream-Löschung an den Upstream-Leser (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`) weiter. Unterminierte SSE Linien und akkumulierte Ereignisse sind auf 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`) begrenzt.

### Dateien

| Datei                                                    | Zweck                                    |
| -------------------------------------------------------- | ---------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statische Anbietermodellregistrierung    |
| `open-sse/executors/claude-web.ts`                       | Executor-Orchestrierung                  |
| `open-sse/executors/claude-web/payload.ts`               | Nutzlast- und Werkzeugtransformation     |
| `open-sse/executors/claude-web/session.ts`               | Zustands- und Transkript-Cache umwandeln |
| `open-sse/executors/claude-web/transport.ts`             | Direkttransportadapter                   |
| `open-sse/executors/claude-web/browserTransport.ts`      | Kontobezogener Browseradapter            |
| `open-sse/executors/claude-web/stream.ts`                | Strenge SSE -Übersetzung                 |
| `open-sse/services/claudeTlsClient.ts`                   | Einheimischer TLS Transport              |
| `open-sse/services/browserPool.ts`                       | Gepoolte Playwright -Kontexte            |

### Testen

Führen Sie die deterministische Claude Websuite ohne echte Anmeldeinformationen aus:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Die Playwright-abhängigen Fälle in `tests/unit/claude-web-auto-refresh.test.ts` werden explizit übersprungen. Dieses Repository definiert derzeit kein zertifiziertes Claude Web-Live-Testskript, daher sind diese übersprungenen Fälle nicht laufzeitsicher.

### Aufstellen

1. Starten Sie OmniRoute mit `npm run dev` oder einer erstellten Installation.
2. Öffnen Sie das Dashboard → Providers → Provider hinzufügen.
3. Wählen Sie die Kategorie Web-Cookie und Claude Web.
4. Fügen Sie den vollständigen Cookie-Header ein, der aus einer authentifizierten `claude.ai` Anfrage kopiert wurde.
