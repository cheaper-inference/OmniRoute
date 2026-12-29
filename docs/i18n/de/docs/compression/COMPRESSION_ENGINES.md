# Compression Engines (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_ENGINES.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_ENGINES.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_ENGINES.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_ENGINES.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_ENGINES.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_ENGINES.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_ENGINES.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_ENGINES.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_ENGINES.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_ENGINES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_ENGINES.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_ENGINES.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_ENGINES.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_ENGINES.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_ENGINES.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_ENGINES.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_ENGINES.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_ENGINES.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_ENGINES.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_ENGINES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_ENGINES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_ENGINES.md)

---

Die OmniRoute-Komprimierung basiert auf Engine-Verträgen. Ein Modus kann eine Engine direkt
ausführen (`caveman` oder `rtk`) oder eine deterministische gestapelte Pipeline, die mehrere Engines nacheinander ausführt.

## Modi

| Modus        | Engine-Pfad                                                                                           | Vorgesehene Eingabe                                            |
| ------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `off`        | keiner                                                                                                | Exakte Beibehaltung des Prompts                                |
| `lite`       | Caveman-Lite-Hilfsfunktionen                                                                          | Risikoarme, stets aktive Bereinigung                           |
| `standard`   | Caveman                                                                                               | Verdichtung natürlichsprachlicher Prompts                      |
| `aggressive` | Caveman + Verlaufs-/Tool-Zusammenfasser                                                               | Lange Chat-Sitzungen                                           |
| `ultra`      | Caveman + Bereinigungs-Hilfsfunktionen                                                                | Wiederherstellung bei Erreichen des Kontextlimits              |
| `rtk`        | RTK                                                                                                   | Terminal-, Shell-, Build-, Test- und Git-Ausgaben              |
| `omniglyph`  | OmniGlyph                                                                                             | Kontext als Bild über die native Provider-Schnittstelle        |
| `stacked`    | Pipeline. Standardmäßig verwendet die Anfrage `session-dedup -> lite`. `rtk -> caveman` ist optional. | Gemischte Tool-Protokolle und Fließtext, maximale Einsparungen |

### OmniGlyph-Komprimierungsprofile

Die `omniglyph`-Engine (Paket `omniglyph`, 1.4.0+) akzeptiert ein benanntes semantisches Profil, das
global über `omniglyph.profile` in den Komprimierungseinstellungen oder pro Schritt über die
Schrittkonfiguration der gestapelten Pipeline festgelegt wird:

