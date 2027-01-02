# 🗜️ Prompt Compression Guide — OmniRoute (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Die Einsparungen hängen von der Engine und den berechtigten Inhalten in jeder Anfrage ab. Weitere Informationen finden Sie in der [Übersicht über die README-Komprimierung](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Komprimierung aktivieren und überprüfen

1. Offen** Dashboard → Kontext → Einstellungen** . Sofortige Kompression und der Motor schaltet das Schiff ab. Aktivieren Sie die Eingabeaufforderungskomprimierung und wählen Sie dann die gewünschten Engines aus. Wählen Sie beispielsweise aus** Ausgabe des Antworttools** für unterstützte Werkzeugergebnisse auf dem Responses API, oder**RTK** für verrauschte Befehlsausgabe.
2. Überprüfen** Effektive Pipeline** wofür eine gewöhnliche Anfrage verwendet wird. Standardmäßig verwenden normale Anfragen den sicheren Plan, bis der Betreiber sich dafür entscheidet. Aktivieren** Verlustbehaftete Komprimierung ohne Client-Header zulassen** wenn Sie möchten, dass konfigurierte verlustbehaftete Schritte ausgeführt werden, ohne jeden Client zu ändern. Sie können diese Richtlinie festlegen, bevor Sie die Komprimierung aktivieren. Wenn verlustbehaftete Schritte zulässig sind, kann Lite frühere Tool-Ergebnisse standardmäßig auf 2.000 Zeichen kürzen. Um die Kürzung von Lite zu deaktivieren, öffnen Sie die Lite-Seite und deaktivieren Sie sie** Schneiden Sie lange Tool-Ergebnisse proaktiv ab** .
3. Senden Sie eine Anfrage mit passendem Inhalt und prüfen Sie** Dashboard → Analytics →-Komprimierung** . Eine kurze Aufforderung oder ein Tool-Ergebnis, das den Motor schützt, kann auch bei laufendem Motor nichts retten.** Effektive Pipeline** teilt Ihnen mit, welche Motoren ausgewählt sind; Analytics sagt Ihnen, was sie gespeichert haben. Bei einer HTTP Anfrage identifiziert der `X-OmniRoute-Compression` Antwortheader, sofern vorhanden, den ausgewählten Modus und die Quelle.

