# OmniRoute MCP Server Documentation (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/MCP-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/MCP-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/MCP-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/MCP-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/MCP-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/MCP-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/MCP-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/MCP-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/MCP-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/MCP-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/MCP-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/MCP-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/MCP-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/MCP-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/MCP-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/MCP-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/MCP-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/MCP-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/MCP-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/MCP-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/MCP-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/MCP-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/MCP-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/MCP-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/MCP-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/MCP-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/MCP-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/MCP-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/MCP-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/MCP-SERVER.md) · 🇲🇲 [my](../../../my/docs/frameworks/MCP-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/MCP-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/MCP-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/MCP-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/MCP-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/MCP-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/MCP-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/MCP-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/MCP-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/MCP-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/MCP-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/MCP-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/MCP-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/MCP-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/MCP-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/MCP-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/MCP-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/MCP-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/MCP-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/MCP-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/MCP-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/MCP-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/MCP-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/MCP-SERVER.md)

---

> Model-Context-Protocol-Server mit 129 Tools für Routing-, Cache-, Komprimierungs-, Speicher-, Skill-, Proxy-, Pool-, Radar- und Kontextquellenoperationen.
>
> Quelle der Wahrheit: `open-sse/mcp-server/server.ts` zählt unterschiedliche Werkzeugnamen mit `countUniqueMcpTools()`. Es verbindet die kanonischen Definitionen in `schemas/tools.ts` mit den Modulen Speicher, Fertigkeiten, Agentenfertigkeiten, GitHub Fähigkeiten, Pool, Gamification, Plugin, Notion, Obsidian, lokales Korpus, Komprimierung und Rosebud. Ein Werkzeug, das in mehr als einem Modul definiert ist, zählt einmal. Führen Sie für die aktuelle Nummer `npm run facts -- --key=code.mcpTools` von einer Quellkasse aus aus.

## Installation

OmniRoute MCP ist integriert. Beginnen Sie mit:

```bash
omniroute --mcp
```

Oder über den Open-SSe-Verkehr:

```bash
# Streamable HTTP transport (default port 20128, in-process on the dashboard server)
omniroute                                          # start the dashboard server
omniroute mcp enable --transport streamable-http   # from another shell; HTTP is off by default
# Client endpoint: http://localhost:20128/api/mcp/stream
# stdio: omniroute --mcp
```

Die HTTP Transporte (`sse` / `streamable-http`, prozessintern vom Dashboard-Server bereitgestellt) sind standardmäßig deaktiviert und konnten bisher nur über die `/dashboard/mcp` Seite umgeschaltet werden. Ab v3.8.51 hat die CLI Parität:

```bash
omniroute mcp status                                  # enabled/online, transport, tool count
omniroute mcp enable [--transport stdio|sse|streamable-http]
omniroute mcp disable
omniroute mcp restart                                 # resets active sse/streamable-http sessions
```

`mcp enable`/`mcp disable` PATCH die gleiche `mcpEnabled` Einstellung (und optional `mcpTransport`), die das Dashboard über `/api/settings` umschaltet. `mcp restart` ruft `POST /api/mcp/restart` auf: Es bricht aktive `sse`/`streamable-http` -Sitzungen ab, damit die nächste Anfrage sauber neu initialisiert wird, gibt `409` zurück, wenn MCP deaktiviert ist, und `501` für den `stdio` -Transport (stdio-Clients besitzen ihren eigenen Unterprozess — es gibt kein In-Process-Handle zum Neustarten).

## Transporte

Der MCP -Server stellt drei Transporte bereit, die alle von derselben `createMcpServer()` Factory unterstützt werden:

| Transport         | Wo                                           | Wann zu verwenden                                        |
| :---------------- | :------------------------------------------- | :------------------------------------------------------- |
| `stdio`           | `open-sse/mcp-server/server.ts`              | IDE -Integrationen (Claude Desktop, Cursor usw.)         |
| `sse`             | `POST/GET /api/mcp/sse` über `httpTransport` | Browser/agent Clients, die einen Ereignisstrom benötigen |
| `streamable-http` | `POST/GET/DELETE /api/mcp/stream`            | Multisitzungs- HTTP Clients (`mcp-session-id` Header)    |

Der aktive HTTP Transport (`sse` oder `streamable-http`) wird durch die `mcpTransport` Einstellung ausgewählt. Beim Wechseln des Transports werden bestehende Sitzungen auf dem anderen Transport geschlossen.

### Fernzugriff (Manage-Scope-Bypass)

Für die [Asset- und Spieltools von Rosebud](../providers/ROSEBUD.md) sind Management-Anmeldeinformationen und ein lokaler oder LAN Anrufer erforderlich. Es gelten auch Einschränkungen für API Schlüsselverbindung.

`/api/mcp/*` befindet sich in der LOCAL_ONLY Stufe (`src/server/authz/routeGuard.ts`). Der Route Guard erkennt Loopback- und vertrauenswürdige Private-LAN-Peers. Andere Clients können die Transporte erreichen, wenn die konfigurierte `/api/mcp/` Umgehung aktiviert ist und sie ein `Authorization: Bearer <api-key>` mit `mcp:connect`, `manage` oder `admin` präsentieren. Eine authentifizierte Dashboard-Sitzung kann diese Umgehung ebenfalls erfüllen.

Gewähren Sie für einen Nur-MCP-Remote-Client `mcp:connect` plus den Umfang der benötigten Tools. `mcp:connect` und `read:health` ermöglichen beispielsweise die Verbindung und den Aufruf `omniroute_get_health`. Der Verbindungsbereich allein autorisiert keine Tooloperationen. Tool-Scope-Prüfungen sind für HTTP/SSE -Schlüssel ohne `manage` oder `admin` obligatorisch, unabhängig von `OMNIROUTE_MCP_ENFORCE_SCOPES`.

```bash
# Create an OmniRoute key with mcp:connect and the required tool scopes.
# A key with manage or admin also passes the remote route gate.

# Then connect from a remote MCP client:
curl -i \
  -H "Host: your-public-host.example" \
  -H "Authorization: Bearer sk-…" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"my-client","version":"0"}}}' \
  https://your-public-host.example/api/mcp/stream
```