| Profil        | Grenze                                                                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aggressive`  | Standard. Die Richtlinie, die den veröffentlichten Messbelegen zugrunde lag — wandelt Systemkontext, Tool-Dokumentation und umfangreichen Verlauf in Bilder um |
| `balanced`    | Belässt den aktuellen Zustand im nativen Format, schützt die letzten 8 Gesprächsrunden und fasst ältere abgeschlossene Verläufe zusammen                       |
| `coding-safe` | Belässt Autoritätsvorgaben, Tool-Schemata und aktuelle Tool-Ausgaben im nativen Format und schützt die letzten 12 Gesprächsrunden                              |
| `passthrough` | Leitet ohne Transformation weiter; die Engine wird übersprungen                                                                                                |

Das Profil ist eine **Obergrenze, keine Untergrenze**: `mergeCompressionProfileOptions` im Paket
verhindert, dass eine Überschreibung durch den Aufrufer einen vom Profil geschlossenen verlustbehafteten Pfad wieder öffnet. Daher kann ein schrittspezifisches
`preserveSystemPrompt: false` die Systemkomprimierung unter `coding-safe` nicht erneut aktivieren.

Messungen an dieser Codebasis zeigen: `coding-safe` und `balanced` erhöhen `minCompressChars` auf den
Maximalwert und belassen Systemkontext, Tool-Schemata und Tool-Ergebnisse im nativen Format. Daher endet eine Sitzung, in der sich
noch kein Verlauf angesammelt hat, bei `below_min_chars`, und die Engine transformiert nichts. Deshalb
ist `aggressive` statt des sichersten Profils die Standardeinstellung.

Das Paket bestimmt seinen eigenen Modellumfang und sein Profil aus seiner Umgebungskonfiguration.
OmniRoute delegiert diese Entscheidung niemals: Der Adapter legt die Modellbeschränkung auf den
restriktivsten Umfang des Pakets fest, sodass Host-Umgebungseinstellungen die Zulassungsliste nur einschränken, aber niemals
über die von OmniRoute gemessenen Belege hinaus erweitern können.

## Motorregister

Das Register befindet sich in `open-sse/services/compression/engines/registry.ts`. Engines legen einen gemeinsamen Vertrag offen:

- `id`: stabile Engine-ID wie `caveman` oder `rtk`
- `apply(text, config)`: Legacy-Ausführungspfad, der von gestapelten Pipelines verwendet wird
- `compress(input, config)`: Primärer Ausführungspfad, der Text- + Statistiken zurückgibt
- `getConfigSchema()`: Gibt die JSON-Schema-ähnliche Form einer gültigen Konfiguration zurück
- `validateConfig(config)`: gibt `{ valid, errors[] }` zurück

Bei der Registrierung wird `registerCompressionEngine(engine)` (oder `registerEngine` für fortgeschrittene Fälle) verwendet, das vor der Annahme `assertValidEngine()` und `validateConfig(defaultConfig)` aufruft. Verwenden Sie `unregisterCompressionEngine(id)`, um eine Engine zur Laufzeit zu entfernen.

`strategySelector.ts` registriert die integrierten Engines, bevor die Komprimierung ausgeführt wird. Dadurch können Vorschau, Laufzeitkomprimierung, Stapelmodus, Tests und zukünftige Engines denselben Ausführungspfad verwenden.

### MCP -Beschreibungskomprimierung (verwandt)

Eine separate Registrierung komprimiert die Metadaten MCP Tools auf Registrierungsebene — siehe `open-sse/mcp-server/descriptionCompressor.ts` und [MCP-SERVER.md](../frameworks/MCP-SERVER.md). Es verwendet Caveman-Regeln wieder, arbeitet jedoch mit Tool-Metadaten und nicht mit Anforderungsnutzdaten.

### Zusätzliche Einbaumotoren

Neben Caveman, RTK und LLMLingua-2 liefert die Registry mehrere spezialisierte verlustfreie/strukturelle Engines (die von gestapelten Pipelines, dem Spielplatz und Tests verwendet werden):

| Motor            | Ausweis          | Was es bewirkt                                                                                                                                                                                                                                                            |
| ---------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CCR              | `ccr`            | Content-Compress-Retrieve (H4): Ersetzt große zusammenhängende Textblöcke durch inhaltsadressierte Referenzen, sodass repeated/large Blöcke einmal gesendet und anschließend referenziert werden.                                                                         |
| Kopffreiheit     | `headroom`       | SmartCrusher (H3 + N5): verlustfreie tabellarische Komprimierung homogener JSON-Array-Nutzlasten in eine spaltenförmige `[N rows]` Form.                                                                                                                                  |
| Ionisator        | `ionizer`        | Head/middle/tail -Zeilenabtastung für sehr große homogene Blöcke, wobei die eliminierte Mitte als inhaltsadressierte CCR -Referenz gespeichert wird.                                                                                                                      |
| Sitzungs-dedup   | `session-dedup`  | Inhaltsadressierte Cross-Turn-Deduplizierung (TokenMizer-inspiriert): Eliminiert Text, der bereits in früheren Runden derselben Sitzung gesehen wurde.                                                                                                                    |
| Leselebenszyklus | `read-lifecycle` | Opt-in, standardmäßig deaktiviert. Reduziert ein Lese-Tool-Ergebnis zu einem kurzen Stub, sobald ein streng späteres Read/Write denselben Pfad berührt. Verlustbehaftet und semantisch: Es schreibt eine Nachricht neu, die bereits in einem früheren Zug gesendet wurde. |

**CCR Retrie-Protocol-Anweisung (#8033):** Wenn CCR zum ersten Mal ≥ 1 Block in einer Anfrage ersetzt, stellt die Engine eine einzelne, idempotente `system` -Nachricht voran (vorangestellt mit dem `[CCR protocol]` Sentinel), die dem Aufrufer die Markierung → Tool Contract“ beibringt: Was eine `[CCR retrieve hash=<24hex> chars=N]` Markierung bedeutet, dass der Hash wörtlich kopiert werden muss (alle 24 Hex-Zeichen, — falsch kopierte Hashes sind die wahrscheinliche Ursache für „Block nicht gefunden“-Fehler) und dass eine `[dedup:ref sha=...]` -Markierung „Schau zurück“ bedeutet Verlauf“, nicht „Werkzeug aufrufen“. Die Note wird eingespritzt** Nur wenn der vom Anrufer angekündigte `tools[]` beweist, dass er `omniroute_ccr_retrieve` tatsächlich erreichen kann** (`callerSupportsCcrRetrieve()` in `open-sse/services/compression/engines/ccr/protocolInstruction.ts`) — Ein einfacher OpenAI-kompatibler Aufrufer ohne dieses Tool erhält niemals eine Anweisung, etwas aufzurufen, das er nicht erreichen kann. Idempotenz wird erzwungen, indem der Nachrichtenverlauf vor dem Injizieren nach dem Sentinel durchsucht wird, sodass Multi-Turn-Anfragen (die frühere Nachrichten wiedergeben) die Notiz nicht einmal pro Runde stapeln.

### Relevanz

Die `compressToolResults` Schritteinstellung ist standardmäßig deaktiviert. Dieses verlustbehaftete Opt-In vergleicht Ergebnisse von Nur-Text- OpenAI -Chats und Anthropic Tools mit mindestens 1.000 Zeichen mit der letzten Benutzerrunde mit Text. Es sorgt dafür, dass die als Fehler markierten Ergebnisse und die Ausgabe, die wie der Quellcode aussieht, intakt bleiben. Leerzeilen, Markdown-Überschriften, Inline-Code, eingezäunte Codeblöcke und Zeilen mit Zahlen, Pfaden, URLs, Fehlerpräfixen, Stapelrahmen oder `key=value` Paaren bleiben außerhalb des Zeichenbudgets erhalten.

## Höhlenmensch

Der Caveman-Modus konzentriert sich auf die semantische Verdichtung normaler Prosa:

- bewahrt umzäunte Codeblöcke, URLs, JSON, Pfade und strukturierte Daten; Nicht abgegrenzter mehrzeiliger Code ist nur dann geschützt, wenn die überwiegende Mehrheit seiner Zeilen wie Code aussieht (`caveman.ts:241`).
- Entfernt Füllwörter, Absicherungen, wiederholten Kontext und ausführliche konnektive Formulierungen
- unterstützt sprachbasierte Dateiregelpakete in `open-sse/services/compression/rules/`
- bleibt über die alten Modi `standard`, `aggressive` und `ultra` verfügbar

Die Oberfläche des Armaturenbretts ist `Dashboard -> Context & Cache -> Caveman`.

Caveman Upstream meldet `~75%` weniger Ausgabetoken, `65%` durchschnittliche Ausgabeeinsparungen in Benchmarks mit einem `22-87%` Bereich und ein `~46%` -Eingabekomprimierungstool. OmniRoute verwendet die eingangsseitige Zahl von Caveman, wenn es gestapelte prompt/context Einsparungen dokumentiert; Der Caveman-Ausgabemodus bleibt eine separate Antwortverhaltensfunktion.

## RTK

RTK Modus konzentriert sich auf die Befehls- und Toolausgabe:

- Erkennt Ausgabeklassen wie `git status`, `git branch`, `git diff`, Vitest/Jest/Pytest, Cargo/Go -Tests, TypeScript/Vite/Webpack Builds, ESLint, npm audit/installs, Docker Protokolle, Shell `find`/`grep`, Stack-Traces und generische Protokolle
- wendet die integrierten JSON -Filter von `open-sse/services/compression/engines/rtk/filters/` an (führen Sie `ls open-sse/services/compression/engines/rtk/filters/*.json | wc -l` für die Zählung aus)
- unterstützt die deklarative Pipeline im RTK-Stil: ANSI -Stripping, Ersetzen, Match-Output-Kurzschluss, strip/keep Zeilen, zeilenweise Kürzung, head/tail/max-line -Kürzung und On-Empty-Fallback
- unterstützt vertrauenswürdige Projektfilter in `.rtk/filters.json` und globale Filter in `DATA_DIR/rtk/filters.json`
- Entfernt ANSI -Sequenzen, Fortschrittsgeräusche, wiederholte Zeilen und nicht hilfreiche Boilerplates
- Behält umsetzbare Fehler, Warnungen, Zusammenfassungen, geänderte Dateien und den Endkontext bei
- Behält die Laufergebniszeilen (`VET_OK`, `exit code 0`, `SUCCESS`, seine eigenen `[rtk:...]` Marker) über die Zeilenstufen hinweg bei: Bisher waren nur Diagnosen `error`/`fail` Stil geschützt, sodass eine Einschlussliste, die mit einer `warning:` Zeile übereinstimmte, den einzigen Beweis dafür löschte, dass der Lauf bestanden wurde
- führt die Zeilenlöschphasen eines Filters (`includePatterns` / `dropPatterns` / `collapsePatterns`) nur dann aus, wenn der Befehl bestätigt wurde (Detektorkonfidenz `>= 0.5` oder das eigene Befehlsmuster des Filters übereinstimmte), da die Filterauswahl auch auf Inhalts-Regexes zurückgreift und ein Inhaltstreffer Konfidenz `0.25` ist: `cat README.md` kam als die beiden `* bullet` Zeilen zurück, die mit dem `git-branch` Filter übereinstimmten
- Eliminiert ein Tool-Ergebnis, das mehrere Dateien pro Datei (`--- path ---`, `=== path ===`, `<file path=...>`) verkettet, sodass Dateien in der Mitte ihren Header und Inhalt behalten, anstatt hinter einem ganzen Blob head/tail Schnitt zu verschwinden
- kann optional die geschwärzte Rohausgabe für recovery/debugging über authentifizierte Verwaltungsrouten beibehalten

Die Oberfläche des Armaturenbretts ist `Dashboard -> Context & Cache -> RTK`.

Betriebsdetails für benutzerdefinierte Filter, Vertrauen, Überprüfung und Wiederherstellung der Rohausgabe live in [`RTK_COMPRESSION.md`](./RTK_COMPRESSION.md).

RTK Upstream meldet `60-90%` Einsparungen für die Befehlsausgabekomprimierung. Das README Beispiel zeigt eine 30-minütige Claude -Code-Sitzung, die von `~118,000` Tokens zu `~23,900` oder `79.7%` Speicherung führt.

## LLMLingua-2 (Semantische Beschneidung)

LLMLingua-2 Modus wird ausgeführt** semantisches Token-Beschneiden** über Prosa unter Verwendung eines kleinen ONNX Token-Klassifikators, der die regelbasierten Caveman- und RTK Engines ergänzt:

- komprimiert Prosa nur in Nicht-Systemnachrichten; Umzäunte Codeblöcke und andere erhaltene Konstrukte werden niemals verändert
- führt das `@atjsh/llmlingua-2` Backend (ONNX über `@huggingface/transformers`) in einem Arbeitsthread aus, sodass die Modellinferenz niemals die Anforderungsereignisschleife blockiert
- Ist** stapelbar** (`stackPriority` 35): In einer gestapelten Pipeline wird es nach den Struktur-Engines (CCR, session-dedup, headroom, Caveman) aber vor `ultra` ausgeführt, da die semantische Bereinigung bei bereits strukturell komprimiertem Text — B. `rtk -> caveman -> llmlingua` am effektivsten ist
- **fail-opens wird bei jedem Fehler geöffnet** (fehlende optionale Deps, Worker-Spawn, Modellladung, Inferenz oder Zeitüberschreitung) → Der Originaltext wird unverändert zurückgegeben, niemals ein Fehler

Motorstandort: `open-sse/services/compression/engines/llmlingua/`. Die Dashboard-Oberfläche ist `Dashboard -> Context & Cache -> LLMLingua`.

### Modelle

Das Standardmodell ist**TinyBERT** (`atjsh/llmlingua-2-js-tinybert-meetingbank`, ~ 57 MB, schnell). Eine höhere Genauigkeit** BERT-Basis** Das Modell (`Arcoldd/llmlingua4j-bert-base-onnx`, ~ 710 MB) ist über das Engine-Konfigurationsfeld `model` verfügbar. `@huggingface/transformers` lädt das ausgewählte Modell beim ersten Aufruf träge vom HuggingFace Hub in `${DATA_DIR}/models/llmlingua` herunter (`modelStore.ts`); Eine `modelPath` -Konfigurationsüberschreibung verweist stattdessen auf eine lokale Kopie (Offline-/Air-Gapped-Installationen).

### Optionale Abhängigkeiten und On-Demand-Installation

Der beschneidbare LLMLingua -Laufzeit-Peer-Stack ist** optional** . Zwei Pakete werden in `package.json` als `optionalDependencies` deklariert und behalten** extern** durch den Produktions-Build (`scripts/build/prepublish.ts` bündelt sie nicht):

| Paket                | Version (Pin) | Notizen                                               |
| -------------------- | ------------- | ----------------------------------------------------- |
| `@atjsh/llmlingua-2` | `2.0.5`       | Eintrittspaket; erklärt die anderen zu Gleichaltrigen |
| `js-tiktoken`        | `^1.0.20`     | Tokenizer                                             |

`@huggingface/transformers` ist an `^4.2.0` angeheftet (gemeinsam mit dem lokalen Einbettungspfad geteilt und auch im eigenständigen Bundle nachverfolgt); `@atjsh/llmlingua-2@2.0.5` verbindet es mit `"^3.5.2 || ^4.0.0"`, daher werden sowohl Transformers.js v3 als auch v4 unterstützt. Seit 2.0.4 benötigt `@atjsh/llmlingua-2` kein `@tensorflow/tfjs` mehr, wodurch der größte einzelne Mitwirkende (TensorFlow.js) aus dem SLM Stapel entfernt wurde. Nur die beiden oben genannten Pakete sind beschneidbare SLM Peers. Ein Standard `npm install` (dev) installiert den optionalen Stack automatisch, sofern optionale Abhängigkeiten nicht weggelassen werden.

**Warum auf Abruf:** Das von npm veröffentlichte Paket, das eigenständige Bundle und das Docker Image werden ausgeliefert** ohne** Diese Deps, um schlank zu bleiben. Wenn sie fehlen, schlägt das Abhängigkeitsgatter des Workers (eine `@atjsh/llmlingua-2` Auflösungsprüfung in `worker.ts`) fehl und die Engine** fail-öffnet sich lautlos** — LLMLingua auswählt, wird zu einem No-Op (Text wird unverändert zurückgegeben, kein Fehler protokolliert). Um es in einer bereinigten Umgebung zu aktivieren, installieren Sie den optionalen Stack:

```bash
# pin to the versions declared in package.json optionalDependencies
npm install @atjsh/llmlingua-2@2.0.5 js-tiktoken
```

Die `@tensorflow/tfjs` Entfernung (2.0.4 +) eliminiert den zuvor dominanten ~ 800 MB Mitwirkenden ZQE — Der verbleibende Platzbedarf besteht aus den Laufzeiten von transformers.js + OnnxRuntime-Node sowie dem TinyBERT Modell (~ 57 MB), das bei der ersten Verwendung heruntergeladen wurde (nicht über NPM).

Pro Umgebung:

- **Dev / `npm install`** — wird automatisch installiert, sofern Sie nicht `--omit=optional` (oder `--no-optional`) übergeben haben. Es sind keine Maßnahmen erforderlich.
- **Globales npm (`npm i -g omniroute`) / eigenständig** — Führen Sie den Installationsbefehl oben im installierten Paketverzeichnis aus oder installieren Sie ihn erneut, ohne optionale Deps wegzulassen.
- **Docker** — fügt den Installationsbefehl in einer abgeleiteten Image-Ebene hinzu; Das veröffentlichte Bild ist von Natur aus schlank.
- **VPS (PM2)** Installieren Sie — im `node_modules` der App und starten Sie dann den Prozess neu, damit der Worker das Gate erneut prüft.
- **Next.js eigenständig (`npm run build` → `.build/next/standalone/server.js`)** . Der Befehl prüft native Abhängigkeiten, erstellt Next.js und führt dann `scripts/build/colocate-standalone.mjs` aus, nachdem der Build erfolgreich war. Das Colocation-Skript bündelt den Worker mit esbuild und kopiert seine optionalen Abhängigkeiten in den Standalone-Baum, da sie im Next.js -Trace weggelassen werden. Colocation ist idempotent und die Engine schlägt fehl, wenn ihre Abhängigkeiten fehlen.

**Überprüfen Sie, ob es aktiv ist:** Wenn LLMLingua ausgewählt ist, schrumpft Real Prosa tatsächlich (die Engine stoppt das Fail-Opening), und die erste Anfrage löst den Modell-Download in `${DATA_DIR}/models/llmlingua` aus. Das Gate prüft absichtlich nur `@atjsh/llmlingua-2` — die anderen Peers sind nur ESM und `require.resolve` wirft auf sie, selbst wenn — vorhanden ist, sodass der Worker immer noch Fail-Opens durchführt, wenn zum `import()` Zeitpunkt tatsächlich ein Peer fehlt.

## Gestapelte Pipelines

Im gestapelten Modus werden Pipeline-Schritte der Reihe nach ausgeführt. Der Standard ist:

```txt
rtk -> caveman
```

Verwenden Sie diesen Modus für Sitzungen mit Coding-Agenten, bei denen ein Prompt Befehlsausgaben mit Text von Menschen oder Assistenten kombiniert. RTK reduziert zunächst umfangreiche Tool-Protokolle, anschließend komprimiert Caveman die verbleibende natürliche Sprache.

Pipeline-Schritte werden über `stackedPipeline` in den Komprimierungseinstellungen oder über Komprimierungskombinationen konfiguriert.

Wenn beide Engines dieselbe geeignete Nutzlast reduzieren, summieren sich die Einsparungen:

```txt
kombiniert  = 1 - (1 - RTK-Einsparung) * (1 - Caveman-Eingabeeinsparung)
Durchschnitt = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
Bereich      = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## MCP-Filter für Barrierefreiheitsbäume

Der intelligente MCP-Filter für Barrierefreiheitsbäume ist eine nachgelagerte Komprimierungsebene, die auf MCP-**Tool-Ergebnisse** angewendet wird, nicht auf Prompts oder Kontext. Er ist für die umfangreichen Nutzlasten von Barrierefreiheitsbäumen und Browser-Snapshots vorgesehen, die von Tools wie Playwright, Computer-Use und MCP-Servern zur Browserautomatisierung zurückgegeben werden.

### Funktionsweise

1. **Entfernung von Rauschen** — entfernt leere generische/Text-Einträge (`- generic:`, `- text: ""`)
2. **Zusammenfassung gleichgeordneter Elemente** — wenn ≥ `collapseThreshold` (Standard: 30) aufeinanderfolgende Zeilen strukturelle Wiederholungen sind, werden sie auf die ersten `collapseKeepHead` (Standard: 10) Zeilen + eine Zusammenfassung mit der Anzahl + die letzten `collapseKeepTail` (Standard: 5) Zeilen reduziert
3. **Beibehaltung von Referenzen** — die von Playwright/Computer-Use benötigten `[ref=eXX]`-Anker werden niemals verändert
4. **Harte Kürzung** — wenn der Text nach der Zusammenfassung weiterhin `maxTextChars` (Standard: 50.000) überschreitet, wird er mit einem Navigationshinweis gekürzt, damit der Agent weiterarbeiten kann

### Speicherort der Engine

```txt
open-sse/services/compression/engines/mcpAccessibility/
  index.ts            ← Einstiegspunkt smartFilterText()
  collapseRepeated.ts ← Algorithmus zur Zusammenfassung gleichgeordneter Elemente
  constants.ts        ← DEFAULT_MCP_ACCESSIBILITY_CONFIG
```

### Konfiguration

Die Steuerung erfolgt über `compression.mcpAccessibility` in den globalen Einstellungen (Migration 056). Standardkonfiguration:

```json
{
  "enabled": true,
  "maxTextChars": 50000,
  "collapseThreshold": 30,
  "collapseKeepHead": 10,
  "collapseKeepTail": 5,
  "minLengthToProcess": 2000
}
```

Der Filter wird nur auf Tool-Ergebnis-Nutzlasten angewendet, deren `type` `"text"` ist und deren Länge `minLengthToProcess` überschreitet. Er wirkt sich weder auf die Prompt-Komprimierung noch auf Anfragenutzlasten aus.

### Erwartete Einsparungen

60–80 % bei Tool-Ergebnissen aus Browser-Snapshots, abhängig von der Komplexität der Seite. Der Zusammenfassungsalgorithmus hat bezüglich der Zeilenanzahl eine Laufzeitkomplexität von O(n) und verursacht eine vernachlässigbare Latenz.

### Vergleich dieses Filters mit den oben genannten Komprimierungs-Engines

| Aspekt          | Caveman / RTK / Stacked             | MCP-Filter für Barrierefreiheit        |
| --------------- | ----------------------------------- | -------------------------------------- |
| Ziel            | Anfrage-Prompts / Kontext           | MCP-Tool-Ergebnisse                    |
| Auslöser        | Einstellung des Komprimierungsmodus | `compression.mcpAccessibility.enabled` |
| Geltungsbereich | Alle SSE-Nachrichten                | Nur Tool-Ergebnisse                    |
| Referenzanker   | Nicht zutreffend                    | Werden bedingungslos beibehalten       |

---

## Komprimierungskombinationen

Komprimierungskombinationen sind benannte Komprimierungsprofile, die Routing-Kombinationen zugewiesen werden können:

- `compression_combos`: speichert Modus, Pipeline, RTK-Konfiguration, Sprachkonfiguration und Standardmarkierung
- `compression_combo_assignments`: ordnet eine Komprimierungskombination einer Routing-Kombination zu
- die Laufzeitintegration löst eine zugewiesene Komprimierungskombination vor generischen Überschreibungen der Kombination auf
- Analysen enthalten `compression_combo_id` und `engine`

Dashboard-Bereich: `Dashboard -> Context & Cache -> Compression Combos`.

## Voraussetzungen / Bedienerhandbuch (CCR & session-dedup)

CCR (`ccr`) und `session-dedup` ersetzen oder streichen Text und belassen a** Marker** hinter. Dieser Abschnitt ist die Bedienerreferenz für die Verkabelung eines Clients, das Lesen der beiden Markierungen und das Abrufen oder Diagnostizieren des eliminierten Inhalts. Die Mechanik jedes Motors wird oben behandelt; Dies ist die Ebene „Wie führe ich es aus?“.

### Transporte und Endpunkte

Der MCP -Server, der die CCR Tools verfügbar macht, kann auf drei Arten erreicht werden. Der Standard-Basis- URL ist `http://localhost:20128` (`OMNIROUTE_BASE_URL`):

| Transport                            | URL / Befehl                            | Notizen                                                                                                                                           |
| ------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Streambares HTTP (Client, empfohlen) | `http://localhost:20128/api/mcp/stream` | Der Endpunkt, mit dem aktuelle MCP Clients kommunizieren.                                                                                         |
| Legacy- SSE -Singleton               | `http://localhost:20128/api/mcp/sse`    | Älterer Singleton-Transport. Es** schließt** streambare Sitzungen; Verwenden Sie `streamable-http` Clients gegen `/api/mcp/stream`, nicht diesen. |
| stdio                                | `omniroute --mcp`                       | Für IDE MCP -Konfiguration, die den Prozess erzeugt. Es gibt kein `--dev` -Flag; `omniroute --mcp` ist der stdio-Einstiegspunkt.                  |

### Speicherebenen (was einen Neustart überlebt)

CCR ist ein** zweistufig** speichern, nicht nur im Speicher:

- **Heiße In-Memory-Stufe** — pro Block, Obergrenze 2 MiB, pro Prinzipal 16 MiB, global 64 MiB. Einträge werden standardmäßig im 24-Stunden TTL (maximal 7 Tage) angezeigt. Der vollständige MCP Abruf aus dem Speicher ist auf 256 KiB begrenzt. Alles, was größer ist, ist weiterhin über die Ranged-/Grep-Modi erreichbar.
- **Strapazierfähige SQLite Stufe** (`ccr_blocks`, `COMPRESSION_CCR_DURABLE_STORE`, standardmäßig aktiviert) — unterstützt die In-Memory-Ebene, sodass ein Block LRU Räumung, einen Neustart oder einen Abruf auf einer anderen Instanz übersteht. Die Zeile behält den TTL des Blocks bei, sodass ein Block nach seinem TTL aus beiden Ebenen entfernt wird.

Drei Wachen behalten die dauerhafte Stufe bei — ein Block bleibt nur im Gedächtnis, wenn:

1. die Sperre ist vorbei** 512 KB** (`MAX_DURABLE_BLOCK_BYTES`);
2. die Laufzeit ist eine Cloud-Laufzeit (keine lokale Festplatte);
3. `COMPRESSION_CCR_DURABLE_STORE=false`.

„Der Block verschwand“ ist also keine pauschale Neustartgeschichte: Ein sub-512 KB Block auf einer lokalen Nicht-Cloud-Laufzeit überlebt einen Neustart über die dauerhafte Ebene, bis sein TTL aufgebraucht ist, vorausgesetzt, sein dauerhafter Schreibvorgang war erfolgreich. Bei diesem Schreibvorgang handelt es sich um einen Best-Effort-Schreibvorgang, der außerhalb des Anforderungspfads ausgeführt wird: Er wird verworfen, während bereits 1.000 dauerhafte Schreibvorgänge ausstehen, ein SQLite Schreibfehler wird protokolliert (`[ccr] durable persist failed`) und nicht erneut versucht, und bei einem Absturz vor der Ausführung des verzögerten Schreibvorgangs geht dieser ebenfalls verloren. Ein solcher Block bleibt nur im Speicher bestehen und verschwindet nach einem Neustart. Siehe [Umgebungsreferenz](../reference/ENVIRONMENT.md) für die Variable.

### Die beiden Markierungen

| Marker                                | Bedeutung                                                                                                                                                                 | Was das Modell tun soll                                                                                                                                                                                                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[CCR retrieve hash=<24hex> chars=N]` | Ein großer Block wurde inhaltsadressiert gespeichert.                                                                                                                     | Rufen Sie `omniroute_ccr_retrieve` mit dem an** 24-Hex-Hash wörtlich kopiert** um den Originaltext zurückzubekommen.                                                                                                                                                |
| `[dedup:ref sha=…]`                   | `session-dedup` hat Text gelöscht, der bereits in einer früheren Runde derselben Sitzung gesendet wurde. Dies ist ein** bewusster Rückblick** , kein Verlust oder Fehler. | Tun** nicht** Rufen Sie ein beliebiges Tool auf und tun Sie es** nicht** Versuchen Sie es zu „rekonstruieren“. Das erste Vorkommen des Textes ist die kanonische Kopie; Die aktuelle Runde wird nie neu geschrieben, sie wird in einer späteren Runde dedupliziert. |

Der `[dedup:ref]` -Rückblick ist eine bewusste Protokollentscheidung, — es gibt keine Rekonstruktion vor dem Senden. Behandeln Sie es so, als ob „dieser exakte Text bereits früher in dieser Sitzung auf dem Draht war.“

### Client-Voraussetzungen

- **Schlüssel (stdio):** Ein stdio-Aufrufer trägt keine Identität pro Anfrage und authentifiziert sich daher mit `OMNIROUTE_API_KEY` (festgelegt im `env` des MCP Servers). Ohne sie ist der Anrufer anonym und Tools, die einen Prinzipal erfordern, können beeinträchtigt werden.
- **`tools[]` ist die Injektionsvoraussetzung.** Die CCR Retrie-Protocol-Anweisung (#8033) wird eingefügt** nur** wenn der beworbene `tools[]` der Anfrage beweist, dass der Client `omniroute_ccr_retrieve` tatsächlich erreichen kann. Bei der Übereinstimmung handelt es sich um eine Übereinstimmung mit nachgestellten Segmenten, die durch ein Trennzeichen (`__`, `.`, `/`, `:`) begrenzt ist. — ist niemals eine bloße Teilzeichenfolge — sodass ein Namespace-Name wie `mcp__gateway__omniroute_ccr_retrieve` weiterhin zählt. Ein fehlender oder nicht übereinstimmender `tools[]` bedeutet, dass die Anweisung konstruktionsbedingt _nicht_ eingefügt wurde.
- **`codemode:false` (OpenCode Clients).** OpenCode verwendet standardmäßig den Codemodus, der dem Modell und nur seine nativen Tools ankündigt** nicht** Setzen Sie MCP Tools auf die native `tools[]` Liste. Legen Sie `codemode: false` für den MCP -Servereintrag fest, damit die `omniroute_ccr_*` Tools angekündigt werden. Das ist ein** Kunde** Einstellung, keine OmniRoute Einstellung. OpenCode benennt ein Tool `<server>_<tool>`, sodass ein Server namens `omniroute` `omniroute_omniroute_ccr_retrieve` verfügbar macht; `_` ist eines der übereinstimmenden Trennzeichen, daher wird die CCR -Anweisung unter diesem Namen eingefügt, wenn eine Anfrage eine CCR Markierung trägt.
- **Schulleiter.** Speicherung und Abruf erfolgen isoliert pro authentifiziertem Prinzipal (pro API -Schlüssel). Ein Schlüssel sieht nur seine eigenen Blöcke.

### Bereiche pro Werkzeug

Die Bereichserzwingung ist für HTTP/SSE -Aufrufer mit engem Bereich immer aktiviert. Die `omniroute_` CCR -Tools erfordern:

| Werkzeug                 | Umfang              |
| ------------------------ | ------------------- |
| `omniroute_ccr_store`    | `write:compression` |
| `omniroute_ccr_delete`   | `write:compression` |
| `omniroute_ccr_retrieve` | `read:compression`  |
| `omniroute_ccr_inspect`  | `read:compression`  |
| `omniroute_ccr_list`     | `read:compression`  |
| `omniroute_ccr_stats`    | `read:compression`  |

Ein fehlender Bereich gibt eine zurück**MCP Tool-Fehlerergebnis** (`isError: true`, kein HTTP 403 — `403 LOCAL_ONLY` ist die separate Loopback-Route-Guard-Authentifizierung): `Error: Insufficient MCP scopes for <tool>. Missing: <scope>.` Ein minimaler Remote-Schlüssel kann `mcp:connect` enthalten (autorisiert die nur lokale `/api/mcp/` -Ausgliederung) sowie den spezifischen read/write Bereich, den er benötigt.

### Kundenmatrix

| Kunde             | Transport                                 | Zu verwendende Konfiguration                                                                                                                                                                                                                               | `tools[]` beworben? (→ CCR Anweisung injiziert)                                                                                                                       |
| ----------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude -Code      | streambar-http                            | `claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream`                                                                                                                                                                          | Ja — MCP-fähig; gespritzt.                                                                                                                                            |
| Cursor / Cline    | `stdio`** oder** `streamable-http`        | stdio: `omniroute --mcp` mit `OMNIROUTE_API_KEY` in `env`; oder ein entfernter MCP Eintrag, der auf `http://localhost:20128/api/mcp/stream` zeigt (siehe [Setup-Anleitung → MCP Client-Konfiguration](../guides/SETUP_GUIDE.md#mcp-client-configuration) ) | Ja, — bewirbt die `omniroute_ccr_*` Tools.                                                                                                                            |
| OpenCode          | streambar-http                            | `opencode mcp add omniroute --url http://localhost:20128/api/mcp/stream`, plus `codemode: false`                                                                                                                                                           | Nur mit `codemode: false` beworbene Tools; dann injiziert, mit dem Namen `omniroute_omniroute_ccr_retrieve` (siehe [Client-Voraussetzungen](#client-prerequisites) ). |
| OpenAI-kompatibel | OpenAI-kompatibles HTTP (Chat-Abschlüsse) | Standard-Chat-Completions-Client gegen den OpenAI-kompatiblen Endpunkt                                                                                                                                                                                     | **Niemals** — Ein einfacher OpenAI-kompatibler Aufrufer wird niemals angewiesen, das Tool aufzurufen, und die Anweisung wird nicht eingefügt.                         |

### Abrufgrenzen und Paginierung

Die Textergebnisse MCP Tools werden um `mcpAccessibility.maxTextChars` herum abgeschnitten (Standard: `50000`). Der `full` Abruf eines Blocks ist auf 256 KiB — begrenzt** Es gibt keinen unbegrenzten vollständigen Abruf** . Wenn das `chars=N` eines Blocks groß ist, blättern Sie es, anstatt das Ganze zu ziehen:

- Faustregel:**`chars > 40000` → verwende einen `mode`** , nie ganz voll.
- `mode:"grep"` — regex `pattern` zeilenweise abgeglichen, bis zu 1.000 passende Zeilen (`unique: true` löscht Wiederholungen), am günstigsten für „Finde die eine Zeile, die ich brauche.“
- `mode:"lines"` — ein 1-indizierter Zeilenbereich; benötigt sowohl `start` als auch `end`.
- `mode:"head"` / `mode:"tail"` — first/last `n` Zeilen.
- `mode:"stats"` — Zeilen-, Zeichen- und Byteanzahl ohne den Textkörper.

Verwenden Sie `mode:"lines"` mit `start`/`end`, um einen langen Block in Seiten zu durchlaufen, anstatt das Ganze auf einmal anzufordern.

### Werkzeugbenennung

Das Abruftool heißt derzeit `omniroute_ccr_retrieve` (das Präfix `omniroute_` ist eine veraltete Problemumgehung für serverübergreifende Namenskollisionen). Ein saubererer Toolname mit begrenztem Suffix und ein Fix für MCP JSON Ergebnisse, die in der Mitte der Zeichenfolge abgeschnitten sind, werden als Upstream-Follow-ups verfolgt; Diese Seite dokumentiert nur das aktuelle, ausgelieferte Verhalten.

### Sitzungslebenszyklus

Streamable-HTTP-Sitzungen ruhen im Leerlauf und der Server erntet sie; Das Leerlauffenster wird von `OMNIROUTE_MCP_SESSION_IDLE_MS` festgelegt (standardmäßig 5 Minuten; referenziert durch den Namen, nicht durch einen fest codierten Wert, sodass diese Seite nicht driftet, wenn sie sich ändert). Das Symptom einer Idle-Reaped-Sitzung ist ein HTTP 404 mit `Unknown Mcp-Session-Id` — Die Abhilfe besteht darin, die Sitzung erneut zu verbinden oder neu zu starten.** nicht** um einen Schlüssel zu drehen, einen Bereich zu ändern oder ein Werkzeug umzubenennen.

## API-Oberfläche

| Route                                  | Zweck                                                                                 |
| -------------------------------------- | ------------------------------------------------------------------------------------- |
| `/api/settings/compression`            | Globale Komprimierungseinstellungen (einschließlich `mcpAccessibility`-Konfiguration) |
| `/api/compression/preview`             | Vorschau eines beliebigen Komprimierungsmodus                                         |
| `/api/compression/language-packs`      | Verfügbare Caveman-Sprachpakete auflisten                                             |
| `/api/context/caveman/config`          | Alias für Caveman-Einstellungen                                                       |
| `/api/context/rtk/config`              | RTK-Standardwerte und -Einstellungen                                                  |
| `/api/context/rtk/filters`             | RTK-Filterkatalog                                                                     |
| `/api/context/rtk/test`                | RTK-Vorschau-/Test-Endpunkt                                                           |
| `/api/context/rtk/raw-output/[id]`     | Authentifizierte Wiederherstellung redigierter Rohausgaben                            |
| `/api/context/combos`                  | CRUD für Komprimierungskombinationen                                                  |
| `/api/context/combos/[id]/assignments` | CRUD für Zuweisungen zu Routing-Kombinationen                                         |
| `/api/context/analytics`               | Alias für Komprimierungsanalysen                                                      |

Verwaltungsrouten erfordern eine Verwaltungsauthentifizierung oder API-Schlüssel-Richtlinienprüfungen.

## MCP-Tools

Die Komprimierung stellt fünf MCP-Tools bereit:

| Tool                                | Umfang              | Zweck                                      |
| ----------------------------------- | ------------------- | ------------------------------------------ |
| `omniroute_compression_status`      | `read:compression`  | Einstellungen, Analysen, Cache-Statistiken |
| `omniroute_compression_configure`   | `write:compression` | Globale Einstellungen aktualisieren        |
| `omniroute_set_compression_engine`  | `write:compression` | Modus und optionale Pipeline festlegen     |
| `omniroute_list_compression_combos` | `read:compression`  | Komprimierungskombinationen auflisten      |
| `omniroute_compression_combo_stats` | `read:compression`  | Kombinations-/Engine-Analysen abrufen      |

## Umfang und Ausschlüsse

**Embeddings werden niemals komprimiert.** `open-sse/handlers/embeddings.ts` ruft niemals eine
Komprimierungs-Engine auf — die Anfrage-/Antwortinhalte werden unverändert direkt an den Executor
weitergegeben. Dies ist derzeit strukturell bedingt (Embeddings und Chat Completions werden von
getrennten Handlern verarbeitet) und keine Laufzeitprüfung. Das bedeutet jedoch, dass das Problem
der Vektorverzerrung aus #8034 im Embeddings-Pfad keine Angriffsfläche hat.

**Ausschlussfilter pro Modell/Endpunkt (#8034).** Für Chat Completions kann ein Betreiber
Modell-IDs bzw. `provider/model`-Ziele angeben, die niemals komprimiert werden dürfen — eine
nützliche Schutzmaßnahme, falls die Komprimierung später näher an einen Embeddings-nahen Pfad
angebunden wird, und allgemein nützlich für jedes Modell, bei dem der Prompt bytegenau erhalten
bleiben muss (deterministische Auswertungen, cache-sensitive Präfixe usw.).

- Einstellungsfeld: `exclusions?: string[]` in der globalen Komprimierungskonfiguration
  (`GET`/`PUT /api/settings/compression`), persistiert über den vorhandenen `key_value`-Namensraum
  für die Komprimierung (`src/lib/db/compression.ts`) — keine neue Tabelle.
- Dashboard-Registerkarte: **Dashboard → Compression → Exclusions**
  (`/dashboard/compression/exclusions`).
- Mustersyntax: `*` ist der einzige Platzhalter. Jedes andere reguläre Ausdrucksmetazeichen in
  einem Muster wird vor dem Abgleich maskiert, sodass `gpt-5.6` nur mit der exakten Zeichenfolge
  übereinstimmt, niemals mit `gpt-5x6` (ReDoS-sicher, begrenzt, keine verschachtelten Quantifizierer).
  Muster werden ohne Berücksichtigung der Groß-/Kleinschreibung sowohl mit der reinen Modell-ID
  als auch mit der zusammengesetzten Angabe `provider/model` abgeglichen — `gpt-5-6`,
  `openai/gpt-5-6` und `openai/*` funktionieren alle, und `*` allein schließt jedes Modell aus.
- Abgleich: `isCompressionExcluded()` / `normalizeCompressionExclusions()` in
  `open-sse/services/compression/exclusions.ts`. `chatCore.ts` prüft das ausgeschlossene Ziel
  unmittelbar nach dem Auflösen der Komprimierungseinstellungen, **bevor eine Engine ausgeführt
  wird**, und behandelt eine Übereinstimmung genau so, als wäre die Komprimierung global
  deaktiviert — der Anfrageinhalt bleibt nachweislich byteidentisch. Das Überspringen wird über
  `writeCompressionSkip(..., "excluded")` für die Sichtbarkeit in Analysen erfasst.
- Standardwert (leere/nicht vorhandene Liste): identisch mit dem Verhalten vor #8034 — nichts
  wird ausgeschlossen.

## Bekannte Einschränkungen

- **LLMLingua-2 (SLM) erfordert gemeinsam platzierte optionale Abhängigkeiten.** Der Worker wird in einem
  Produktions-Build nur ausgeführt, wenn `@atjsh/llmlingua-2` und seine Peer-Abhängigkeiten gemeinsam unter
  `dist/node_modules` platziert sind (siehe `scripts/build/colocateOptionals.mjs`, #4286). Ohne sie
  arbeitet die Engine nach dem Fail-open-Prinzip (sie gibt den ursprünglichen Text zurück). Die Auflösung des Workers hängt nicht mehr von
  `import.meta.url` ab (dies schlägt im eigenständigen Bundle fehl), sondern orientiert sich zur Laufzeit am
  cwd / an `argv[1]`.
- **Die Caveman-Sprachpakete `de` / `fr` / `ja` sind unvollständig.** Sie enthalten Regeln für `context` +
  `filler` + `structural`, aber keine Pakete für `dedup` / `ultra`, sodass die Intensität `ultra`
  für diese Sprachen nicht stärker ist als `full` (sie verwenden ausschließlich ihre eigenen Regeln — es gibt keinen
  stillen Rückgriff auf die englischen `dedup`-/`ultra`-Regeln, der fremdsprachigen Text verstümmeln würde).
  `en` / `es` / `id` / `pt-BR` sind vollständig. Beiträge in Form von `dedup.json` + `ultra.json`
  für die unvollständigen Pakete sind willkommen.
- **Die Telemetrie gestapelter Pipelines listet nur Engines auf, die eine Komprimierung erzielt haben.** Ein Schritt einer gestapelten Pipeline, dessen
  Engine ausgeführt wurde, aber 0 % Einsparung erzielte, gibt `stats:null` zurück und erscheint daher nicht in
  `engineBreakdown` — er ist somit nicht von einem übersprungenen Schritt zu unterscheiden. Die Unterscheidung zwischen
  „ausgeführt, 0 %“ und „übersprungen“ würde eine Änderung des Aufschlüsselungsmodells erfordern und wird zurückgestellt.

## Validierung

Die fokussierten Tore für diesen Bereich sind:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-*.test.ts tests/unit/compression/pipeline-integration.test.ts tests/unit/compression/context-compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/*.test.ts tests/golden-set/*.test.ts tests/integration/compression-pipeline.test.ts tests/unit/api/compression/compression-api.test.ts
node --import tsx/esm --test tests/unit/compression/mcpAccessibility*.test.ts
npm run typecheck:core
```