**Upgrade von 3.8.56:** Diese Version erfordert eine [Client-Überschreibung](#per-request-override) für verlustbehaftete Schritte, selbst wenn ihre Schalter eingeschaltet sind. In 3.8.57 ist das Dashboard-Opt-in standardmäßig deaktiviert, sodass bestehende Installationen mit bereits ausgewählten Komprimierungs- und verlustbehafteten Engines nach dem Upgrade weiterhin den sicheren Plan für normale Anfragen verwenden, bis ein Betreiber umschaltet** Verlustbehaftete Komprimierung ohne Client-Header zulassen** An. Websites, auf denen die Komprimierung deaktiviert ist, sind nicht betroffen.

## Überblick

OmniRoute wendet die ausgewählte Eingabeaufforderungskomprimierungspipeline an** vor** Senden von Anfragen vorgelagert.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Komprimierungsmodi

### Aus

Keine Komprimierung angewendet. Alle Nachrichten werden unverändert weitergeleitet.

### Lite-Modus (~ 15 % Ersparnis, < 1 ms Latenz)

Lite führt eine Formatierungsbereinigung durch und kann frühere Tool-Ergebnisse abschneiden, wenn `compressToolResults` aktiviert ist. Der sichere Plan führt Lite mit `compressToolResults: false` aus und behält die einzigartige Werkzeugausgabe wörtlich bei.

| Technik                  | Beschreibung                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Führen Sie aufeinanderfolgende Leerzeilen und nachgestellte Leerzeichen zusammen                         |
| `dedupSystemPrompt`      | Entfernen Sie doppelte Systemmeldungen                                                                   |
| `compressToolResults`    | Kürzen Sie frühere Tool-Ergebnisse auf die Lite-Obergrenze, wenn verlustbehaftete Schritte zulässig sind |
| `removeRedundantContent` | Wiederholte Anweisungen entfernen                                                                        |
| `replaceImageUrls`       | Base64-Bilddaten URIs kürzen                                                                             |

**Am besten für:** Ständige Nutzung, sicherheitskritische Arbeitsabläufe.

### Standardmodus (~ 30 % Ersparnis)

Inspiriert von [Caveman](https://github.com/JuliusBrussee/caveman) entfernt — Füllwörter und ausführliche Formulierungen und behält gleichzeitig die Bedeutung bei:

- Entfernt Füllwörter („bitte“, „grundsätzlich“, „eigentlich“)
- Verdichtet ausführliche Phrasen („um“ → „zu“, „als Ergebnis von“ → „weil“)
- Entfernt höfliche Formulierungen („Ich habe mich gefragt, ob Sie könnten …“, „Wäre es möglich …“)
- Behält zweifelhafte Worte bei („wahrscheinlich“, „Ich denke das“), denn wenn man sie schneidet, stellt man eine Vermutung als Tatsache dar
- 30 +-Regex-Regeln, optimiert für Codierungsaufforderungen

**Am besten für:** Tägliche Codierungsworkflows, kostenbewusste Teams.

### Aggressiver Modus (~ 50 % Ersparnis)

Intelligente Verlaufsverwaltung für lange Sitzungen:

- **Nachrichtenalterung** Ältere — Nachrichten werden zunehmend komprimiert
- **Tool-Ergebniskomprimierung** Die Ausgaben — Long-Tools werden abgeschnitten oder eliminiert (first/last Zeilen, Match-Line-Filterung, JSON-Schlüsselkomprimierung).
- **Strukturelle Integritätswächter** — stellt sicher, dass `tool_use` + `tool_result` Paare konsistent bleiben
- **Kontextfensterbewusstsein** — respektiert die Token-Grenzwerte pro Modell

**Am besten für:** Erweiterte Debugging-Sitzungen, große Codebasen.

### Ultra-Modus (~ 75 % Ersparnis)

Maximale Komprimierung für tokenkritische Szenarien:

- **Heuristisches Beschneiden** — Score-basierte Token-Beschneidung von Prosa
- **Strukturerhaltung** —-umzäunte Codeblöcke, Inline-Code, URLs und Bezeichner werden mit Tombstones versehen und wörtlich neu zusammengefügt, niemals beschnitten
- **Optionale SLM-Stufe** — Ein kleines lokales Modell kann die Bereinigung verfeinern, wenn es konfiguriert ist
- Unabhängig vom aggressiven Modus: Es werden keine Nachrichtenalterung, keine Tool-Ergebniskomprimierung oder die Fallback-Zusammenfassung ausgeführt (nur ein Ausfall der SLM-Ebene kann einen Fallback-Durchlauf über den aggressiven Modus weiterleiten).

**Am besten für:** Wenn Sie wiederholt an Kontextgrenzen stoßen.

### RTK Modus (60–90 % Upstream-Bereich)

RTK Modus ist für ausführliche Tool-Ausgaben optimiert, die in Coding-Agent-Sitzungen angezeigt werden:

- Erkennt command/output Klassen wie `git status`, `git diff`, `git log`, Testläufer, TypeScript/Vite/Webpack-Builds, ESLint/Biome/Prettier, NPM audit/installs, Docker-Protokolle, Infra-Ausgabe und generische Shell-Ausgabe
- Wendet JSON Filterpakete von `open-sse/services/compression/engines/rtk/filters/` an
- Importiert RTK TOML Schema-V1-Filter aus Projekt- oder globalen `filters.toml` Dateien mit Inline-Testvalidierung und Trust-Gating für Projektdateien
- Im Lieferumfang sind 56 integrierte Filter mit Inline-Verifizierungsproben enthalten
- Entfernt ANSI-Kontrollsequenzen, Fortschrittsbalken, wiederholte Zeilen und nicht umsetzbares Rauschen
- Behält Fehler, Fehler, Warnungen, geänderte Dateien, Zusammenfassungen und das Ende einer langen Ausgabe bei
- Unterstützt vertrauenswürdige Projektfilter, globale Filter und optionale Wiederherstellung geschwärzter Rohausgaben

**Am besten für:** Agentensitzungen mit Shell-, Build-, Test-, Git-, Grep- und Dateiausgabetranskripten.

### Stapelmodus (78–95 % zulässiger Bereich)

Im gestapelten Modus werden mehrere Engines der Reihe nach ausgeführt. Der eingebaute** Standard-Ersparnisse** Profil beginnt mit `session-dedup → lite`. Ein Beispielstapel für verrauschte Werkzeugausgabe und ausführliche Prosa ist:

```txt
RTK -> Caveman
```

Diese Reihenfolge hält terminal/tool Ausgabe zunächst kompakt und wendet dann die Caveman-Semantikverdichtung auf die verbleibende Eingabeaufforderung in natürlicher Sprache an. Gestapelte Pipelines können global oder über Komprimierungskombinationen konfiguriert werden, die Routing-Kombinationen zugewiesen sind.

**Am besten für:** Gemischter Kontext mit großen Werkzeugprotokollen sowie menschlichen Anweisungen oder Zusammenfassungen von Assistenten.

---

## Upstream-Einsparungsmathematik

OmniRoute dokumentiert Komprimierungseinsparungen aus zwei Quellen: Upstream-Projekt-Benchmarks und der eigenen Engine-Zusammensetzung von OmniRoute.

| Quelle       | Hier verwendete Upstream- README Nummer                                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Höhlenmensch | `~75%` weniger Ausgabetoken, `65%` Benchmark durchschnittliche Ausgabeeinsparungen, `22-87%` Bereich und `~46%` Eingabekomprimierungstool |
| RTK          | `60-90%`-Befehlsausgabeeinsparungen; Beispielsitzungs- `~118,000 -> ~23,900` Tokens oder gespeichertes `79.7%` (`~80%`)                   |

Für überlappende tool/context Nutzlasten stapelt das RTK und Caveman-Beispiel die Engines:

```txt
RTK -> Caveman
```

Die kombinierten Einsparungen sind multiplikativ und nicht additiv:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Diese `78-95%` Zahl gilt, wenn sowohl RTK als auch Caveman die gleiche input/context Nutzlast reduzieren können. Der Caveman-Antwortausgabemodus ist separat: Wenn aktiviert, werden Cavemans eigene Ausgabeeinsparungen verwendet (`65%` Durchschnitt, `~75%`-Überschrift, `22-87%` Bereich). Die gesamten Kosteneinsparungen hängen von Ihrem prompt/output Mix ab.

### Was „berechtigt“ eigentlich bedeutet

Der Schlagzeilenbereich von 15–95 % ist real, gilt aber nur für** überflüssig oder ausführlich** Inhalt — wiederholte Fehlerzeilen, ein Build-Protokoll, das dieselbe Warnung spammt, ein übergroßer `grep` /file-read Dump. Das tut es** nicht** Ich meine, jede Anfrage spart so viel.

Empirisch verifiziert (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): Ein `stacked` Lauf (RTK + Caveman) gegen einen anthropisch geformten `tool_result` Block mit 300 erzeugten identischen Fehlerzeilen** 95,93 % Token-Einsparung / 96,26 % Charakter-Einsparung** — liegt genau im beworbenen Bereich. Aber die gleiche Pipeline, die mit normaler, nicht redundanter Tool-Ausgabe ausgeführt wird (eine saubere `grep` Übereinstimmungsliste, eine kurze gelesene Datei, gewöhnlicher Konversationstext), erzeugt korrekt** Einsparungen von nahezu Null** , weil es nichts Wiederholendes zu entfernen gibt und `validateCompression()` (`validation.ts`) sich weigert, eine Umschreibung auszuliefern, die Codeblöcke, URLs, Überschriften, Versionen oder ALL-CAPS-Konstantenbezeichner löschen oder ändern würde.

Dies ist ein erwartetes, sicheres Verhalten und kein Fehler: Bei einer Codierungssitzung, die hauptsächlich saubere Dateien reads/greps werden selbst bei vollständig aktivierter Komprimierung bescheidene Gesamteinsparungen erzielt, während bei einer Sitzung, die auf eine fehlerhafte Schleife oder einen Chatty-Linter stößt, der volle Bereich von 78–95 % für diesen Datenverkehr erzielt wird. Verwenden Sie nicht den niedrigen Gesamteinsparungsprozentsatz einer einzelnen Sitzung, da die Beweiskomprimierung falsch konfiguriert ist. Überprüfen Sie — zunächst, ob die zugrunde liegende Tool-Ausgabe tatsächlich redundant war.

---

## Visualisierung der Token-Einsparungen

```
Ohne Komprimierung: 47K Token an das LLM gesendet
Mit Lite:           40K Token gesendet          (15% eingespart — sicher, immer aktiv)
Mit Standard:       33K Token gesendet          (30% eingespart — Caveman-Sprechregeln)
Mit Aggressive:     24K Token gesendet          (50% eingespart — Alterung + Zusammenfassung)
Mit Ultra:          12K Token gesendet          (75% eingespart — heuristische Bereinigung)
Mit RTK:            19K-5K Token gesendet       (60-90% bei Befehls-/Tool-Ausgaben eingespart)
Mit Stacked:        10K-2.5K Token gesendet     (geeignete RTK+Caveman-Spanne von 78-95%)
```

---

## Konfiguration

### Armaturenbrett

Offen** Kontext** im Dashboard:

- **Höhlenmensch** Auswahl des —-Modus, Sprachpakete, Vorschau und globale Standardeinstellungen
- **RTK** —-Befehlsfiltervorschau, RTK Sicherheitseinstellungen und Filterkatalog
- **Komprimierungskombinationen** — benannte Engine-Pipelines, die Routing-Kombinationen zugewiesen sind
- **Einstellungen** —-Hauptschalter, Engine-Auswahl, Opt-in für verlustbehaftete Komprimierung und automatischer Trigger-Schwellenwert

### Override pro Combo

In** Dashboard → Kontext → Komprimierungskombinationen** , weisen Sie einer Routing-Kombination eine Komprimierungskombination zu:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Dadurch können Sie die gestapelte Komprimierung bei free/coding-Anbietern verwenden und gleichzeitig den Lite-Modus bei kostenpflichtigen Abonnements beibehalten.

Diese „Per-Combo Override“-Zuweisung ist eine andere Steuerung als die** Routing-Combo-Komprimierungsmodus** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex-Antworten — Das Feldschema akzeptiert auch `rtk`, `stacked` und `omniglyph`) — das überschreibt, wählt keine benannte Komprimierungs-Kombinationspipeline aus; Es legt lediglich das von `resolveCompressionPlan` konsultierte `compressionMode` Feld fest. Es kann entweder auf der Combo-Karte (`Dashboard → Combos`) oder, seit #6760, pro Routing-Combo in der Liste „Zu Routing zuweisen“ auf `Dashboard → Context & Cache → Compression Combos` direkt neben dem oben dokumentierten Kontrollkästchen für die Pipeline-Zuweisung festgelegt werden. Beide Oberflächen bleiben über denselben `PUT /api/combos/{id}` Endpunkt bestehen.

### Überschreibung pro Anfrage

Lassen Sie `x-omniroute-compression` weg, um den konfigurierten Plan zu verwenden, wobei verlustbehaftete Schritte übersprungen werden, es sei denn, der Operator hat sich dafür entschieden. Senden Sie den Header, um den Plan für eine HTTP-Anfrage zu überschreiben, oder beim Codex Responses WebSocket Handshake, um die Überschreibung für jede Runde dieser Verbindung festzulegen. Die globalen und tastenbezogenen Aus-Schalter gelten weiterhin; Ein Header kann die Komprimierung nicht wieder aktivieren. Ein Schlüssel mit einer expliziten Engine-Liste schränkt die Engines ein, die die Anfrage verwenden kann.

| Wert          | Wirkung                                                                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `off`         | Keine Komprimierung für diese Anfrage.                                                                                                            |
| `default`     | Das vom Panel abgeleitete Standardprofil (ignoriert das aktive Profil). Verlustbehaftete Motoren werden weggelassen.                              |
| `safe`        | Verwenden Sie den konfigurierten Plan ohne verlustbehaftete Schritte.                                                                             |
| `allow-lossy` | Behalten Sie den Operatorplan dieser Anfrage bei, einschließlich Zusammenfassungen, Relevanzfiltern und Stiländerungen.                           |
| `engine:<id>` | Eine einzelne Engine, wenn aktiviert, z. B. `engine:rtk`. Dies ist das Opt-in pro Anfrage für diese Engine.                                       |
| `<combo>`     | Eine benannte Kombination, die zuerst nach dem Namen (ohne Berücksichtigung der Groß- und Kleinschreibung) und dann nach der ID abgeglichen wird. |

Beispielsweise wählt `x-omniroute-compression: engine:codex-responses` die Option „Aktiviert“ aus** Ausgabe des Antworttools** Motor. `x-omniroute-compression: allow-lossy` behält den konfigurierten Plan bei. Bare-Mode-Namen wie `standard` sind keine Selektoren, es sei denn, ein gespeichertes Komprimierungsprofil hat diesen Namen. Nicht erkannte Werte werden ignoriert, sodass die Anfrage der konfigurierten Richtlinie folgt.

Wenn ein verlustbehafteter Standard-, Auto-Trigger- oder Routing-Override herabgestuft wird, behält OmniRoute die erkannten verlustfreien Schritte aus der konfigurierten gestapelten Pipeline in der richtigen Reihenfolge. Es greift nur dann auf `session-dedup → lite` zurück, wenn kein konfigurierter verlustfreier Schritt überlebt.

Das Einstellungsfenster** Effektive Pipeline** Die Vorschau zeigt den Plan für normale Anfragen und, falls konfiguriert, einen separaten Plan für Anfragen, die den Schwellenwert für die automatische Auslösung erreichen.

Der angewendete Plan wird im `X-OmniRoute-Compression: <mode>; source=<source>`-Antwortheader wiedergegeben, wobei `<source>` einer von `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` oder `off` ist.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Was geschützt wird

Die Komprimierungs-Engine **bewahrt immer Folgendes:**

- ✅ Codeblöcke (umschlossen und inline)
- ✅ URLs und Dateipfade
- ✅ JSON-Strukturen und strukturierte Daten
- ✅ Bezeichner und geschützte technische Tokens
- ✅ Mathematische Ausdrücke
- ✅ Definitionen von Tool-/Funktionsaufrufen
- ✅ System-Prompts (im Lite-Modus)

Die Wiederherstellung von RTK-Rohausgaben schwärzt gängige API-Schlüssel, Bearer-Tokens, Slack-Tokens, AWS-Zugriffsschlüssel,
Passwörter, Tokens und Geheimnisse, bevor irgendetwas dauerhaft gespeichert wird.

---

## Komprimierungsstatistiken

Jede komprimierte Anfrage enthält Statistiken in den Serverprotokollen:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Phasen-Roadmap

| Phase    | Modi                                                                                                                                                           | Status            |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Phase 1  | Off, Lite                                                                                                                                                      | ✅ Veröffentlicht |
| Phase 2  | Standard, Aggressive, Ultra                                                                                                                                    | ✅ Veröffentlicht |
| Phase 3  | RTK, Stacked, Komprimierungskombinationen                                                                                                                      | ✅ Veröffentlicht |
| Phase 4  | Ausgabestile, SLM-Tier Ultra, Evaluierungs-Harness                                                                                                             | ✅ Veröffentlicht |
| Phase 4C | Adaptives Kontextbudget („Regler“) — Berechnungs-Engine + API (`contextBudget` bei `PUT /api/settings/compression`) + Modus-/Richtliniensteuerung im Dashboard | ✅ Veröffentlicht |

---

## Danksagungen

Die Komprimierungsregeln des Standard-Modus sind von **[Caveman](https://github.com/JuliusBrussee/caveman)** von **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) inspiriert — dem viralen Projekt „why use many token when few token do trick“. Caveman gibt `~75%` weniger Ausgabe-Tokens, eine durchschnittliche Ausgabeeinsparung von `65%` in Benchmarks, eine Ausgabespanne von `22-87%` und ein Tool zur Eingabekomprimierung von `~46%` an.

Der RTK-Modus ist von **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** von **[RTK AI](https://github.com/rtk-ai)** inspiriert — dem Hochleistungsprojekt zur Komprimierung von Befehlsausgaben für Terminal-, Build-, Test-, Git- und Tool-Ausgabefilterung. RTK gibt Einsparungen von `60-90%` an, wobei die Beispielsitzung in der README eine Einsparung von `~80%` zeigt.

---

## Fortschrittliche Kompressionssysteme

Über die oben beschriebenen 7 Modi hinaus (die Quelle akzeptiert auch die Modi `codex-responses` und `omniglyph`, die in diesem Handbuch nicht behandelt werden) behandeln die folgenden Abschnitte Funktionen, die innerhalb oder neben diesen Modi funktionieren: Tool-Ergebniskomprimierung und progressive Alterung sind Schritte 1 und 2 der aggressiven Engine (aggressiver Modus und ein `aggressive` Schritt einer gestapelten Pipeline), die gestapelte Pipeline ist die Art und Weise, wie der gestapelte Modus ausgeführt wird, und die Cache-Aware-Komprimierung stuft `aggressive` und `ultra` auf `standard` für Caching-Anbieter während der Komprimierung herab ist aktiviert, und Caveman-Ausgabemodus und -Ausgabestile sind optionale, standardmäßig deaktivierte System-Eingabeaufforderungsanweisungen, die die Ausgabe des Modells formen, anstatt die Anforderung zu komprimieren.

### Cache-fähige Komprimierung

Einige Anbieter (wie Anthropic mit promptem Caching) unterstützen** sofortiges Caching** , wodurch sie Teile der Eingabeaufforderung zwischenspeichern können, um Kosten und Latenz zu reduzieren. Wenn Caching aktiviert ist, kann tatsächlich eine aggressive Komprimierung erfolgen** verletzt** Leistung, da es die zwischengespeicherten Token ändert und den Cache ungültig macht.

Das `cachingAware.ts` Modul löst dies durch** Erkennen des Caching-Kontexts** Und** Anpassen der Komprimierungsstrategie** entsprechend.

#### Wie es funktioniert

1. **Caching-Kontext erkennen** — Durchsucht den Anforderungstext nach `cache_control` Markierungen
2. **Identifizieren Sie Caching-Anbieter** — Prüft, ob der Zielanbieter Caching unterstützt
3. **Strategie anpassen** — stuft `aggressive`/`ultra` für Caching-Anbieter auf `standard` herab
4. **Systemaufforderung überspringen** —-Systemaufforderungen werden normalerweise zwischengespeichert, komprimieren Sie sie also nicht

Der Strategiehelfer gibt auch ein `deterministicOnly` Flag zurück, aber der Planersteller verwendet nur die Strategie — nichts Downstream liest das Flag heute.

#### Codebeispiel

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Wann zu verwenden

Cache-fähige Komprimierung ist** immer an** — keine Konfiguration erforderlich. Es wird immer dann aktiviert, wenn die Komprimierung aktiviert ist und der Zielanbieter Prompt-Caching unterstützt (Anthropic, OpenAI usw.). Explizite `cache_control` Marker sind nicht erforderlich, — ein Caching-Anbieter allein das Downgrade auslöst und Marker allein dies niemals tun (Markererkennung speist Cache-Telemetrie, nicht die Strategieentscheidung).

OpenRouter gilt nur für `anthropic/*` Modelle als Caching-Anbieter: Anfragen behalten die vom Client gesendeten `cache_control`-Haltepunkte (höchstens 4) und der Wächter schützt das Präfix, während jede andere OpenRouter Familie (`openai/`, `google/`, `qwen/`, …) entfernt und ungeschützt bleibt.

#### Präfixstabilität (rollende Haltepunkte)

Ein Anbieter ordnet ein zwischengespeichertes Präfix anhand des Inhalts zu, nicht anhand der Position des Haltepunkts —, sondern der Haltepunkt entscheidet, welches Präfix zwischengespeichert wird** überhaupt** . Wenn ein Client seinen Haltepunkt jede Runde verschiebt (Claude Code markiert die vorletzte Nachricht), erzeugt eine Transformation, die sich auf einem markierten Block anders verhält, einen Textkörper, dessen frühe Nachrichten sich ändern, wenn die Markierung vorrückt. Der Anbieter stimmt dann nur bis zum letzten Haltepunkt überein, der noch mit — übereinstimmt. Normalerweise fordert das System — auf und rechnet danach alles neu ab.

Die Kompression muss daher a bleiben** reine Funktion des Inhalts** : `cache_control` handelt es sich um Metadaten, die unberührt weitergegeben werden und niemals einen Grund darstellen, einen Block zu überspringen. Diese Regel bindet die Engines pro Nachricht. `session-dedup` (Inhalt, der in dieser Sitzung bereits gesendet wurde), `read-lifecycle` (erst nachdem ein späterer read/write denselben Pfad berührt) und progressives Altern (Wendeentfernung) sind keine Funktionen der Nachricht allein, weshalb diese IDs außerhalb der deterministischen Memo-Whitelist (`open-sse/services/compression/resultMemo.ts:59`) liegen. Aus diesem Grund komprimiert `open-sse/services/compression/engines/rtk/index.ts` ein markiertes `tool_result` genauso wie ein unmarkiertes (Regression: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), und die Live-Zone (`liveZone.ts`) erzwingt dieselbe Regel eine Ebene höher, indem sie ein eingefrorenes, bytestabiles Präfix wiederverwendet und nur die Markierungen der aktuellen Anfrage überlagert.

### Progressives Altern

Bei langen Gesprächen häufen sich viele Nachrichtenwechsel an, ältere Gesprächsrunden verlieren jedoch an Relevanz. Das `progressiveAging.ts` Modul** Degradiert Nachrichten je nach Abbiegeentfernung** (Entfernung gemessen vom Ende des Gesprächs). Mit den ausgelieferten Standardeinstellungen (`verbatim: 2, light: 2, moderate: 3`):

- **Letzte 2 Runden (Distanz ≤ 2)** : Wörtlich gehalten
- **Distanz 3** : Caveman-Komprimierung (Füllerentfernung)
- **Abstand 4 +** : Assistentennachrichten zusammengefasst; Benutzernachrichten werden auf die erste Zeile reduziert und sind auf 120 Zeichen begrenzt. andere Rollen unberührt. Systemansagen, bereits veraltete Nachrichten und die neueste Benutzernachricht werden unabhängig von der Entfernung immer wörtlich beibehalten. Es wird nichts komplett gelöscht und das `light` Band ist mit den ausgelieferten Standardeinstellungen (`light` gleich `verbatim`) nicht erreichbar.

#### Codebeispiel

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Wann zu verwenden

Progressives Altern ist** immer an** Für `aggressive` Modus — ist es Schritt 2 von `compressAggressive()`. Im Ultra-Modus wird es nicht ausgeführt. Es ist besonders wirksam für:

- Lang laufende Codierungssitzungen
- Mehrtägige Gespräche
- Agentische Workflows mit vielen Tool-Aufrufen

### Caveman-Ausgabemodus

Caveman-Ausgabemodus hinzugefügt** Anweisungen zur Systemaufforderung** die das Modell selbst um `full` prägnante Ausgabe bitten — `ultra` `lite` Ebene verlangt nach prägnanten Antworten, die ganze Sätze enthalten. Anweisungen fragen nur, sie können es nicht garantieren. Anfragen erhalten sie über `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` löst zunächst die Auswahl mit dem Back-Compat-Shim (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`) auf, der, während `outputStyles` leer ist, ein aktiviertes `cavemanOutputMode` dem `terse-prose`-Ausgabestil bei `cavemanOutputMode.intensity` zuordnet (siehe Back-compat unten); Eine nicht leere `outputStyles` Auswahl wird unverändert verwendet, und `cavemanOutputMode.enabled` und `intensity` haben dann keine Wirkung, während die `autoClarity` Umschaltung weiterhin gilt. `outputMode.ts` enthält die Anweisungstexte (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), die Inhaltsumgehung und den Platzierungshelfer, den die Injektion verwendet; Sein eigener `applyCavemanOutputMode()` Injektor hat keinen Produktionsaufrufer.

#### Wie es funktioniert

Dieser Modus komprimiert die Eingabe nicht. Es fügt der Systemeingabeaufforderung einen Anweisungsblock hinzu (siehe Funktionsweise der Injektion weiter unten), und jeder für die Anforderung ausgewählte Eingabekomprimierungsmodus wird anschließend weiterhin auf dem Hauptteil ausgeführt, der jetzt den Block trägt. Vor der Klausel über gemeinsame Grenzen, mit der jede Ebene endet, lautet die englische `full` Ebene:

> „Reagieren Sie knapp wie ein schlauer Höhlenmensch. Löschen Sie Artikel (a/an/the), Füllmaterial (just/really/basically/actually/simply), Höflichkeiten, Absicherungen. Fragmente OK. Kurze Synonyme (groß, nicht umfangreich, reparieren, nicht implementieren). Halten Sie alle technischen Inhalte, Codes, Fehler, URLs und Bezeichner genau.“

Dies funktioniert besonders gut für:

- Codegenerierung (kürzere Ausgabe = weniger Token)
- Kurze Fragen und Antworten (keine ausführlichen Erklärungen erforderlich)
- Stapelverarbeitung (Durchsatz maximieren)

#### Wann zu verwenden

Der Caveman-Ausgabemodus ist** Opt-in** . Wenn die Komprimierung aktiviert ist (`enabled: true`, der Hauptschalter auf der Seite „Komprimierungseinstellungen“), schalten Sie sie mit `cavemanOutputMode.enabled` ein. `intensity` wählt `lite`, `full` oder `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Eine Komprimierungskombination** Ausgabemodus** toggle (`outputMode`, Ebene in `outputModeIntensity`) setzt den gleichen Schalter für die Anforderungen, auf die Combo angewendet wird, und das `omniroute_set_compression_engine` MCP Tool schreibt ihn über sein boolesches `outputMode` Argument. Eine nicht leere `outputStyles` Auswahl hat Vorrang vor diesem Schalter. Aktivieren Sie im Dashboard die** Knappe Prosa** Der Ausgabestil fügt denselben Block ein (siehe Ausgabestile unten).

### Ausgabestile (Katalog)

Der obige Caveman-Ausgabemodus ist der** Legacy-Single-Style-Pfad** . Phase 4 verallgemeinerte es in einen Katalog zusammensetzbarer Ausgabestile: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Bei jedem Stil handelt es sich um eine systemgesteuerte Anweisung, die das Modell selbst um eine günstigere Ausgabe bittet. Stile können gemeinsam aktiviert werden und werden in der Katalogreihenfolge eingefügt.

| Stil                                     | `id`            | Was es bewirkt                                                                                                                                                                                                                                                | Unterrichtssprachen                           |
| ---------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Knappe Prosa                             | `terse-prose`   | Drop filler/articles/hedging; Halten Sie den technischen Inhalt genau. Gleicher Text wie im alten Caveman-Ausgabemodus (referenziert, nicht neu eingegeben).                                                                                                  | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Weniger Code                             | `less-code`     | YAGNI-Leiter: kleinste Arbeitsänderung, keine ungefragten Abstraktionen.                                                                                                                                                                                      | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Pferdeschwanz (fauler Senior-Entwickler) | `ponytail`      | „Der beste Code ist der Code, der nie geschrieben wurde“: Wiederverwendung >-Rewrite, Grundursache für > Symptom, kürzester Arbeitsunterschied.                                                                                                               | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Ich habe ADHD (Action-First)             | `i-have-adhd`   | Aktion zuerst (command/path/snippet vor Prosa), nummerierte begrenzte Schritte, ONE konkreter nächster Schritt, kein preamble/recap/closers. Angepasst von [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop- UI-Filter                      | `antislop-ui`   | Jede visuelle Technik muss einen Zwecktest bestehen (Hierarchie, Identität, Lesbarkeit); Kein Standard- gradients/glass/glow, begrenzte Palette, keine Vorlagenlayouts. Beide Antislop-Stile fügen eine Grenze ohne Dead-Controls/No-Fabricated-Claims hinzu. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop-Kopie und menschlicher Filter   | `antislop-copy` | Spezifischer Text (kein Geviertstrich, generisches CTAs, Schlagworte, Chatbot-Abschlüsse, erfundene Fakten) plus Personenregeln: WCAG AA Kontrast, sichtbarer Fokus, Tastaturreichweite, empty/loading/error Zustände, mobiler Reflow.                        | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Terse CJK (文言)                         | `terse-cjk`     | `full`/`ultra`-Antwort in klassischem Chinesisch (文言); `lite` bittet nur um kurze Antworten ohne Funktionswörter, Höflichkeiten oder Ausschmückungen.                                                                                                       | zh (lokal begrenzt, siehe unten)              |

Jeder Stil enthält drei Intensitätsstufen — `lite`, `full`, `ultra` — und jede Stufe endet mit der Shared-Begrenzungs-Klausel (`SHARED_BOUNDARIES` in `outputMode.ts`), die Codeblöcke, Dateipfade, Befehle, Fehler und URLs genau hält. Die Texte `terse-prose` und `terse-cjk` Ebene fügen dieser Liste Bezeichner hinzu.

`terse-cjk` ist an zwei Stellen lokal an `zh` gebunden. Die Seite „Komprimierungseinstellungen“ listet ihre Zeile nur auf, wenn die Dashboard UI Sprache Chinesisch (`zh-CN` oder `zh-TW`) ist, und `applyOutputStyles()` fügt sie nur ein, wenn die aufgelöste Sprache der Anfrage (siehe Sprachauswahl unten) `zh` ist. Durch das Ausblenden der Zeile wird eine gespeicherte `terse-cjk` Auswahl nicht gelöscht: Die Einstellungen API akzeptieren jede Stil-ID und das Speichern anderer Stile auf der Seite behält sie bei. Zum Zeitpunkt der Anforderung ist die `applyOutputStyles()` Sprachprüfung das einzige Gebietsschema-Gate.

#### So funktioniert die Injektion

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) löst die Auswahl anhand des Katalogs auf (unbekannte IDs und nicht mit dem Gebietsschema übereinstimmende Stile werden verworfen, es kommt nie zu einem Fehler; eine Auswahl, die in keinen Stil aufgelöst wird, lässt den Hauptteil unverändert und wird als `no_styles` übersprungen), verkettet die ausgewählten Anweisungen in der Katalogreihenfolge und hängt die Begrenzungsklausel an** einmal** (plus die Sicherheitsklausel `SAFETY_BOUNDARIES` oder ihre Übersetzung, wenn `less-code` oder `ponytail` ausgewählt ist) und beginnt den Block mit einem einzelnen Idempotenzmarker (`[OmniRoute Output Styles]`), sodass eine erneute Anwendung ein No-Op ist. Wenn die aufgelöste Sprache (siehe Sprachauswahl unten) über eine Übersetzung verfügt, wird die lokalisierte Anweisung anstelle von Englisch eingefügt.

Die Idempotenzprüfung wird vor der Inhaltsumgehung ausgeführt. Wenn die `[OmniRoute Output Styles]` Markierung bereits im `system`-Feld der obersten Ebene, in einer Systemnachricht mit Zeichenfolgeninhalt oder im `instructions` Antwortfeld für das entsprechende Anforderungsformat angezeigt wird, bleibt der Text unverändert als `already_applied`. Der** Auto-Clarity-Bypass** toggle (`cavemanOutputMode.autoClarity`, standardmäßig aktiviert) überprüft menschlichen Benutzertext auf Sicherheits-, irreversible Aktions-, Klarstellungs- oder reihenfolgerelevante Schlüsselwörter. Es überspringt Assistentenantworten, Tool-Ausgaben und nutzt `<system-reminder>` Segmente im Benutzertext. Der ursprüngliche Erinnerungstext erreicht das Modell weiterhin. Standardmäßig entscheidet in jeder Runde der neueste menschliche Text. Wenn `cavemanOutputMode.cacheStableDecision` aktiviert ist (standardmäßig deaktiviert; stellen Sie es über `PUT /api/settings/compression` ein), ermöglicht eine Anfrage, deren Ziel das Zwischenspeichern von Eingabeaufforderungen unterstützt oder die eine Cache-Markierung trägt, dass die erste menschliche Eingabeaufforderung die Auswahl für die Konversation festlegt. Spätere Textaufforderungen behalten dann das gleiche Systempräfix und die bestehenden Sicherheitsgrenzen des Stils bei. Wenn Sie Auto-Clarity deaktivieren, wird die Schlüsselwortprüfung übersprungen. Anfragen, die Medien enthalten, überspringen weiterhin die Stilinjektion, um die multimodale Erdung aufrechtzuerhalten.

Wenn die Umgehung eine Abzweigung mit Nachrichten durchlässt, verwendet `placeSystemInstruction()` den ersten übereinstimmenden Ort:

1. Eine führende Systemmeldung mit Zeichenfolgeninhalt: Der Block wird nach seinem Text angehängt.
2. Das `system`-Feld der obersten Ebene: Der Block wird nach dem Text einer Zeichenfolge angehängt oder als neuer Textblock zu einem Inhaltsblock-Array hinzugefügt.
3. Die erste spätere Systemmeldung mit String-Inhalt: Der Block wird nach seinem Text angehängt.
4. Eine zwischenspeicherbare Claude Messages Anfrage ohne Systemaufforderung mit aktiviertem `cacheStableDecision` : Das neue `system` Feld der obersten Ebene behält den Block im Präfix.
5. Eine zwischenspeicherbare Chat-Abschlussanfrage ohne Systemaufforderung mit aktiviertem `cacheStableDecision` : Eine führende Systemnachricht hält den Block an derselben Position.
6. Andernfalls fügen Sie eine abschließende Systemmeldung an. Claude-Übersetzung behandelt dies gemäß der System-Turn-Richtlinie der Route.

Für einen Antworttext überprüft Auto-Clarity die `input` Zeichenfolge oder der menschliche Benutzer gibt ein `input` Array ein. Der Block wird an die `instructions` Zeichenfolge angehängt oder wird zu `instructions`, wenn der Körper `input` trägt und keine `instructions` Zeichenfolge hat. Ein Körper ohne ein String- `instructions` Feld oder einen String oder ein Array `input` bleibt unverändert und wird als `no_messages` übersprungen.

#### So aktivieren Sie

Im Dashboard:** Komprimierungskontext → Komprimierungseinstellungen** (`/dashboard/context/settings`), Abschnitt „Ausgabestile“: eine Zeile pro Stil mit einem on/off-Schalter und einer Ebenenauswahl. Stile werden eingefügt, während die Komprimierung selbst aktiviert ist (der Master-Schalter der Seite, `enabled`). Der** Auto-Clarity-Bypass** Der Schalter befindet sich auf der** Höhlenmensch** Seite (`/dashboard/context/caveman`), in seiner** Ausgabemodus** Karte. Programmgesteuert behält die Komprimierungskonfiguration die Auswahl bei:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Rückkompatibilität: Während `outputStyles` leer ist, wird die alte `cavemanOutputMode.enabled` Einstellung `terse-prose` bei `cavemanOutputMode.intensity` zugeordnet. Der Block beginnt dann mit der `[OmniRoute Output Styles]`-Markierung, wo der alte `applyCavemanOutputMode()` Injektor `[OmniRoute Caveman Output Mode]` geschrieben hat. Unterhalb der Markierung entspricht der Text der Legacy-Injektion in en, pt-BR, es, de, fr, it, ru, id und vi; in ja und zh enthält es ein zusätzliches Leerzeichen vor der Boundary-Klausel. `terse-prose` übersetzt in pt-BR, es, de, fr, it, ru, zh, ja, id und vi, sodass eine Anfrage, deren aufgelöste Sprache `hu` ist, den englischen Text erhält, während der alte Injektor seinen ungarischen Text verwendet hat.

Sprachauswahl im Ausgabestil (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): Wenn `languageConfig.enabled` aktiviert ist, tastet `autoDetect` menschlichen Benutzertext von `messages` oder Responses `input` ab und führt den Sprachdetektor der Caveman-Engine aus (`detectCompressionLanguage()`). Es liest die neueste texthaltige Benutzeraufforderung oder die erste auf einer zwischenspeicherbaren Anfrage, wenn `cavemanOutputMode.cacheStableDecision` aktiviert ist. Der Detektor gibt `zh` für Text mit Han-Zeichen und ohne Kana zurück; andernfalls wird derjenige von `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` und `id` zurückgegeben, der die meisten Hinweisübereinstimmungen hat, und `en` wenn keiner mit —-Text übereinstimmt, den er nicht klassifizieren kann, erhält Englisch, niemals `defaultLanguage`, und `vi` wird nie erkannt, obwohl die Stile `vi`-Text liefern. Wenn die Anfrage keinen menschlichen Benutzertext enthält oder `autoDetect` deaktiviert ist, gilt `defaultLanguage` und dann Englisch. Wenn `languageConfig.enabled` deaktiviert ist, ist die Sprache Englisch —, es sei denn, es wird eine Komprimierungskombination auf die Anfrage angewendet (eine Kombination, die der Routing-Kombination der Anfrage zugewiesen ist oder auf die standardmäßige Komprimierungskombination chatCore für die integrierte gestapelte Pipeline zurückgreift): Durch Anwenden einer Kombination wird `languageConfig.enabled` für diese Anfrage aktiviert und `defaultLanguage` aus den Sprachpaketen der Kombination festgelegt (der gespeicherte Wert, wenn es sich um eines der Pakete der Kombination handelt, andernfalls das erste Paket der Kombination, das standardmäßig `en` ist), während die gespeicherte Kombination aktiviert ist `autoDetect` (standardmäßig aktiviert) gilt weiterhin. Die Caveman-Eingabe-Engine wählt ihre Regelpaketsprache — je nach Textteil unterschiedlich aus und schaltet bei deaktivierter automatischer Erkennung auf `enabledPacks` um.

Die Stil- ×-Sprachmatrix wird durch `tests/unit/compression/output-styles-i18n-matrix.test.ts` gepinnt: Jeder Katalogstil benötigt einen Eintrag im `BASELINE_LANGUAGES` des Tests; Ein Stil, der nicht lokal begrenzt ist, muss eine pt-BR-Übersetzung liefern (der gebietsgebundene `terse-cjk` ist von dieser Regel ausgenommen), es sei denn, er ist in `KNOWN_ENGLISH_ONLY` aufgeführt, das nur Stile ohne Übersetzungen enthalten darf. — Ein aufgelisteter Stil, der über eine Übersetzung verfügt, besteht den Test nicht. und ein Stil besteht den Test nicht, wenn er eine Sprache verliert, die in seinem `BASELINE_LANGUAGES` Eintrag aufgeführt ist. Informationen zum Hinzufügen eines Stils finden Sie [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Tool-Ergebniskomprimierung

`compressToolResult()` in `open-sse/services/compression/toolResultCompressor.ts` komprimiert Tool-Ergebnistext mit** 5 Strategien** . Es probiert sie in dieser Reihenfolge aus und die erste aktivierte Strategie, deren Prüfung mit dem Inhalt übereinstimmt, entscheidet über das Ergebnis:

1. **`fileContent`** : Inhalt von 3 oder mehr Zeilen, in dem mindestens eine Zeile, ohne Berücksichtigung des führenden Einzugs, mit `import`, `export`, `function`, `class`, `const`, `let`, `var` oder `return` (dem Schlüsselwort plus einem Leerzeichen) oder mit `if`, `for` oder `while` gefolgt von `(` oder einem Leerzeichen gefolgt von `(` beginnt, behält seine ersten 20 und letzten 5 Zeilen bei, wobei die Mitte weggelassen wird markiert.
2. **`grepSearch`** : Inhalt mit mindestens einer Zeile der Form `<path>:<digits>:`, wobei der Text vor dem ersten Doppelpunkt kein Leerzeichen enthält, behält nur diese Zeilen, höchstens 30, gefolgt von der Anzahl aller weiteren Übereinstimmungen und der Liste der übereinstimmenden Dateien; jede zweite Zeile wird gelöscht. Eine solche Zeile reicht aus, um die Strategie auszulösen, daher zählt auch eine Protokollzeile, die mit einem Zeitstempel wie `12:30:45` beginnt.
3. **`shellOutput`** : Eine Ausgabe, die eine ANSI CSI Sequenz (`ESC[` dann Ziffern oder Semikolons, dann ein Buchstabe, wie bei Farbcodes) oder ein `$` gefolgt von einem Leerzeichen an einer beliebigen Stelle im Text enthält, verliert diese Sequenzen (andere Escapezeichen wie `ESC[?25l` oder eine OSC-Fenstertitelsequenz werden beibehalten) und behält die letzten 50 Zeilen bei, wobei aufeinanderfolgende wiederholte Zeilen reduziert werden. Da diese Prüfung vor `json` und `errorMessage` ausgeführt wird, erreicht JSON oder eine Fehlerausgabe, die ein solches `$` enthält, diese niemals, solange `shellOutput` aktiviert ist.
4. **`json`** : Eine JSON Nutzlast mit mehr als 2.000 Zeichen, die mit `{` oder `[` (nach optionalem Leerzeichen) beginnt und analysiert wird, wird zusammengefasst: Ein Array mit mehr als 7 Elementen behält seine ersten 5 und letzten 2 Elemente sowie seine Gesamtanzahl, und ein Objekt behält seine ersten 20 Schlüssel, wobei jeder verschachtelte Objekt- oder Array-Wert durch einen `{…N keys}` Platzhalter (bei einem Array ist N seine Länge) und eine `_remaining_<N>_keys` Markierung ersetzt wird, die die Schlüssel zählt, die über das erste hinaus fallengelassen wurden 20. Skalare Werte werden als Ganzes kopiert, sodass ein Objekt mit 20 Schlüsseln oder weniger und ohne verschachtelte Werte nur neu eingerückt wird — ein verkleinertes Objekt mehr Zeichen erhält und unverändert bleibt.
5. **`errorMessage`** : Ausgabe, die an beliebiger Stelle und in beliebiger Groß-/Kleinschreibung `error:`, `error` (das Wort gefolgt von einem Leerzeichen, wie in `no error found`), `[error]`, `exception:`, `exception` gefolgt von einem Leerzeichen, `[exception]` oder `traceback` enthält, behält ihre erste Zeile, die nächsten 10 Zeilen und die letzten 3, mit einer `… [N frames elided] …` Markierung anstelle der Zeilen dazwischen. Die Markierung erscheint nur, wenn mehr als 13 Zeilen auf die erste Zeile folgen, sodass die Fehlerausgabe von 14 Zeilen oder weniger nicht gekürzt wird (bei 12 oder 13 Zeilen werden die letzten 3 Wiederholungszeilen bereits beibehalten).

Nachdem eine Strategie übereinstimmt, auch wenn sie nichts spart, werden die späteren Strategien nicht ausprobiert. Wenn die Matching-Strategie keine geschätzten Token speichert (Länge ÷ 4, aufgerundet), — zum Beispiel eine codeähnliche Datei mit 25 Zeilen oder weniger oder ein JSON Array mit mehr als 2.000 Zeichen mit 7 Elementen oder weniger — behält die aggressive Engine das ursprüngliche Tool-Ergebnis bei: Beide Aufrufer (`compressAggressive()` und `compressAnthropicToolResultBlock()`) behalten das Original, wenn `saved` 0 oder weniger ist, während `compressToolResult()` selbst immer noch die Ausgabe dieser Strategie zurückgibt. Der Tool-Ergebnis-Schritt ist nicht das letzte Wort: Der Fallback-Summierer der Engine kann eine `tool` oder `function` Nachricht, die länger als 8.192 Zeichen ist (`maxTokensPerMessage`, 2.048, mal 4), immer noch kürzen.

#### Wann zu verwenden

Die Tool-Ergebniskomprimierung ist Schritt 1 der aggressiven Engine (`compressAggressive()` in `open-sse/services/compression/aggressive.ts`), daher wird sie im aggressiven Modus und in einem `aggressive` Schritt einer gestapelten Pipeline ausgeführt. Es komprimiert OpenAI-förmige `tool` und `function` Nachrichten und den Text in Anthropic `tool_result` Blöcken. Jede Strategie verfügt unter `aggressive.toolStrategies` über einen eigenen Schalter, der standardmäßig aktiviert ist. Im Dashboard befinden sich die Schalter auf der Caveman-Seite** Fortschrittlich** Ansicht, während die Komprimierung aktiviert ist und der Standardmodus „Aggressiv“ ist.

### Gestapelte Pipeline

Der gestapelte Modus wird ausgeführt** mehrere Motoren nacheinander** — normalerweise zuerst RTK (60–90 % Einsparungen bei der Werkzeugausgabe), dann Caveman für den restlichen Text (~ 46 % Eingabeeinsparungen). Komponiert, das ist das** 78-95 % zulässiger Bereich** (siehe Upstream-Einsparungsrechnung oben): `1 - (1 - 0.60..0.90) × (1 - 0.46)` beträgt ≈ durchschnittlich 89 %.

#### Wie es funktioniert

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Wann zu verwenden

Verwenden Sie den Stapelmodus für:

- Toollastige Arbeitsabläufe (agentische Codierung, Recherche)
- Kostensensitive Batch-Verarbeitung
- Wenn Sie maximale Token-Einsparungen benötigen

Gestapelte Pipelines werden über die globale `stackedPipeline` Komprimierungseinstellung oder über eine benannte Komprimierungskombination konfiguriert, die einer Routing-Kombination zugewiesen ist (siehe Per-Combo-Override oben) — nicht über eine automatische Kombination `modePack` (dieses Feld gewichtet nur die Auswahl des automatischen Kombinationsmodells neu und `stacked` ist kein gültiger Paketname).

---

## Überschreibungen für Komprimierungskombinationen

Sie können den globalen Komprimierungsmodus **pro Kombination** überschreiben, um das Verhalten
für verschiedene Anwendungsfälle gezielt anzupassen:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Dies ist in folgenden Fällen nützlich:

- **Coding-Kombinationen**: Verwenden Sie den Modus `aggressive` für lange Sitzungen
- **Kombinationen für schnelle Fragen und Antworten**: Verwenden Sie den Modus `lite` für schnelle Antworten
- **Werkzeugintensive Kombinationen**: Verwenden Sie den Modus `stacked` für maximale Einsparungen
- **Produktionskombinationen**: Deaktivieren Sie die Überschreibung für Anbieter mit Caching — die stets aktive
  Cache-bewusste Anpassung stuft `aggressive`/`ultra` automatisch auf `standard` herab
  (es gibt keinen auswählbaren Modus `cache-aware`)

---

## Siehe auch

- [Umgebungskonfiguration](../reference/ENVIRONMENT.md) — Umgebungsvariablen für die Komprimierung
- [Architekturleitfaden](../architecture/ARCHITECTURE.md) — Interna der Komprimierungspipeline
- [Benutzerhandbuch](../guides/USER_GUIDE.md) — Erste Schritte mit der Komprimierung
- [RTK-Komprimierung](./RTK_COMPRESSION.md) — RTK-Filter, Vertrauensmodell, Prüf-Gate, Wiederherstellung der Rohausgabe
- [Komprimierungs-Engines](./COMPRESSION_ENGINES.md) — Caveman, RTK, Stacked, APIs, MCP, Dashboard
- [Format der Komprimierungsregeln](./COMPRESSION_RULES_FORMAT.md) — JSON-Format für Regelpakete
- [Sprachpakete für die Komprimierung](./COMPRESSION_LANGUAGE_PACKS.md) — Sprachspezifische Caveman-Regeln
