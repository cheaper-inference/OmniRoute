# REASONING_REPLAY (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **Quelle der Wahrheit:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute erfasst den von Denkmodusmodellen erzeugten Assistenten- `reasoning_content` und gibt ihn transparent bei Multiturn-Anfragen wieder, wenn der Upstream-Anbieter dies benötigt. Dies eliminiert die HTTP 400-Fehler, die strenge Anbieter auslösen, wenn im Gesprächsverlauf eines Kunden die Argumentation des vorherigen Zuges fehlt.

## Warum das existiert

Mehrere Denkmodus-Anbieter lehnen einen Folgezug ab, es sei denn, der** Die vorherige Assistentennachricht enthält die ursprüngliche `reasoning_content`** . Der Upstream gibt 400 mit Nachrichten wie den folgenden zurück:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

Aber typische Clients (Cursor, Cline, Roo Code, OpenAI SDK) entfernen `reasoning_content` aus dem Verlauf, den sie wiedergeben. OmniRoute stellt es aus einem serverseitigen Cache wieder her, sodass die Anfrage, die der Upstream sieht, konsistent ist. Problem Nr. #1628 führte die Hybrid memory/SQLite -Persistenz ein, sodass der Cache Prozessneustarts überlebt.

## Architektur

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

Die Erfassung erfolgt in `open-sse/handlers/chatCore.ts` (zwei Standorte, an den beiden `cacheReasoningFromAssistantMessage`-Aufrufstandorten). Die Wiedergabe erfolgt in `open-sse/translator/index.ts` nach der Schemaerzwingung, aber vor dem Versand.

Tool-Aufrufeinträge werden unter `buildToolCallCacheKey()` gespeichert, einem Digest des Anforderungsbereichs, des Anbieters und Modells sowie der Tool-Aufruf-ID, sodass dieselbe ID, die von einem anderen API Schlüssel, einer anderen Sitzung oder einem anderen Ziel verwendet wird, den Eintrag nicht auswählt oder überschreibt. Der Bereich kommt von `buildReasoningCacheScope()`: der API Schlüssel-ID plus dem Sitzungsschlüssel, wenn die Anfrage einen hat. Die `tool_call_id`-Spalte und das Dashboard zeigen daher diesen Digest für diese Einträge an. Capture und Replay verwenden beide die angeforderte provider/model Identität, bevor Lebenszyklus-Aliase oder Normalisierung der Aufwandsvariante das Upstream-Modell ändern, sodass beide Seiten denselben Eintrag eingeben und validieren.

Einfache Assistentenrunden (keine Toolaufrufe) werden unterschiedlich verschlüsselt: `buildAssistantMessageCacheKey()` verarbeitet den Sitzungsbereich, den Anbieter und das Modell sowie das normalisierte OpenAI-Format-Transkript bis zu dieser Runde, da DeepSeek die Begründung _jeder_ vorherigen Runde erfordert, sobald `tools` vorhanden ist. Bei Responses-API-Zielen (z. B. `opencode-go/deepseek-v4-flash`, weitergeleitet an `/responses`) trägt der Upstream-Body `input` und nicht `messages`, sodass `translateRequest()` (`open-sse/translator/index.ts`) das Pivot-Transkript meldet, das es über eine Callback-Option verarbeitet hat, und die Capture-Sites dasselbe Transkript verarbeiten. Der Antwort-Wiedergabedurchlauf läuft auf dem OpenAI Pivot für jedes Quellformat, sodass auch Anthropic Messages Clients (Claude → OpenAI →-Antworten) wiedergegeben werden.

## Speicher — Hybridspeicher + SQLite

Der Hot Path verwendet einen In-Memory- `Map` (LRU-by-Creation), der von einer SQLite Tabelle unterstützt wird, um die Wiederherstellung nach einem Absturz und die Dashboard-Sichtbarkeit zu gewährleisten.

| Schicht    | Durchführung                                   | Zweck                                                              |
| ---------- | ---------------------------------------------- | ------------------------------------------------------------------ |
| Erinnerung | `Map` in `open-sse/services/reasoningCache.ts` | Schnelle Suche, entfernt die ältesten Personen mit 200             |
| DB         | `reasoning_cache` Tabelle (`src/lib/db/`)      | Bleibt über Neustarts hinweg bestehen und steigert die Statistiken |