Ein externer Client, der die aktivierte Umgehung nicht erfüllen kann, gibt `403 LOCAL_ONLY` zurück. Durch das Deaktivieren `localOnlyManageScopeBypassEnabled` oder das Entfernen des `/api/mcp/` Präfixes wird dieser externe Routenzugriff auch für einen Verwaltungsschlüssel deaktiviert. Das Geschwisterpräfix `/api/cli-tools/runtime/*` ist absichtlich nicht umgehbar. — siehe [Route Guard Tiers — Manage-scope carve-out](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

### Herkunftsvalidierung

Nach der Authentifizierung wird bei jeder Anfrage an `/api/mcp/*` — die Transporte und Verwaltungsrouten wie `status`, `tools`, `audit` und `restart` — der `Origin` Header validiert, unabhängig vom Aufrufer (API Schlüssel, CLI Token, Dashboard-Sitzung oder anonymer Loopback mit deaktivierter Anmeldung). Dies ist der DNS-Rebinding-Schutz, den die MCP Streamable HTTP Spezifikation erfordert.

- **Kein `Origin` -Header** → erlaubt. Die Clients OmniRoute CLI, SDK und IDE senden keine.
- **Erlaubt `Origin`** → `localhost`, `127.0.0.1` oder `[::1]` an einem beliebigen Port oder der eigene öffentliche Ursprung von OmniRoute: `OMNIROUTE_PUBLIC_BASE_URL` / `NEXT_PUBLIC_BASE_URL` / `NEXT_PUBLIC_APP_URL`, der weitergeleitete Ursprung eines vertrauenswürdigen Reverse-Proxys (`OMNIROUTE_TRUST_PROXY`, nur wenn kein Basis- URL festgelegt ist) oder ein direkter loopback/LAN IP Host. Der `Host` Header allein macht einen Ursprung niemals vertrauenswürdig.
- **Alle anderen `Origin`, einschließlich `null`** → `403` mit einem JSON-RPC-Fehlertext: `id: null`, `error.code: -32000`, `error.data.code: "INVALID_ORIGIN"`. Eine Dashboard-Sitzung, die ein gültiges CSRF Token vorlegt, wird wie bei anderen Dashboard-Schreibvorgängen weiterhin akzeptiert.

Ein Browser- MCP Client, der hinter einem Reverse-Proxy bereitgestellt wird, benötigt `OMNIROUTE_PUBLIC_BASE_URL`; Für andere Ursprünge gibt es keine Zulassungsliste. CORS Preflight (`OPTIONS`) wird nicht auf den Ursprung geprüft; Die folgende Anfrage lautet.

## IDE-Konfiguration

Siehe [MCP-Client-Konfiguration](../guides/SETUP_GUIDE.md#mcp-client-configuration) für die Einrichtung von Claude Desktop,
Cursor, Cline und kompatiblen MCP-Clients.

---

## Wesentliche Tools (14) — Phase 1

| Tool                            | Berechtigungsbereiche | Beschreibung                                                                                                                              |
| :------------------------------ | :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_get_health`          | `read:health`         | Betriebszeit, Arbeitsspeicher, Schutzschalter, Ratenbegrenzungen, Cache-Statistiken                                                       |
| `omniroute_list_combos`         | `read:combos`         | Alle konfigurierten Kombinationen mit Strategien (optionale Metriken)                                                                     |
| `omniroute_get_combo_metrics`   | `read:combos`         | Leistungsmetriken für eine bestimmte Kombination                                                                                          |
| `omniroute_switch_combo`        | `write:combos`        | Eine Kombination aktivieren oder deaktivieren                                                                                             |
| `omniroute_create_combo`        | `write:combos`        | Eine validierte Kombination über die bestehende Kombinations-API erstellen                                                                |
| `omniroute_check_quota`         | `read:quota`          | Verbrauchtes/gesamtes Kontingent, verbleibender Prozentsatz, Rücksetzzeitpunkt, Token-Status                                              |
| `omniroute_route_request`       | `execute:completions` | Eine Chat-Vervollständigung über das OmniRoute-Routing senden                                                                             |
| `omniroute_cost_report`         | `read:usage`          | Kostenbericht nach Zeitraum (Sitzung/Tag/Woche/Monat)                                                                                     |
| `omniroute_list_models_catalog` | `read:models`         | Vollständiger Modellkatalog mit Funktionen, Status und Preisen                                                                            |
| `omniroute_radar_catalog`       | `read:radar`          | Lokaler signierter Radar-Katalog; optionale Filter nach Anbieter/Familie                                                                  |
| `omniroute_tool_search`         | `read:tools`          | Tools aus dem registrierten MCP-Katalog finden                                                                                            |
| `omniroute_web_search`          | `execute:search`      | Websuche über die konfigurierten Suchanbieter. Nicht für X/Twitter.                                                                       |
| `omniroute_x_search`            | `execute:search`      | X über xAI/SuperGrok durchsuchen oder `xquik-search` für Xquik-API-Ergebnisse wählen. Erfordert Anmeldedaten für das ausgewählte Backend. |
| `omniroute_web_fetch`           | `execute:search`      | Webinhalte über die konfigurierten Abrufanbieter abrufen                                                                                  |

## Erweiterte Tools (11) — Phase 2

| Tool                               | Berechtigungen                       | Beschreibung                                                                                                  |
| :--------------------------------- | :----------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| `omniroute_simulate_route`         | `read:health`, `read:combos`         | Dry-Run-Routing-Simulation mit Fallback-Baum                                                                  |
| `omniroute_set_budget_guard`       | `write:budget`                       | Sitzungsbudget mit Aktion zum Herabstufen, Blockieren oder Warnen                                             |
| `omniroute_set_routing_strategy`   | `write:combos`                       | Combo-Strategie zur Laufzeit aktualisieren (Priorität/gewichtet/automatisch usw.)                             |
| `omniroute_set_resilience_profile` | `write:resilience`                   | Resilienz-Voreinstellung `aggressive` / `balanced` / `conservative` anwenden                                  |
| `omniroute_test_combo`             | `execute:completions`, `read:combos` | Live-Test jedes Providers in einer Combo mithilfe eines echten Upstream-Aufrufs                               |
| `omniroute_get_provider_metrics`   | `read:health`                        | Metriken pro Provider mit p50-/p95-/p99-Latenz und Circuit-Breaker-Status                                     |
| `omniroute_best_combo_for_task`    | `read:combos`, `read:health`         | Combo anhand des Aufgabentyps unter Berücksichtigung von Budget- und Latenzbeschränkungen empfehlen           |
| `omniroute_explain_route`          | `read:health`, `read:usage`          | Erklären, warum eine Anfrage an einen Provider weitergeleitet wurde (Bewertungsfaktoren + Fallbacks)          |
| `omniroute_get_session_snapshot`   | `read:usage`                         | Vollständige Sitzungsmomentaufnahme: Kosten, Token, Top-Modelle/-Provider, Fehler, Budgetüberwachung          |
| `omniroute_db_health_check`        | `read:health`, `write:resilience`    | Datenbankabweichungen wie defekte Combo-Referenzen/verwaiste Zeilen diagnostizieren (und optional reparieren) |
| `omniroute_sync_pricing`           | `pricing:write`                      | Preisdaten aus externen Quellen (LiteLLM) synchronisieren; unterstützt `dryRun`                               |

## Cache-Tools (2)

| Tool                    | Berechtigungen | Beschreibung                                                   |
| :---------------------- | :------------- | :------------------------------------------------------------- |
| `omniroute_cache_stats` | `read:cache`   | Statistiken zu semantischem Cache, Prompt-Cache und Idempotenz |
| `omniroute_cache_flush` | `write:cache`  | Cache global oder nach Signatur/Modell leeren                  |

## Kompressionswerkzeuge (13)

| Werkzeug                            | Bereiche            | Beschreibung                                                                                                                                                                     |
| :---------------------------------- | :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | Komprimierungseinstellungen, Analysezusammenfassung und Cache-fähige Statistiken (einschließlich `analytics.mcpDescriptionCompression` Metadaten)                                |
| `omniroute_compression_configure`   | `write:compression` | Konfigurieren Sie den Komprimierungsmodus, den Schwellenwert, das Zielverhältnis, die Beibehaltung der Systemaufforderung und den Umschalter für MCP -Beschreibungskomprimierung |
| `omniroute_set_compression_engine`  | `write:compression` | Wählen Sie die aktive Engine (off/caveman/rtk/stacked) und Caveman/RTK Intensität                                                                                                |
| `omniroute_list_compression_combos` | `read:compression`  | Listen Sie benannte Komprimierungskombinationen und ihre Engine-Pipelines auf                                                                                                    |
| `omniroute_compression_combo_stats` | `read:compression`  | Analysen gruppiert nach Komprimierungskombination und Engine                                                                                                                     |
| `omniroute_ccr_store`               | `write:compression` | Speichern Sie vom Aufrufer isolierte Inhalte im begrenzten speicherinternen CCR Speicher und geben Sie eine Markierung plus `ccr://` Referenz zurück                             |
| `omniroute_ccr_retrieve`            | `read:compression`  | Rufen Sie CCR -Inhalte vollständig oder mit den Modi „Kopf“, „Ende“, „Zeilen“, „Grep“ und „Statistik“ ab                                                                         |
| `omniroute_ccr_inspect`             | `read:compression`  | Überprüfen Sie CCR -Metadaten des Anrufers, ohne Inhalte zurückzugeben                                                                                                           |
| `omniroute_ccr_list`                | `read:compression`  | Listen Sie paginierte Metadaten für CCR -Blöcke im Besitz des Anrufers auf                                                                                                       |
| `omniroute_ccr_delete`              | `write:compression` | Löschen Sie einen CCR -Block im Besitz des Anrufers                                                                                                                              |
| `omniroute_ccr_stats`               | `read:compression`  | Melden Sie aufruferbezogene Speichernutzung, Lebenszykluszähler und Speichergrenzen                                                                                              |
| `omniroute_rtk_discover`            | `read:compression`  | Entdecken Sie wiederkehrendes Rauschen in Opt-in- RTK -Ausgabebeispielen                                                                                                         |
| `omniroute_rtk_learn`               | `read:compression`  | Generieren Sie einen überprüfbaren RTK -Filterentwurf aus Opt-in-Beispielen                                                                                                      |

CCR -Einträge verwenden einen zweistufigen Speicher: eine Hot-In-Memory-Schicht, die auf lokalen Nicht-Cloud-Laufzeiten durch eine dauerhafte SQLite Schicht (`ccr_blocks`, standardmäßig aktiviert) unterstützt wird, so dass ein Block die Räumung oder einen Neustart überlebt, bis sein TTL aufgebraucht ist — mit Ausnahme von Blöcken über 512 KB, Cloud-Laufzeiten und `COMPRESSION_CCR_DURABLE_STORE=false`, die nur im Speicher verbleiben. Beim dauerhaften Schreiben handelt es sich um die bestmögliche Methode: Es wird verworfen, während bereits 1.000 Schreibvorgänge ausstehen, und ein fehlgeschlagener SQLite Schreibvorgang wird protokolliert und nicht erneut versucht, sodass der Block beim Neustart verloren geht. Jeder Block ist auf 2 MiB begrenzt, jeder Principal auf 16 MiB und der globale Speicher auf 64 MiB. Einträge werden standardmäßig im 24-Stunden TTL (maximal sieben Tage) angezeigt. Der vollständige Abruf MCP ist auf 256 KiB begrenzt; Größere Blöcke bleiben über die Ranged- und Grep-Modi verfügbar. Speicherung, Abruf, Auflistung, Überprüfung, Löschung und Statistiken werden durch den authentifizierten API-Schlüsselprinzipal isoliert. Prüfdatensätze enthalten Hashes und Größenmetadaten, niemals Inhalte. Bedienerbezogene Details (die beiden Markierungen, Client-Voraussetzungen, `codemode:false`, pro-tool-Umfänge, Paginierung und eine Diagnosematrix) finden Sie in [den Komprimierungs-Engines → -Voraussetzungen/Bedienerhandbuch](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

`omniroute_compression_status` meldet die Komprimierung MCP -Beschreibung separat unter `analytics.mcpDescriptionCompression`. Bei diesen Werten handelt es sich um Schätzungen der Metadatengröße für MCP auflistbare Beschreibungen (`tools`, `prompts`, `resources` und `resourceTemplates`); Es handelt sich nicht um Nutzungsbelege des Anbieters und sie sind mit `source: "mcp_metadata_estimate"` gekennzeichnet.

### MCP Barrierefreiheitsbaumfilter (v3.8.0)

Zusätzlich zu den oben genannten Komprimierungstools enthält OmniRoute einen Post-Execution-Filter, der die Datei komprimiert** Werkzeugergebnisse** von MCP browser/accessibility -Werkzeugen, bevor sie an den Agenten zurückgegeben werden. Dieser Filter ist selbst kein Tool — Er wird transparent für alle Tool-Ergebnisse ausgeführt, die ausführlichen Barrierefreiheitsbaum- oder Browser-Snapshot-Text enthalten (≥ 2000 Zeichen).

Wichtige Verhaltensweisen:

- Reduziert ≥ 30 aufeinanderfolgende wiederholte Geschwisterzeilen in die Zusammenfassung von head + tail
- Behält die von Playwright/computer-use benötigten `[ref=eXX]` Anker bei
- Schneidet übergroßen Text (> 50.000 Zeichen) hart mit einem Navigationshinweis ab
- Erwartete Einsparungen:** 60–80 %** auf Browser-Snapshot-Payloads

Konfiguration: `compression.mcpAccessibility` in den globalen Einstellungen (Migration 056). Implementierung: `open-sse/services/compression/engines/mcpAccessibility/`. Vollständige Dokumentation: [Komprimierungs-Engines — MCP Accessibility Tree Filter](../compression/COMPRESSION_ENGINES.md#mcp-accessibility-tree-filter).

Informationen zum Laufzeitkomprimierungsmodell hinter diesen Tools finden Sie unter [Komprimierungs-Engines](../compression/COMPRESSION_ENGINES.md) und [RTK -Komprimierung](../compression/RTK_COMPRESSION.md).

## 1Proxy-Tools (3)

| Tool                        | Berechtigungen | Beschreibung                                                                                 |
| :-------------------------- | :------------- | :------------------------------------------------------------------------------------------- |
| `omniroute_oneproxy_fetch`  | `read:proxies` | Kostenlose Proxys vom 1proxy-Marktplatz abrufen (Filter für Protokoll/Land/Qualität/Anzahl)  |
| `omniroute_oneproxy_rotate` | `read:proxies` | Den nächsten verfügbaren Proxy gemäß Strategie (`random` / `quality` / `sequential`) abrufen |
| `omniroute_oneproxy_stats`  | `read:proxies` | Pool-Statistiken, Synchronisierungsstatus sowie Verteilung nach Protokoll und Land           |

## Speicher-Tools (3)

Definiert in `open-sse/mcp-server/tools/memoryTools.ts`. Authentifizierung und Berechtigungen werden über die standardmäßige MCP-Berechtigungspipeline durchgesetzt.

| Tool                      | Berechtigungen | Beschreibung                                                                                              |
| :------------------------ | :------------- | :-------------------------------------------------------------------------------------------------------- |
| `omniroute_memory_search` | `read:memory`  | Speicherinhalte nach Abfrage / Typ / API-Schlüssel unter Einhaltung des Token-Budgets durchsuchen         |
| `omniroute_memory_add`    | `write:memory` | Einen neuen Speichereintrag hinzufügen (`factual` / `episodic` / `procedural` / `semantic`)               |
| `omniroute_memory_clear`  | `write:memory` | Speicherinhalte für einen API-Schlüssel löschen, optional nach Typ oder `olderThan`-Zeitstempel gefiltert |

## Skill-Tools (4)

Definiert in `open-sse/mcp-server/tools/skillTools.ts`. Unterstützt durch `src/lib/skills/registry` + `src/lib/skills/executor`.

| Tool                          | Berechtigungen   | Beschreibung                                                                                            |
| :---------------------------- | :--------------- | :------------------------------------------------------------------------------------------------------ |
| `omniroute_skills_list`       | `read:skills`    | Registrierte Skills mit optionaler Filterung nach API-Schlüssel, Name oder Aktivierungsstatus auflisten |
| `omniroute_skills_enable`     | `write:skills`   | Einen bestimmten Skill anhand seiner ID aktivieren oder deaktivieren                                    |
| `omniroute_skills_execute`    | `execute:skills` | Einen Skill mit der bereitgestellten Eingabe ausführen und den Ausführungsdatensatz zurückgeben         |
| `omniroute_skills_executions` | `read:skills`    | Den Verlauf der letzten Skill-Ausführungen auflisten                                                    |

## Notion-Kontextquelle (6)

Definiert in `open-sse/mcp-server/tools/notionTools.ts`. Das Token wird über `src/lib/db/notion.ts` in der Tabelle `key_value` gespeichert. REST-Client in `src/lib/notion/api.ts`. Einstellungs-API in `src/app/api/settings/notion/route.ts`. Dashboard-Benutzeroberfläche in `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx`.

Konfigurieren Sie Ihr Notion-Integrationstoken über die Registerkarte **Kontextquellen** im Endpoint-Dashboard oder über die REST-API:

```bash
# Token festlegen
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token": "ntn_..."}'

# Status prüfen
curl http://localhost:20128/api/settings/notion

# Verbindung trennen
curl -X DELETE http://localhost:20128/api/settings/notion
```

| Tool                         | Berechtigungen | Beschreibung                                                                           |
| :--------------------------- | :------------- | :------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Volltextsuche über alle Seiten und Datenbanken hinweg                                  |
| `notion_get_page`            | `read:notion`  | Eine Seite anhand ihrer ID einschließlich ihrer Eigenschaften abrufen                  |
| `notion_list_block_children` | `read:notion`  | Die untergeordneten Blöcke einer Seite oder eines Blocks auflisten                     |
| `notion_query_database`      | `read:notion`  | Eine Datenbank mit Filtern, Sortierungen und Paginierung abfragen                      |
| `notion_get_database`        | `read:notion`  | Das Datenbankschema anhand der ID abrufen                                              |
| `notion_append_blocks`       | `write:notion` | Untergeordnete Blöcke an einen übergeordneten Block anhängen (maximal 100 pro Anfrage) |

## Tools für den Agent-Skill-Katalog (3)

Definiert in `open-sse/mcp-server/tools/agentSkillTools.ts`. Unterstützt durch `src/lib/agentSkills/catalog`. Diese Tools stellen den aus 45 Einträgen bestehenden Dokumentationskatalog für Agent Skills MCP-Clients und externen Agenten zur Verfügung. Berechtigungsumfang: `read:catalog`.

| Tool                              | Berechtigungsumfänge | Beschreibung                                                                                                                                                          |
| :-------------------------------- | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | `read:catalog`       | Listet alle 45 Agent Skills mit optionalen Filtern für `category` (api\|cli) und `area` auf; gibt Metadaten und Abdeckung zurück                                      |
| `omniroute_agent_skills_get`      | `read:catalog`       | Ruft anhand der kanonischen `id` die vollständigen Metadaten und den Inhalt von SKILL.md für einen einzelnen Skill ab                                                 |
| `omniroute_agent_skills_coverage` | `read:catalog`       | Abdeckungsstatistik: Wie viele der 23 API-, 21 CLI- und 1 Konfigurations-Skills über SKILL.md-Dateien im Dateisystem verfügen, verglichen mit den Kataloggesamtzahlen |

Den vollständigen Katalog und Informationen dazu, wie externe Agenten ihn nutzen, finden Sie unter [AGENT-SKILLS.md](./AGENT-SKILLS.md).

## Verwandte Frameworks (v3.8.0)

Der obige MCP Tool-Inventar (gezählt durch `countUniqueMcpTools()`) ist absichtlich auf routing/cache/compression/memory/skills/proxy/context-source Laufzeitoperationen beschränkt. Zwei benachbarte Frameworks werden zusammen mit dem MCP Server in Version 3.8.0 ausgeliefert und separat dokumentiert:

### Cloud-Agenten

Cloud-Agenten sind prozessexterne KI-Coding-Agenten (codex-cloud, cursor-cloud, devin, jules), die über
dasselbe Verbindungsmodell, das auch für LLM-Anbieter verwendet wird, in OmniRoute eingebunden sind. Sie werden über
ihre eigene REST-Oberfläche (`/api/v1/agents/*`) bereitgestellt und sind **nicht** Teil des MCP-Tool-Katalogs
— der Aufruf eines Cloud-Agenten beansprucht keinen MCP-Berechtigungsumfang.

- Implementierung: `src/lib/cloudAgent/` (`registry.ts`, `agents/codex.ts`, `agents/cursor.ts`, `agents/devin.ts`, `agents/jules.ts`).
- Lebenszyklus: `createTask`, `getStatus`, `approvePlan`, `sendMessage`, `listSources`.
- Dokumentation: [docs/frameworks/CLOUD_AGENT.md](./CLOUD_AGENT.md).

### Guardrails

Guardrails sind Filter vor/nach der Ausführung (vision-bridge, pii-masker, prompt-injection),
die innerhalb der Chat-Pipeline angewendet werden. Sie werden ausgeführt, bevor die MCP-Tool-/Routing-Schicht erreicht wird,
und übermitteln strukturierte Verstöße an die Audit-Pipeline; sie werden nicht als MCP-Tools aufgerufen.

- Implementierung: `src/lib/guardrails/`.
- Dokumentation: [docs/security/GUARDRAILS.md](../security/GUARDRAILS.md).

Wenn Sie einen scheinbar blockierten MCP-Aufruf debuggen, prüfen Sie sowohl das MCP-Audit-Protokoll
(`scope_denied:*`-Einträge) als auch die Guardrails-Audit-Spur — eine Anfrage kann durch
einen Guardrail abgelehnt werden, **bevor** sie überhaupt die MCP-Schicht zur Durchsetzung von Berechtigungsumfängen erreicht.

---

## REST-API-Endpunkte

| Endpunkt               | Methode               | Beschreibung                                                                                                 | Authentifizierung              |
| :--------------------- | :-------------------- | :----------------------------------------------------------------------------------------------------------- | :----------------------------- |
| `/api/mcp/status`      | `GET`                 | Serverstatus: Heartbeat, HTTP-Transportstatus, Zusammenfassung der Audit-Aktivitäten                         | Verwaltung (Sitzung/Admin)     |
| `/api/mcp/tools`       | `GET`                 | Tool-Katalog (Name, Beschreibung, Berechtigungsumfänge, Phase, Quellendpunkte)                               | Verwaltung                     |
| `/api/mcp/sse`         | `GET` / `POST`        | SSE-Transportendpunkt (durch `mcpEnabled` + `mcpTransport === "sse"` beschränkt)                             | API-Schlüssel + Berechtigungen |
| `/api/mcp/stream`      | `POST`/`GET`/`DELETE` | Streamable-HTTP-Transport (verwendet den Header `mcp-session-id`; `DELETE` beendet die Sitzung)              | API-Schlüssel + Berechtigungen |
| `/api/mcp/audit`       | `GET`                 | Audit-Protokolleinträge aus `mcp_tool_audit` (Filter: `limit`, `offset`, `tool`, `success`, `apiKeyId`)      | Verwaltung                     |
| `/api/mcp/audit/stats` | `GET`                 | Aggregierte Audit-Statistiken (`totalCalls`, `successRate`, `avgDurationMs`, am häufigsten verwendete Tools) | Verwaltung                     |

Quelldateien: `src/app/api/mcp/{status,tools,sse,stream,audit,audit/stats}/route.ts`.

Sowohl SSE- als auch Streamable-HTTP-Transporte sind blockiert, bis der MCP-Server in den Einstellungen aktiviert (`mcpEnabled`) und der entsprechende `mcpTransport` ausgewählt wurde. Wenn der falsche Transport konfiguriert ist, gibt die Route HTTP 400 mit einem Hinweis zum Ändern der Einstellungen zurück.

---

## Authentifizierung und Bereiche

MCP Tool-Aufrufe lesen Bereichszeichenfolgen vom Aufrufer. Diese Prüfung ist einer von drei unabhängigen Namespaces. Ein Pass von einem Stein ist kein Pass von den anderen. Die Regeln sind [drei Bereichsnamespaces](#three-scope-namespaces). Der Werkzeugkatalog ist [MCP Werkzeugumfang](#mcp-tool-scopes).

### Drei Bereichsnamespaces

`manage` für einen API Schlüssel, `read:compression` für ein MCP Tool und `read` für ein `oma_live_…` Zugriffstoken sind drei verschiedene Gewährungen. Anrufer, die ein `read` -Zugriffstoken an eine mutierende Verwaltungsroute senden, erhalten HTTP 403 `Access token scope 'read' is insufficient; 'write' required.` Dieser Rang ist `scopeSatisfies`. Die MCP Tabelle wird nicht konsultiert, und der MCP Matcher konsultiert sie nicht.

| Namensraum              | Ausweis                                                                         | Checker                   | Ein Pass erlaubt                                                   |
| :---------------------- | :------------------------------------------------------------------------------ | :------------------------ | :----------------------------------------------------------------- |
| API-Schlüsselverwaltung | `api_keys.scopes`                                                               | `hasManageScope`          | Management- REST für diesen Inhaberschlüssel                       |
| API-Schlüssel-Additiv   | gleiches Array, eine exakte Zeichenfolge                                        | der unten genannte Helfer | Nur diese eine Fähigkeit                                           |
| MCP Tool-Umfänge        | Gleiches Array, sonst MCP `_meta` (nur HTTP/SSE ), sonst `OMNIROUTE_MCP_SCOPES` | `scopeMatches`            | Dieses Tool, sobald die Durchsetzung aktiviert ist                 |
| Zugriffstoken           | `oma_live_…`                                                                    | `scopeSatisfies`          | Die Verwaltungsroute, deren Methode und Pfad diesen Rang erfordern |

Das Prägen der einzelnen Anmeldeinformationen wird in [der Managementauthentifizierung](../guides/MANAGEMENT-AUTH.md) behandelt.

#### API-Schlüsselbereiche

Ein `api_keys.scopes` Array versorgt zwei Jobs. Sie nutzen unterschiedliche Funktionen.

**Management REST.** `manage` und `admin` sind die Mitglieder von `MANAGEMENT_API_KEY_SCOPES` (`src/shared/constants/managementScopes.ts`). `hasManageScope` autorisiert Verwaltungsrouten für diesen Schlüssel. `admin` ist auf diesen Routen verwaltungsfähig. Das Wort `admin` ist hier nicht der Zugriffstoken-Rang und wird nicht auf die Anwendungsbereiche des MCP -Werkzeugs ausgeweitet.

**Additive Saiten.** Bei jedem handelt es sich um einen genauen Mitgliedschaftstest, und jeder bleibt außerhalb `MANAGEMENT_API_KEY_SCOPES`.

| Umfang                         | Ein Pass erlaubt                                                                                                                                                                       |
| :----------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mcp:connect`                  | Nur die Nicht-Loopback `/api/mcp/` LOCAL_ONLY -Ausgliederung (`hasMcpConnectOrManageScope`). Ein Schlüssel mit `manage` oder `admin` besteht diese Ausgliederung immer noch.           |
| `self:usage`                   | `GET /api/v1/me/status` für diesen Schlüssel (`src/app/api/v1/me/status/route.ts`). `POST /api/keys` fügt diesen Bereich beim Erstellen (`normalizeSelfServiceScopesForCreate`) hinzu. |
| `self:account-quota`           | Upstream-Kontokontingente innerhalb dieser Statusnutzlast (`src/lib/usage/apiKeySelfService.ts`). Die Statusroute erfordert weiterhin `self:usage`.                                    |
| `policy:bypass-provider-quota` | Die Inferenzaufrufe dieses Schlüssels überspringen die Anbieterkontingentrichtlinie (`hasProviderQuotaBypassScope` in `src/sse/handlers/chat.ts`).                                     |

#### Passend

Der Katalog ist die Tabelle unter [MCP Tool-Scopes](#mcp-tool-scopes). Behandeln Sie `MCP_SCOPE_LIST` in `src/shared/constants/mcpScopes.ts` nicht als diesen Katalog: Es handelt sich um die ursprünglich typisierte Teilmenge. Spätere Tools deklarieren daneben weitere Bereiche (`read:notion`, `read:skills`, `read:local-corpus` und der Rest der Tabelle).

`evaluateToolScopes` in `open-sse/mcp-server/scopeEnforcement.ts` ermöglicht einen Aufruf, wenn jeder erforderliche Bereich mit einem gewährten Bereich übereinstimmt:

- `*` entspricht jedem erforderlichen Bereich.
- Ein gewährter Bereich, der mit `*` endet, entspricht einem erforderlichen Bereich, der mit dem Präfix vor dem Stern beginnt. `read:*` stimmt `read:compression` überein.
- Jeder andere gewährte Bereich entspricht nur der identischen erforderlichen Zeichenfolge.

Ein Schlüssel, dessen Gültigkeitsbereich `["manage"]` ist, schlägt `scopeMatches` für `read:compression` fehl. Der gleiche Aufruf schlägt für `admin`, `mcp:connect`, `read` und `write` fehl, wenn dies die einzigen zulässigen Zeichenfolgen sind. Es gibt keine Hierarchie zwischen den Werkzeugbereichen MCP die über das nachgestellte `*` hinausgehen.

`OMNIROUTE_MCP_ENFORCE_SCOPES=true` ermöglicht die globale Durchsetzung (Standard `false`). Die Durchsetzung ist auch dann obligatorisch, wenn HTTP/SSE die Bereiche eines Schlüssels von `authInfo` auflöst und dem Schlüssel `manage` oder `admin` fehlt, einschließlich Anfragen, die über Loopback gestellt werden. In den verbleibenden Abläufen steuert das globale Flag, ob `evaluateToolScopes` den Katalog überprüft. HTTP/SSE bindet das `api_keys.scopes` des Bearer-Schlüssels unabhängig von diesem Flag an `authInfo` (siehe [HTTP -Bereichsbindung pro Schlüssel](#per-key-http-scope-binding-7895) ). Wenn keine Schlüsselbereiche aufgelöst werden, gelangt der gewährte Satz zu MCP `_meta` (wird nur für HTTP/SSE Aufrufer innerhalb eines HTTP Authentifizierungskontexts berücksichtigt; `_meta` eines stdio-Aufrufers wird ignoriert, da der Client ihn steuert und er keine Identität pro Aufrufer trägt), dann `OMNIROUTE_MCP_SCOPES`.

#### Zugriffstokenbereiche

`oma_live_…` Tokens (`src/lib/accessTokens/scopes.ts`) tragen `read`, `write` oder `admin`. `scopeSatisfies` ist ein Rang: `admin` deckt `write` und `read` ab, und `write` deckt `read` ab. Unbekannte Bereiche decken nichts ab.

`evaluateAccessTokenAuth` (`src/server/authz/accessTokenAuth.ts`) vergleicht diesen Rang mit `inferRequiredScope` (`src/server/authz/accessScopes.ts`):

- `GET`, `HEAD` und `OPTIONS` erfordern `read`.
- Jede andere Methode erfordert `write`.
- Pfade in `ADMIN_SCOPE_PREFIXES` erfordern `admin` für jede Methode. `/api/mcp` befindet sich auf dieser Liste, sodass ein `write` Zugriffstoken die MCP HTTP Oberfläche immer noch nicht aufrufen kann.
- Pfade in `ADMIN_MUTATION_PREFIXES` erfordern `admin` nur für Mutationen.
- Pfade in `ADMIN_MUTATION_EXACT_PATHS` (`/api/settings`, `/api/settings/require-login`) erfordern `admin` nur für Mutationen, und nur auf genau diesem Pfad behalten — andere `/api/settings/*` -Unterrouten `write` bei.

`PATCH /api/keys/{id}` ist eine Mutation und steht nicht auf diesen Admin-Listen, daher erhält ein `read` Token 403 `Access token scope 'read' is insufficient; 'write' required.` Ein `write` oder `admin` Zugriffstoken erfüllt diese Route. Ein Dashboard JWT, das Loopback-Maschinen-ID-Token CLI und ein API Schlüssel mit `manage` oder `admin` nehmen andere Zweige an und werden durch diesen Rang nicht eingeschränkt.

Ein Zugriffstoken, das `scopeSatisfies` für `/api/mcp` weitergibt, hat nur das Management-Gate gelöscht. Toolaufrufe führen `scopeMatches` weiterhin für API-Schlüsselbereiche aus. Der Zugriffstoken-Rang ist keine Eingabe für `scopeMatches`.

### MCP Tool-Umfänge

Die Durchsetzung des Geltungsbereichs ist in `open-sse/mcp-server/scopeEnforcement.ts` zentralisiert. Jedes Tool erfordert bestimmte Bereiche:

| Umfang                | Werkzeuge                                                                                                                                                                       |
| :-------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `read:health`         | `get_health`, `get_provider_metrics`, `simulate_route`, `explain_route`, `best_combo_for_task`, `db_health_check`                                                               |
| `read:combos`         | `list_combos`, `get_combo_metrics`, `simulate_route`, `best_combo_for_task`, `test_combo`                                                                                       |
| `write:combos`        | `switch_combo`, `set_routing_strategy`                                                                                                                                          |
| `read:quota`          | `check_quota`                                                                                                                                                                   |
| `read:usage`          | `cost_report`, `get_session_snapshot`, `explain_route`                                                                                                                          |
| `read:models`         | `list_models_catalog`                                                                                                                                                           |
| `execute:completions` | `route_request`, `test_combo`                                                                                                                                                   |
| `execute:search`      | `web_search`, `x_search`, `web_fetch`                                                                                                                                           |
| `write:budget`        | `set_budget_guard`                                                                                                                                                              |
| `write:resilience`    | `set_resilience_profile`, `db_health_check`                                                                                                                                     |
| `pricing:write`       | `sync_pricing`                                                                                                                                                                  |
| `read:cache`          | `cache_stats`                                                                                                                                                                   |
| `write:cache`         | `cache_flush`                                                                                                                                                                   |
| `read:compression`    | `compression_status`, `list_compression_combos`, `compression_combo_stats`                                                                                                      |
| `write:compression`   | `compression_configure`, `set_compression_engine`                                                                                                                               |
| `read:proxies`        | `oneproxy_fetch`, `oneproxy_rotate`, `oneproxy_stats`                                                                                                                           |
| `read:notion`         | `notion_search`, `notion_get_page`, `notion_list_block_children`, `notion_query_database`, `notion_get_database`                                                                |
| `write:notion`        | `notion_append_blocks`                                                                                                                                                          |
| `read:memory`         | `memory_search`                                                                                                                                                                 |
| `write:memory`        | `memory_add`, `memory_clear`                                                                                                                                                    |
| `read:skills`         | `skills_list`, `skills_executions`                                                                                                                                              |
| `write:skills`        | `skills_enable`                                                                                                                                                                 |
| `execute:skills`      | `skills_execute`                                                                                                                                                                |
| `read:catalog`        | `agent_skills_list`, `agent_skills_get`, `agent_skills_coverage`                                                                                                                |
| `read:tools`          | `omniroute_tool_search`                                                                                                                                                         |
| `read:radar`          | `omniroute_radar_catalog`                                                                                                                                                       |
| `read:gamification`   | `gamification_profile`, `gamification_rank`, `gamification_leaderboard`, `gamification_badges`, `gamification_servers`, `gamification_anomalies`                                |
| `write:gamification`  | `gamification_invite`, `gamification_transfer`                                                                                                                                  |
| `read:plugins`        | `plugin_list`, `plugin_executions`                                                                                                                                              |
| `write:plugins`       | `plugin_scan`, `plugin_install`, `plugin_uninstall`, `plugin_activate`, `plugin_deactivate`, `plugin_configure`                                                                 |
| `read:obsidian`       | 13 Lesewerkzeuge — `obsidian_list_vault`, `obsidian_read_note`, `obsidian_search_simple`, `obsidian_search_structured`, `obsidian_get_periodic_note`, `obsidian_sync_status`, … |
| `write:obsidian`      | 9 Schreibwerkzeuge — `obsidian_write_note`, `obsidian_append_note`, `obsidian_patch_note`, `obsidian_move_note`, `obsidian_delete_note`, `obsidian_sync_trigger`, …             |
| `read:local-corpus`   | `local_corpus_search`, `local_corpus_read`, `local_corpus_status`                                                                                                               |

Platzhalterbereiche werden unterstützt: `read:*` gewährt alle Lesebereiche, `*` gewährt vollständigen Zugriff.

### `mcp:connect` — Narrow-Route-Fähigkeit (#7895)

Das Erreichen des HTTP/SSE MCP Transports (`/api/mcp/*`) von außerhalb des Loopbacks oder des vertrauenswürdigen LAN erfordert die `/api/mcp/` LOCAL_ONLY -Ausgliederung (siehe `docs/security/ROUTE_GUARD_TIERS.md`). Historisch gesehen akzeptierte diese Ausgliederung nur einen vollständigen `manage`/`admin` -scope API -Schlüssel — zu breit für einen Anrufer war, der nur MCP sprechen musste. `src/shared/constants/managementScopes.ts` exportiert jetzt `MCP_CONNECT_SCOPE = "mcp:connect"`: einen additiven, engen Bereich (gleicher Präzedenzfall wie `SELF_USAGE_SCOPE`), der ONLY die `/api/mcp/` Umgehung in `src/server/authz/policies/management.ts` autorisiert — gewährt keinen anderen Management-Route-Zugriff und wird absichtlich OUT von `MANAGEMENT_API_KEY_SCOPES` beibehalten. Ein Schlüssel, `manage`/`admin` hält, übersteht die Ausgliederung weiterhin unverändert; `mcp:connect` ist eine Alternative mit geringeren Berechtigungen für Remote-MCP-Anrufer, die über `hasMcpConnectOrManageScope()` überprüft wird.

### HTTP -Bereichsbindung pro Schlüssel (#7895)

Über HTTP/SSE löst `open-sse/mcp-server/httpTransport.ts` nun den tatsächlichen `api_keys.scopes` des Aufrufers über `resolveMcpCallerAuthInfo()` (`open-sse/mcp-server/httpAuthContext.ts`) auf und übergibt ihn an `transport.handleRequest(req, { authInfo })` von MCP SDK, sodass `extra.authInfo.scopes` das jeden Tool-Aufruf erreicht, die eigenen Bereiche des Bearer-Schlüssels widerspiegelt. `scopeEnforcement.ts` `resolveCallerScopeContext()` hat `authInfo` bereits gegenüber dem `_meta` und `OMNIROUTE_MCP_SCOPES` Env-Fallback — priorisiert. Dies füllt nur die erste Quelle mit der höchsten Priorität, die zuvor nicht über HTTP gespeist wurde. Wenn kein API -Schlüssel aufgelöst wird (kein Header, ungültiger Schlüssel), bleibt `authInfo` `undefined` und die Auflösung wird unverändert auf die vorhandene `meta`/env-Kette übertragen. stdio hat keine pro-Aufrufer-Identität (siehe `mcpCallerIdentity.ts`) und ist von der pro-Schlüssel-Bindung — nicht betroffen. Es überspringt den `_meta` Schritt (`_meta` wird nur innerhalb eines HTTP -Authentifizierungskontexts, #15159) berücksichtigt und wird allein über den `OMNIROUTE_MCP_SCOPES` -Env-Schlüssel aufgelöst.

**Die Durchsetzung wird für eng begrenzte HTTP/SSE Aufrufer unabhängig von `OMNIROUTE_MCP_ENFORCE_SCOPES` erzwungen.** `open-sse/mcp-server/server.ts::withScopeEnforcement()` schaltet die Durchsetzung des pro-tool-Bereichs bedingungslos ein (`shouldForceScopeEnforcement()` in `scopeEnforcement.ts`), wann immer `resolveCallerScopeContext()` `source === "authInfo"` aufgelöst hat (d. h. einen echten HTTP -Autorisierungsheader pro Schlüssel, HTTP/SSE-only) AND dass dieser Schlüssel nicht den vollen `manage`/`admin` -Bereich enthält. Dies schließt die Lücke, in der ein Schlüssel ONLY den schmalen `mcp:connect` Umgehungsbereich — enthält, der oben dokumentiert ist und nichts anderes als die `/api/mcp/` LOCAL_ONLY -Ausgliederung — autorisiert, andernfalls jedes MCP Tool aufrufen könnte, sobald ein Bediener remote/non-loopback MCP Zugriff aktiviert hat, einfach weil `OMNIROUTE_MCP_ENFORCE_SCOPES` `false` standardmäßig ausliefert. Ein `manage`/`admin` -Schlüssel über HTTP, stdio-Aufrufer und HTTP Flows ohne `authInfo` pro Schlüssel behalten das Verhalten des globalen Flags bei. Localhost befreit einen HTTP Aufrufer mit engen Schlüsselbereichen nicht von der obligatorischen Prüfung.

---

## Umgebungsvariablen

| Variable                                | Standard                             | Zweck                                                                                                                                                                                                                                                            |
| :-------------------------------------- | :----------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BASE_URL`                    | `http://localhost:20128`             | Basis- URL der MCP Server verwendet, wenn er den internen APIsOmniRoute aufruft                                                                                                                                                                                  |
| `OMNIROUTE_API_KEY`                     | (leer)                               | API Schlüssel wird als `Authorization: Bearer` an interne API -Aufrufe weitergeleitet                                                                                                                                                                            |
| `OMNIROUTE_MCP_ENFORCE_SCOPES`          | `false` (nur `"true"` ermöglicht es) | Ermöglicht globale Tool-Scope-Prüfungen; Ablehnungsprotokoll `scope_denied:<reason>`. Prüfungen werden immer für HTTP/SSE Aufrufer erzwungen, bei denen pro Schlüssel `authInfo` `manage`/`admin` fehlt, auch über Loopback. Andere Flows verwenden dieses Flag. |
| `OMNIROUTE_MCP_SCOPES`                  | (leer)                               | Durch Kommas getrennte Zulassungsliste der Bereiche, die standardmäßig als „verfügbar“ gelten (wird verwendet, wenn der Aufrufer keine eigenen Bereiche bereitstellt)                                                                                            |
| `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS`   | ( = deaktiviert)                     | Bei Einstellung auf `0/false/off/no` wird MCP -Beschreibungskomprimierung zum Zeitpunkt der Registrierung deaktiviert                                                                                                                                            |
| `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION` | ( = deaktiviert)                     | Alternativer Alias für denselben Schalter wie oben                                                                                                                                                                                                               |
| `OMNIROUTE_MCP_FETCH_TIMEOUT_MS`        | `10000`                              | Abbruchbudget für interne Management-Lesevorgänge (Gesundheit, Belastbarkeit, Kombinationen, Kontingent, Nutzung)                                                                                                                                                |
| `OMNIROUTE_MCP_UPSTREAM_TIMEOUT_MS`     | `60000`                              | Abbruchbudget für Hops, die auf einen Anbieter warten (`route_request`, `web_search`, `web_fetch`)                                                                                                                                                               |
| `MCP_TOOL_DENY`                         | ( = kein Filter deaktivieren)        | Durch Kommas getrennte Werkzeugnamen, die aus `tools/list` gelöscht werden sollen (Werkzeugkardinalitätsreduzierung — siehe unten)                                                                                                                               |
| `MCP_TOOL_ALLOW`                        | ( = kein Filter deaktivieren)        | Durch Kommas getrennte Werkzeugnamen, die ausschließlich beibehalten werden sollen (Zulassungslistenmodus — siehe unten)                                                                                                                                         |
| `DATA_DIR`                              | `~/.omniroute`                       | Die Heartbeat-Datei wird in `${DATA_DIR}/runtime/mcp-heartbeat.json` geschrieben                                                                                                                                                                                 |

---

## Beschreibungskomprimierung

MCP-Tool-, Prompt- und Ressourcenregistrierungen können Beschreibungen zum Registrierungs-/Auflistungszeitpunkt komprimieren, um den für Clients bereitgestellten Metadatenumfang (und damit die Kosten für den Prompt-Kontext) zu reduzieren. Die Implementierung befindet sich in `open-sse/mcp-server/descriptionCompressor.ts` und ist über `compressMcpRegistryMetadata` innerhalb von `createMcpServer()` in den MCP-Server eingebunden.

- Die Komprimierung wird mithilfe des Caveman-Regelwerks (`getRulesForContext("all", "full")`) auf den Beschreibungstext angewendet. Dabei werden geschützte Blöcke extrahiert (Code-Spannen, abgegrenzte Blöcke usw.), sodass strukturelle Inhalte nicht verändert werden.
- Die Einstellung kann pro Bereitstellung über den Wert `compression.mcpDescriptionCompressionEnabled` in der Einstellungstabelle `key_value` umgeschaltet werden (Standard: aktiviert) — in der Benutzeroberfläche verfügbar als **Analysen → MCP-Beschreibungskomprimierung**.
- Prozessweit kann die Einstellung über `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS=false` oder `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION=false` umgeschaltet werden.
- Echtzeitstatistiken werden über `omniroute_compression_status` unter `analytics.mcpDescriptionCompression` bereitgestellt und mit `source: "mcp_metadata_estimate"` gekennzeichnet, um sie von tatsächlichen Nutzungsbelegen der Anbieter zu unterscheiden.

---

## Reduzierung der Tool-Kardinalität (F4.3)

Die Beschreibungskomprimierung verkleinert die Metadaten jedes Tools; die **Reduzierung der Tool-Kardinalität** geht noch einen Schritt weiter, indem sie die _Anzahl_ der überhaupt angekündigten Tools reduziert. Werden im `tools/list`-Manifest weniger Tools veröffentlicht, sinken die Token-Kosten pro Anfrage, die das Modell des Clients für den Tool-Katalog aufbringen muss („Layer-5“-Komprimierung). Die Implementierung ist ein reiner, zustandsloser Filter in `open-sse/mcp-server/toolCardinality.ts` (`reduceToolManifest`), der in die Registrierungsschleife in `createMcpServer()` (`open-sse/mcp-server/server.ts`) eingebunden ist.

**Opt-in, standardmäßig deaktiviert.** Der Filter wird nur ausgeführt, wenn mindestens eine von zwei Umgebungsvariablen gesetzt ist; ist keine von beiden gesetzt, werden alle 129 Tools unverändert angekündigt.

| Variable         | Modus                                                                                            |
| :--------------- | :----------------------------------------------------------------------------------------------- |
| `MCP_TOOL_DENY`  | Sperrliste — kommagetrennte Tool-Namen, die immer aus `tools/list` entfernt werden               |
| `MCP_TOOL_ALLOW` | Positivliste — kommagetrennte Tool-Namen; nur diese bleiben erhalten, alles andere wird entfernt |

`deny` hat Vorrang vor `allow`. Namen werden durch Kommas getrennt und um Leerzeichen bereinigt; leere Einträge werden ignoriert. Beispiele:

```bash
# Zwei Tools aus dem Katalog entfernen
MCP_TOOL_DENY="omniroute_get_health,omniroute_list_combos" omniroute --mcp

# Nur die Routing- und Kontingent-Tools ankündigen (Positivlistenmodus)
MCP_TOOL_ALLOW="omniroute_route_request,omniroute_check_quota" omniroute --mcp
```

**So werden gefilterte Tools entfernt:** Die Registrierung ist immer erfolgreich; ein vom Profil abgelehntes Tool wird anschließend über `.disable()` am MCP-SDK-Handle deaktiviert. Dadurch erscheint es nie in `tools/list`, während die Verkabelung intakt bleibt (sauberes Aktivieren/Deaktivieren, keine erneute Registrierung). Der Profil-Parser ist `readMcpToolProfileFromEnv(process.env)` und gibt `null` zurück (keine Filterung), wenn beide Variablen leer sind.

Die umfassendere `ToolProfile`-Struktur hinter `reduceToolManifest` unterstützt außerdem eine Filterung nach Schnittmengen von Geltungsbereichen (`allowScopes`, mit Platzhalterabgleich im Stil von `read:*`) sowie eine deterministische Obergrenze `maxTools`. Diese beiden Optionen benötigen jedoch zum Registrierungszeitpunkt das vollständige Manifest und werden derzeit **nicht** über die Umgebungsvariablen bereitgestellt (ein Hook auf `tools/list`-Ebene ist als Folgeaufgabe erfasst). Mit `estimateManifestTokens()` lassen sich die Token-Kosten des Manifests vor und nach der Reduzierung vergleichen.

---

## Laufzeit-Heartbeat

Der stdio-Transport speichert alle 5 Sekunden Lebenszeichen unter `${DATA_DIR}/runtime/mcp-heartbeat.json`. Das Dashboard (`/api/mcp/status`) liest diese Datei sowie den Lebensstatus der PID, um `online` zu bestimmen. HTTP-Transporte melden ihren Status stattdessen über das prozessinterne `getMcpHttpStatus()` (ohne Dateischreibvorgang).

Der Heartbeat-Snapshot enthält:

```json
{
  "pid": 12345,
  "startedAt": "2026-05-13T12:34:56.000Z",
  "lastHeartbeatAt": "2026-05-13T12:35:01.000Z",
  "version": "1.8.1",
  "transport": "stdio",
  "scopesEnforced": false,
  "allowedScopes": [],
  "toolCount": 110
}
```

---

## Audit-Protokollierung

Jeder Tool-Aufruf wird von `open-sse/mcp-server/audit.ts` in der SQLite-Tabelle `mcp_tool_audit` protokolliert:

- Tool-Name, Argumente (gemäß dem Tool-spezifischen `auditLevel` gehasht/gekürzt), Ergebnis
- Dauer in ms, Erfolgs-/Fehlerkennzeichen, Fehlermeldung (falls zutreffend)
- API-Schlüssel-Hash, Zeitstempel
- Ablehnungen aufgrund von Geltungsbereichen werden als `scope_denied:<reason>` zusammen mit der Liste der fehlenden Geltungsbereiche protokolliert

Verwenden Sie das Dashboard oder die REST-Endpunkte `/api/mcp/audit` und `/api/mcp/audit/stats`, um die letzten Aufrufe einzusehen.

---

## Dateien

| Datei                                                                    | Zweck                                                                                     |
| :----------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| `open-sse/mcp-server/server.ts`                                          | MCP-Server-Factory, stdio-Einstiegspunkt, bereichsbezogene Tool-Registrierungen           |
| `open-sse/mcp-server/httpTransport.ts`                                   | SSE- und Streamable-HTTP-Transport (Sitzungsverwaltung)                                   |
| `open-sse/mcp-server/scopeEnforcement.ts`                                | Auswertung von Tool-Berechtigungsbereichen und Aufruferermittlung                         |
| `open-sse/mcp-server/audit.ts`                                           | Audit-Protokollierung von Tool-Aufrufen (`mcp_tool_audit`)                                |
| `open-sse/mcp-server/runtimeHeartbeat.ts`                                | stdio-Heartbeat-Schreiber (`mcp-heartbeat.json`)                                          |
| `open-sse/mcp-server/descriptionCompressor.ts`                           | Beschreibungskomprimierung für Tool-, Prompt- und Ressourcenregistrierungen               |
| `open-sse/mcp-server/schemas/tools.ts`                                   | Zod-Schemas und Tool-Registry (`MCP_TOOLS`, 45 Einträge)                                  |
| `open-sse/mcp-server/tools/advancedTools.ts`                             | Tool-Handler für Phase 2, Cache und 1proxy                                                |
| `open-sse/mcp-server/tools/compressionTools.ts`                          | Handler für Komprimierungs-Tools                                                          |
| `open-sse/mcp-server/tools/memoryTools.ts`                               | Definitionen der Memory-Tools (3 Tools)                                                   |
| `open-sse/mcp-server/tools/skillTools.ts`                                | Definitionen der Skill-Tools (4 Tools)                                                    |
| `open-sse/mcp-server/tools/notionTools.ts`                               | Tool-Definitionen für die Notion-Kontextquelle (6 Tools)                                  |
| `open-sse/mcp-server/tools/gamificationTools.ts`                         | Definitionen der Gamification-Tools (8 Tools)                                             |
| `open-sse/mcp-server/tools/pluginTools.ts`                               | Tools zur Plugin-Registrierung und -Verwaltung (8 Tools)                                  |
| `src/app/api/mcp/status/route.ts`                                        | Endpunkt `/api/mcp/status`                                                                |
| `src/app/api/mcp/tools/route.ts`                                         | Endpunkt `/api/mcp/tools`                                                                 |
| `src/app/api/mcp/sse/route.ts`                                           | SSE-Transportroute `/api/mcp/sse`                                                         |
| `src/app/api/mcp/stream/route.ts`                                        | Streamable-HTTP-Transportroute `/api/mcp/stream`                                          |
| `src/app/api/mcp/audit/route.ts`                                         | Audit-Protokollabfrage `/api/mcp/audit`                                                   |
| `src/app/api/mcp/audit/stats/route.ts`                                   | Aggregierte Audit-Metriken unter `/api/mcp/audit/stats`                                   |
| `src/lib/notion/api.ts`                                                  | Notion-REST-API-Client (Wiederholungsversuche, Zeitüberschreitung, Fehlerklassifizierung) |
| `src/lib/db/notion.ts`                                                   | Persistierung des Notion-Tokens (Tabelle `key_value`)                                     |
| `src/app/api/settings/notion/route.ts`                                   | Notion-Einstellungs-API (GET/POST/DELETE)                                                 |
| `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx` | Benutzeroberfläche zur Verwaltung des Notion-Tokens                                       |
| `tests/unit/notion-api.test.ts`                                          | Tests für den Notion-API-Client (7)                                                       |
| `tests/unit/notion-tools.test.ts`                                        | Tests zur Bereichsdurchsetzung für Notion-Tools (10)                                      |
| `tests/unit/db/notion.test.mjs`                                          | Tests für das Notion-Datenbankmodul (3)                                                   |