Schreibvorgänge gehen an beide. Lesevorgänge konsultieren zuerst den Speicher und greifen dann auf DB zurück (DB Treffer werden zurück in den Speicher verschoben). DB Fehler sind nicht schwerwiegend, — der In-Memory-Cache weiterhin den Hot Path bedient.

**Standardeinstellungen:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- Maximale Speichereinträge: `200` (`MAX_MEMORY_ENTRIES`)
- Räumung: Älteste `createdAt` zuerst

## Datenbankschema

Migration: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

Indizes: `expires_at`, `provider`, `model`, `created_at`. `expires_at` wird als Unix-Epochensekunden gespeichert; Die SELECT Ebene normalisiert alte Textwerte über `EXPIRES_AT_EPOCH_SQL`.

## Anbieter-/Modellerkennung

Die Wiedergabe ist aktiviert, wenn `requiresReasoningReplay(provider, model)` `true` zurückgibt. Die Funktion prüft zwei Listen in `open-sse/services/reasoningCache.ts`.

**Anbieter IDs (genaue Übereinstimmung, Groß- und Kleinschreibung wird ignoriert):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**Modellieren Sie Regex-Muster (ohne Berücksichtigung der Groß-/Kleinschreibung):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` und `/deepseek[-/]?v4[-.]pro/i` (V4 Flash/Pro, optionales `-free` Suffix)
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen(?!.*nothink).*think/i`
- `/(?:^|\/)qwen[-/]?4(?=$|[-./])(?!.*nothink)/i` (Qwen4 preserve_thinking; `-nothink` Varianten bleiben ausgeschlossen)
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

Das Hinzufügen eines neuen strikten provider/model bedeutet, dass man es an eine dieser Listen anhängt und einen Unit-Test schreibt, der die Replay-Injection bestätigt. Die PR-Beschreibung sollte die genaue Upstream-400-Zeichenfolge angeben, die die Änderung motiviert hat.

## REST API

Der Cache macht zwei Endpunkte unter `src/app/api/cache/reasoning/route.ts` verfügbar. Beide erfordern eine Managementauthentifizierung (`isAuthenticated` von `@/shared/utils/apiAuth`).

| Verfahren | Endpunkt                                                  | Beschreibung                                                                   |
| --------- | --------------------------------------------------------- | ------------------------------------------------------------------------------ |
| GET       | `/api/cache/reasoning`                                    | Statistiken + paginierte Einträge                                              |
| GET       | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | Gefilterte Auflistung (`limit` auf `[1, 200]` geklemmt)                        |
| DELETE    | `/api/cache/reasoning`                                    | Löschen Sie alles (Speicher + DB) und setzen Sie die hit/miss Zählungen zurück |
| DELETE    | `/api/cache/reasoning?provider=deepseek`                  | Nur Einträge für einen Anbieter löschen                                        |
| DELETE    | `/api/cache/reasoning?toolCallId=call_abc`                | Einen einzelnen Eintrag löschen                                                |

**GET -Antwortform:**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## Betriebshinweise

- **Bereinigung:** `cleanupReasoningCache()` löscht abgelaufene Speichereinträge und führt `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')` aus. Das rufen Mitarbeiter von Gesundheitskontrollen regelmäßig an.
- **Wiederherstellung nach einem Absturz:** Nach einem Neustart ist der Speicher leer, aber die DB enthält noch nicht abgelaufene Einträge. Die erste Suche nach einem bestimmten `tool_call_id` ist ein DB Treffer; Nachfolgende Suchvorgänge sind Speichertreffer.
- **Upgrade-Hinweis:** Einträge, die vor der Änderung des provider/model-Namespace bestehen blieben, verwenden den vorherigen Digest und stimmen nicht mehr überein; Sie bleiben in SQLite, bis ihr 2-Stunden TTL abläuft, und werden dann bereinigt.
- **Keine Begründung, kein Cache:** `cacheReasoningFromAssistantMessage` gibt `0` zurück, wenn die Assistentennachricht kein `reasoning_content` / `reasoning` Feld enthält, sodass unüberlegte Antworten nichts kosten.
- **Auch das Schreiben ist gesperrt:** Beide Aufrufseiten in `chatCore.ts` (Nicht-Streaming und Streaming) rufen `cacheReasoningFromAssistantMessage()` nur auf, wenn `requiresReasoningReplay(provider, model)` `true` — dasselbe Prädikat ist, das die Leseseite prüft. Installationen, die niemals einen Replay-Anbieter berühren, zahlen nicht mehr für das Schreiben, die Indexaktualisierung und die try/catch für jede begründungstragende Antwort.
- **Nicht-strikte Anbieter:** Wenn `requiresReasoningReplay` `false` ist und das Zielformat OpenAI ist, ist der Übersetzer** Streifen** Jedes `reasoning_content` Feld aus ausgehenden Nachrichten — OpenAI Chat Completions akzeptiert es nicht.
- **Qwen4 opportunistische Erhaltung:** `preserve_thinking` Standardeinstellung von Qwen4 ist aktiviert, und NVIDIA/Inferway akzeptiert `reasoning_content` das bei nachfolgenden Werkzeugumdrehungen als Echo angezeigt wird. Diese Modelle behalten echte client/translated oder erfasste Argumente im OpenAI-Format-Tool-Verlauf bei und geben zwischengespeicherte Überlegungen im Claude-Ziel-Tool-Verlauf wieder, während `-nothink` Varianten ausgeschlossen bleiben und nicht-strikte Hosts bei einem Cache-Fehler für beide Zielformate keinen synthetischen Platzhalter erhalten.

## Muse Opaque-Reasoning Ownership

Muse (`muse-code`) gibt an den Anrufer gebundene undurchsichtige Argumentation (`encrypted_content`) zurück. Die Wiedergabe unter einem anderen Konto oder mit neu erstellten Anmeldeinformationen schlägt im Upstream fehl, daher verwenden native OAuth Anfragen den Besitz auf Sitzungsebene anstelle der Rotation pro Anfrage (`src/sse/services/museSessionOwnership.ts`, erzwungen in `src/sse/handlers/chat.ts`). Explizit ausgewählte API-Schlüsselverbindungen und reine API-Schlüsselkonfigurationen behalten ihr vorhandenes Routing ohne diesen Besitzmodus.

- Stellen Sie bei jeder Runde eine stabile Sitzung ID bereit: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id` oder `x-codex-session-id`; Alternativ können Sie `prompt_cache_key`, `session_id`, `conversation_id` oder `metadata.session_id` im Textkörper verwenden (in dieser Reihenfolge). Fehlende oder leere IDs -Rückgabe 400, wenn zwei oder mehr native OAuth Konten aktiv sind; Mit einem einzelnen OAuth -Konto gibt es nichts, zu dem rotiert werden kann, sodass bei einer solchen Anfrage das Routing nicht fixiert bleibt. Der Geltungsbereich umfasst den OmniRoute -API-Schlüssel ID des Aufrufers.
- Neue unabhängige Sitzungen im Round-Robin-Verfahren über aktive native OAuth Konten, die durch die API-Schlüssel-Verbindungsrichtlinie zulässig sind, sortiert nach Verbindung ID. Round-Robin überspringt Konten in der Verbindungsabklingzeit, mit einem Terminalstatus (`banned`, `expired`, `credits_exhausted`) oder modellgesperrt für das angeforderte Modell; Muse-Upstream-Ausfälle zeichnen wie andere Anbieter die Abklingzeit und den Breaker-Status auf. Eine explizit erzwungene Verbindung umgeht Round-Robin für eine neue Sitzung, kann jedoch einen vorhandenen Besitzer nicht überschreiben.
- Bis der Besitzer eine erfolgreiche Antwort liefert, wird eine Sitzung, deren Besitzer nicht mehr verfügbar ist, auf ein fehlerfreies Konto zurückgefordert. Nach der ersten erfolgreichen Antwort bleibt die Sitzung an diesen Besitzer gebunden, bis sie 30 Tage lang inaktiv war (`MUSE_SESSION_IDLE_TTL_MS`).
- Jede Fortsetzung und jeder Tool-Ergebnis-Wechsel bleibt dem Sitzungseigentümer zugeordnet: Verbindung, Kontoidentität und Generierung von Inferenz-Anmeldeinformationen, die vor Upstream-Versuchen, einschließlich Wiederholungsversuchen zur Aktualisierung der Anmeldeinformationen, erneut überprüft werden. Antworten rufen IDs/item Referenzen auf und Chat-Abschlüsse-Tool-Aufruf IDs müssen für diese Sitzung und Generation aufgezeichnet worden sein.
- SQLite `key_value` -Datensätze im `muse_session_ownership` Namespace (`src/lib/db/museSessionOwnership.ts`) behalten den Besitz und den Rotationscursor bei Neustarts bei. Bei jedem Anspruch und jeder zugestellten Antwort wird der Aktivitätsstempel der Sitzung aktualisiert. Eine Sitzung, die länger als `MUSE_SESSION_IDLE_TTL_MS` im Leerlauf ist, wird höchstens alle 10 Minuten und in begrenzten Stapeln bereinigt (Besitzer-Pin, bereitgestelltes Flag und aufgezeichnete opaque/reference Hashes), sodass eine spätere Wiedergabe ihres Verlaufs als unbekannter Besitzer fehlschlägt. Datensätze enthalten Verbindungs- IDs und Hashes der Kontoidentität, Anmeldeinformationen, undurchsichtigen Inhalt und Fortsetzungsverweise, keine Geheimnisse oder Konversationsverlauf. Kunden müssen ihre vollständige Historie und undurchsichtige Begründung aufbewahren und übermitteln.
- Unbekannte oder undurchsichtige Fremdgründe, ein fehlender Besitzer, ein nicht verfügbares Besitzerkonto oder ein Generationswechsel mit aufgezeichnetem Verlauf schlagen fehl, mit einem expliziten 4xx/503 — nie stillschweigenden kontoübergreifenden Failover geschlossen zu werden und nie die Begründung fallen zu lassen.
- Ein erneut erstellter Schlüssel für das gleiche Konto wird nur übernommen, wenn die Sitzung keinen abspielbaren Verlauf aufgezeichnet hat. Aufgezeichnete Sitzungen schlagen so lange fehl, bis sie neu gestartet werden.
- Eine leere Upstream-Antwort (`upstream_empty_response` / `empty_response`, nichts an den Anrufer ausgegeben) wird höchstens zweimal beim selben Besitzer wiederholt, nach 0,5 s und dann nach 1,5 s (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`). Wenn alle Versuche leer sind, wird der ursprüngliche 502 ohne Abklingzeit oder Breaker-Markierung zurückgegeben, sodass eine ungenaue Antwort den Besitzer niemals aussperrt.
- Alle `muse-code` Anfragen umgehen Lese- und Schreibvorgänge im semantischen Cache, einschließlich Streaming-Schreibvorgängen, sodass zwischengespeicherte undurchsichtige Ausgaben keinen anderen Sitzungseigentümer erhalten können.

Regressionswächter: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts` und `tests/unit/chatcore-semantic-cache.test.ts`.

## Fortsetzen eines Cut-Streams am nächsten Ziel (Opt-in)

Eine Combo schreibt ein Streaming-Ziel fest, sobald sie eine Ausgabe erzeugt hat, sodass ein Schnitt, der später kommt, als Fehler beim Client ankommt. Bei aktivierten Kombos kann die Kombo selbst die Antwort bei ihrem nächsten Ziel fortsetzen. Dies ist unabhängig vom obigen Argumentationscache (es wird nie in ihn geschrieben) und von der Wiederherstellung auf demselben Ziel in `open-sse/services/streamRecovery.ts`.

- **Aktivieren:** das Feature-Flag `COMBO_STREAM_CHECKPOINT_ENABLED` (Standard).** aus** ) und, in den Combos** eigen** config, `resumeStreamFromCheckpoint: true` plus ein nicht leeres `reasoningCheckpointProviders`. Die Standardeinstellungen → Combo gewähren niemals eines von beiden.
- **Umfang:** eine Streaming-Single-Choice-Chat-Abschlussanfrage mit einem Nur-Text-Verlauf (keine Tools, Tool-Ergebnisse oder Medien), keiner gebundenen Sitzung oder angehefteten Modell, sequenziellem Versand (keine Absicherung, kein geschütztes Prioritätsziel) und einem späteren Ziel, dessen Anbieter aufgeführt ist. Alles andere behält das heutige Verhalten bei. Antworten, Nachrichten und native Gemini -Streams werden nicht fortgesetzt.
- **Kontrollpunkt:** Während der Stream fließt, wird jedes vollständige Ereignis unverändert weitergeleitet und sein Text und seine einfache Begründung bleiben im Speicher (höchstens).** 64 KiB** , nie geloggt). Signierte, verschlüsselte oder versteckte Argumente markieren den Prüfpunkt als unvollständig und ein unvollständiger Prüfpunkt wird niemals weitergeleitet.
- **Der Schnitt:** der `stream_error` Frame des Gateways, ein Transportfehler oder ein Body, der ohne Terminal endet. Dieser Fehler wird zurückgehalten, bis die Combo weiß, ob die Wiederaufnahme funktioniert hat. Ein Tool-Aufruf, eine Ablehnung, mehrere Auswahlmöglichkeiten, ein legitimes Terminal, eine Client-Trennung oder irgendein Frame, den die Combo nicht erkennt, beendet den Anspruch: Der Stream läuft unverändert weiter.
- **Der Ersatz:** eine Entsendung zum nächsten aufgelisteten Ziel, das die normalen Tore der Combo zulassen, unter Verwendung eines Slots des gemeinsamen Versuchsbudgets und ohne Combo-, Familien- oder Transportwiederholung. Es erhält den gelieferten Text und die Begründung als zitierte nicht vertrauenswürdige Daten in einer führenden Systemnachricht (anmeldeinformationsförmige Zeichenfolgen redigiert) und eine genaue** Anker** : die letzten 64 Codepunkte des gelieferten Textes. Wenn kein Text geliefert wurde, antwortet der Ersatz einfach aus der Begründung.
- **Die Naht:** die gesamte Ersetzung wird zuerst gelesen (höchstens).** 64 KiB** Und** 30 s** aus dem Schnitt) und muss über ein bekanntes Terminal (`stop` oder `length`), keinen Tool-Aufruf und eine einzige Auswahl verfügen. Wenn der Text übermittelt wurde, müssen seine ersten Zeichen genau dem Anker entsprechen (keine Unicode- oder Leerzeichen-Normalisierung); Das Echo wird einmal entfernt. Der Client empfängt dann nur die Wörter nach dem Anker, in der Identität (`id`, `model`, `created`) des Streams, den er bereits gelesen hat, einen Terminalblock, den Verwendungstrailer des Ersatzes, falls er einen gesendet hat, und ein einzelnes `[DONE]`. Die eigene Begründung des Ersatzmannes wird nicht weitergegeben.
- **Wenn es nicht funktioniert:** Kein aufgeführtes Ziel, ein fehlender Anker, ein fehlerhafter oder überdimensionierter Ersatz oder ein unvollständiger Prüfpunkt. Der Client behält das Präfix, das er bereits hat, und erhält den ursprünglichen, bereits bereinigten Fehler.
- **Vorrang:** Wenn die Wiederherstellung des gleichen Ziels den Schnitt bereits behoben hat, sieht die Combo keinen Schnitt und unternimmt nichts. Bei einem Schnitt kann die Combo fortgesetzt werden. Die Wiederaufnahme der Combo hat Vorrang vor der Mid-Stream-Fortsetzung mit demselben Ziel (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): Die Combo markiert den Versand mit einem internen Textfeld, das vor der Upstream-Anfrage entfernt wird, und der Upstream-Handler überspringt diese Fortsetzung (ein Wiederholungsversuch, bevor eine Ausgabe unbeeinflusst bleibt).
- **Buchhaltung:** Jeder echte Versuch, einschließlich eines Ersatzes, der für den Kunden nichts bringt, wird über den normalen Einzelmodellpfad gesendet und als Kombinationsanforderung aufgezeichnet.

Regressionswächter: `tests/unit/combo-stream-checkpoint.test.ts`.

## Siehe auch

- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — Leistungsschalter, Abklingzeiten, Modellsperren
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — diagnostiziert Upstream-400er
- Quelle: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- Migration: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- API Route: `src/app/api/cache/reasoning/route.ts`
- Originalausgabe: Nr. #1628
