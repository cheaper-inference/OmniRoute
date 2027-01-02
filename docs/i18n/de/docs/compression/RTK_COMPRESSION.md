# RTK Compression (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Die RTK-Komprimierung ist OmniRoutes befehlsorientierte Komprimierungs-Engine für Terminal- und Tool-Ausgaben. Sie ist
für Sitzungen mit Coding-Agenten konzipiert, bei denen der Kontextzuwachs hauptsächlich durch Testprotokolle, Build-Ausgaben,
Ausgaben von Paketmanagern, Shell-Transkripte, Docker-Ausgaben, git-Ausgaben und Stacktraces entsteht.

RTK kann direkt mit `defaultMode: "rtk"` oder als erster Schritt in einer gestapelten Pipeline ausgeführt werden, üblicherweise:

```txt
rtk -> caveman
```

Diese Reihenfolge komprimiert zuerst störende Maschinenausgaben und lässt Caveman anschließend die verbleibenden Fließtexte verdichten.

Das vorgelagerte RTK-Projekt gibt Einsparungen von `60-90%` bei Befehlsausgaben an. Die Beispielsitzung in seiner README reduziert sich von
`~118,000` Standard-Tokens auf `~23,900` RTK-Tokens, was einer Einsparung von `79.7%` (`~80%`) entspricht. OmniRoute verwendet
diesen vorgelagerten Durchschnitt für die Berechnung der gestapelten Einsparungen zusammen mit der Caveman-Eingabekomprimierung:

```txt
RTK-Durchschnitt:  80% eingespart
Caveman-Eingabe:   46% eingespart
Gestapelt:         1 - (1 - 0.80) * (1 - 0.46) = 89.2% eingespart
Bereich:           1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Was komprimiert wird

Der integrierte Katalog enthält derzeit 56 Filter in den folgenden Kategorien:

| Kategorie | Beispiele                                                     |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, Cargo-Tests    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, generische Shell-Logs                   |
| `docker`  | `docker ps`, Docker-Logs                                      |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | JSON-Ausgabe, Stacktraces, generischer Ausgabefallback        |

Der Detektor in `open-sse/services/compression/engines/rtk/commandDetector.ts` klassifiziert die
Ausgabe vor der Filterauswahl. Filter können auch anhand eines Befehlsmusters oder eines
Ausgabe-Regex abgeglichen werden, wenn eine Befehlsklasse allein nicht ausreicht.

## Filterauflösung

RTK lädt Filter in dieser Reihenfolge:

1. Projektfilter aus `.rtk/filters.toml` und `.rtk/filters.json`, jedoch nur bei bestehendem Vertrauen.
2. Globale Filter aus `DATA_DIR/rtk/filters.toml` und `DATA_DIR/rtk/filters.json`.
3. Integrierte Filter aus `open-sse/services/compression/engines/rtk/filters/`.

Innerhalb desselben Gültigkeitsbereichs haben RTK-TOML-Filter nach Schema v1 Vorrang vor OmniRoute-JSON-Filtern. TOML-
`match_command`-Ausdrücke werden vor der Prüfung des Befehlstyps ausgewertet, sodass ein importierter befehlsspezifischer
Filter einen allgemeineren Filter im selben Gültigkeitsbereich überschreiben kann. Der Projektbereich hat weiterhin Vorrang vor dem globalen
Bereich, unabhängig vom Dateiformat.

Projektfilter unterliegen bewusst einer Vertrauensprüfung, da Regex-Filter verändern können, wie Tool-Ausgaben
Agenten angezeigt werden. Eine Projektfilterdatei wird akzeptiert, wenn eine der folgenden Bedingungen erfüllt ist:

- `rtkConfig.trustProjectFilters` ist `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` ist gesetzt.
- `.rtk/trust.json` enthält den passenden SHA-256-Hash für die Projektfilterdatei.

Beispiel für eine Vertrauensdatei:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Die Hashes sind getrennt: `filtersSha256` autorisiert `.rtk/filters.json`, während `filtersTomlSha256`
`.rtk/filters.toml` autorisiert. Das Bearbeiten einer der Dateien macht nur den jeweils zugehörigen Vertrauenseintrag ungültig. Globale Dateien
werden von Administratoren installiert und verwenden das bestehende Vertrauensverhalten für globale Filter.

Benutzerdefinierte Filter können aus einem einzelnen Filterobjekt oder einem Array von Filterobjekten bestehen. Ungültige benutzerdefinierte Filter werden
übersprungen und durch die Diagnosefunktion von `/api/context/rtk/filters` gemeldet. Ungültige integrierte Filter führen zu einem sofortigen Abbruch.

## Kompatibilität mit RTK-TOML-Schema v1

OmniRoute kann deklarative Filterdateien gemäß RTK-TOML-Schema v1 parsen, validieren, testen und installieren.
Die unterstützten Felder sind `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` sowie eingebettete Tests vom Typ `[[tests.<filter>]]`.
Unbekannte Felder, ungültige oder unsichere reguläre Ausdrücke, gleichzeitig verwendete Regeln zum Entfernen und Beibehalten, Dateien mit mehr als
1 MiB sowie Verweise auf unbekannte Filter werden abgelehnt. Eine Datei, deren eingebettete Tests fehlschlagen, kann zur Überprüfung
validiert, aber nicht installiert oder geladen werden. Fehler beim Laden benutzerdefinierter Dateien werden weiterhin
nach dem Fail-open-Prinzip behandelt: Die ungültige Datei wird übersprungen, und die übrigen Filter funktionieren weiterhin.

OmniRoute empfängt die Werkzeugausgabe, nachdem der Client sie bereits erfasst hat, daher kann `filter_stderr = true`
die Prozesserfassung nicht ändern. Das Feld wird als wirkungslose Operation akzeptiert, und die Validierung gibt eine Warnung zurück.
Dies wird bewusst als **Kompatibilität mit RTK-TOML-Schema v1** und nicht als vollständige Kompatibilität
mit der ausführbaren RTK-Datei, Shell-Hooks, Rust-Befehlsimplementierungen oder der Struktur des Trust-Stores bezeichnet.

Die erweiterte RTK-Ansicht des Dashboards akzeptiert eingefügtes oder hochgeladenes TOML. Die Validierung ist schreibgeschützt.
Bei der Installation wird `DATA_DIR/rtk/filters.toml` atomar mit restriktiven Berechtigungen geschrieben und der
aktive Filterkatalog ohne Neustart aktualisiert. Das Ersetzen einer vorhandenen Datei erfordert eine ausdrückliche `overwrite`-Bestätigung
und erstellt zuvor `DATA_DIR/rtk/filters.toml.bak`.

## Filter-DSL

Filter verwenden das unter [Format der Komprimierungsregeln](./COMPRESSION_RULES_FORMAT.md) beschriebene JSON-Schema.
Die Laufzeit wendet diese Stufen in der folgenden Reihenfolge an:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> Zeilen entfernen/einschließen
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Wichtige Felder:

| Feld                         | Zweck                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------ |
| `rules.stripAnsi`            | Terminal-Farb- und Steuersequenzen vor dem Abgleich entfernen                                    |
| `rules.filterStderr`         | Gängige stderr-Präfixe vor dem Abgleich/Filtern normalisieren                                    |
| `rules.replace`              | Geordnete Ersetzungen mit regulären Ausdrücken anwenden                                          |
| `rules.matchOutput`          | Eine kompakte Zusammenfassung zurückgeben, wenn die Ausgabe einer bekannten Bedingung entspricht |
| `rules.matchOutput[].unless` | Die Kurzform überspringen, wenn ein Fehler-/Fehlschlagmuster vorliegt                            |
| `rules.dropPatterns`         | Störende Zeilen entfernen                                                                        |
| `rules.includePatterns`      | Handlungsrelevante Zeilen bevorzugen                                                             |
| `rules.collapsePatterns`     | Wiederholte übereinstimmende Zeilen zusammenfassen                                               |
| `rules.deduplicate`          | Optionale Aktivierung pro Filter: aufeinanderfolgende doppelte Zeilen zusammenfassen             |
| `rules.truncateLineAt`       | Unicode-sichere Kürzung pro Zeile                                                                |
| `rules.onEmpty`              | Ersatzmeldung, wenn alle Zeilen herausgefiltert wurden                                           |
| `tests[]`                    | Vom Verifizierungs-Gate verwendete eingebettete Beispiele                                        |

Es wird erwartet, dass integrierte Filter eingebettete `tests[]`-Beispiele enthalten. Benutzerdefinierte Filter sollten
sie ebenfalls enthalten, insbesondere wenn sie projektübergreifend genutzt werden.

## Zeilendeduplizierung (zwei Ebenen)

RTK fasst doppelte Zeilen auf zwei unabhängigen Ebenen zusammen:

1. **Filterspezifisches `deduplicate` (optional, Standardwert `false`).** Ein Filter kann `rules.deduplicate: true`
   festlegen, um aufeinanderfolgende doppelte Zeilen _innerhalb der übereinstimmenden Ausgabe dieses Filters_ vor der Kürzung zusammenzufassen.
   Dies wird innerhalb von `lineFilter.ts` ausgeführt. Für Legacy-Filter wird es automatisch aktiviert, wenn der Filter
   `collapsePatterns` definiert. Schema: `deduplicate: z.boolean().default(false)` in
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **Engine-weites `deduplicateThreshold` (Standardwert `3`).** Nachdem alle Filter ausgeführt wurden, fasst die Engine
   jede Folge von `>= deduplicateThreshold` identischen, aufeinanderfolgenden Zeilen im gesamten Ergebnis zusammen
   (`deduplicateRepeatedLines`, angewendet in `engines/rtk/index.ts`). Bei der Normalisierung wird der Wert auf 2–100
   begrenzt.

Der filterspezifische Durchlauf erfolgt zuerst (innerhalb des Filters), der Engine-weite Durchlauf zuletzt (über die zusammengefügte
Ausgabe), sodass beide zusammenwirken, ohne doppelt zu zählen.

## Zeilengruppierung (`enableGrouping`)

Wenn `rtkConfig.enableGrouping` auf `true` gesetzt ist (Standardwert `false`), führt RTK einen zusätzlichen `groupSimilarLines`-Durchlauf
über das Ergebnis nach der Deduplizierung aus, der Folgen _nahezu gleichwertiger_ (nicht byteidentischer)
aufeinanderfolgender Zeilen zusammenfasst. `rtkConfig.groupingThreshold` (Standardwert `3`) ist die Mindestlänge einer Folge, ab der
die Gruppierung ausgelöst wird. Dies ist das strukturelle Gegenstück zu `deduplicateThreshold`: Die Deduplizierung verarbeitet exakte Wiederholungen,
die Gruppierung verarbeitet „dieselbe Struktur mit kleinen Unterschieden“. Beide Flags sind Teil des `rtkConfig`-JSON,
das in der Tabelle `key_value` persistiert wird (siehe „Konfiguration“ oben), sodass die Einstellung Neustarts überdauert.

## Strukturelle Renderer (Opt-in)

Ein Tool-Ergebnis kann nach seinem Format zusammengefasst werden, anstatt durch die Filter zerschnitten zu werden. Dies ist standardmäßig deaktiviert und benötigt Folgendes: das Feature-Flag `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (siehe [Feature-Flags](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` und eine Anfrage, deren Komprimierungsrichtlinie RTK zulässt (eine `safe` Anfrage führt niemals RTK aus, daher erreicht sie diesen Pfad nie). Wenn eine dieser Optionen deaktiviert ist, ist die Ausgabe byteidentisch mit der Legacy-Pipeline. Das Flag wird einmal pro Anfrage am Komprimierungseinstiegspunkt gelesen und wandert mit der Anfrage zum Memoisierungsschlüssel und zum Komprimierungs-Worker. Es kann nicht über `stepConfig` eingestellt werden.

Das erste Format ist ein einheitliches `git diff` (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Es behält jeden Dateiheader, wichtige Metadaten (erstellte, gelöschte, umbenannte, kopierte und in den Modus geänderte Dateien), jeden Hunk-Header und jede geänderte Zeile bei, fügt eine `# +N -M` Anzahl pro Datei hinzu, die aus der gesamten Eingabe berechnet wird, und löscht Blob-IDs und unveränderten Kontext. Versand lebt in `engines/rtk/renderers/structural.ts`:

- Es wird auf der Originalausgabe ausgeführt, vor jeglichem Filter, Deduplizierung oder Kürzung. Eine akzeptierte Zusammenfassung geht direkt zur Token-Buchhaltung und zur Aufbewahrung der Rohausgabe.
- Das Format stammt vom korrelierten Shell-Befehl (`git diff` / `git show`), sofern vorhanden, andernfalls von einer Diff-Signatur in der ersten Zeile. Nicht-Shell-Tools, Assistententext und Codeblöcke werden hier nie weitergeleitet, mit einer Ausnahme: das native `Grep` Tool (siehe „Übereinstimmungen suchen“ unten), ausgewählt nach Tool-Namen; In einem Antworttext ist nur ein zulässiger `local_shell_call_output` enthalten. Anthropic `tool_result` Blöcke, die mit `is_error: true` gekennzeichnet sind oder `cache_control` tragen, werden wie zuvor unverändert zurückgegeben.
- Ein erkannter Unterschied, der nicht genau zusammengefasst werden kann, wird zurückgegeben** unverändert** : kombinierte (Zusammenführungs-)Diffs, Konfliktmarkierungen, binäre Abschnitte (`Binary files … differ`, `GIT binary patch`), Blöcke, deren deklarierte Zeilenanzahl nicht übereinstimmt, Wort-Diff-Ausgabe (`--word-diff`, `--color-words` oder ein Block ohne geänderte Zeile), abgeschnittene Abschnitte oder nachgestellter Text. Das Gleiche gilt, wenn die Zusammenfassung `maxLinesPerResult` / `maxCharsPerResult` überschreitet (nach der Intensitätsskalierung von `effectiveMaxLines`, die nie unter eine Zeile geht, also ist ein `maxLinesPerResult` von `0` hier ein einzeiliges Budget; auf dem Legacy-Pfad schneidet es jede Ausgabe ab, die länger als eine Zeile ist, behält aber den gesamten Kopf und Schwanz) oder ist in Tokens nicht kleiner.
- Analyseobergrenze: Eingaben über 512 KiB, 8.192 Zeilen oder 16 KiB (UTF-8 Bytes) in einer Zeile überspringen den Parser und verwenden den alten RTK; Die Regel `rtk:structural:over-budget` wird aufgezeichnet, damit die Inzidenz gemessen werden kann.
- Ein Projekt oder globaler Filter, der dem Befehl, einem explizit aktivierten Filter oder dem explizit deaktivierten übereinstimmenden Filter entspricht, behält den Legacy-Pfad. Die `rtkConfig.renderers` Zulassungsliste wird mit dem Formatnamen (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, einem Runner-Namen für die Testausgabe und den folgenden Listenformaten) abgeglichen.

### Dateilisten

`engines/rtk/renderers/fileListing.ts` fasst Verzeichnis- und Dateilisten zusammen. Jeder Name und Pfad bleibt erhalten; Es werden nur Spalten gelöscht, die keine Pfadinformationen enthalten. Zulassungslistennamen in Klammern.

| Quelle (`rtkConfig.renderers`-Name)                    | Anerkannt von                                                                                                                                                       | Zusammenfassung                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                   | korrelierter Befehl mit einem kurzen Optionscluster, der `l` enthält                                                                                                | `total`-Zeile, dann `mode size name` pro Eintrag (Symlinks behalten `name -> target`). Linkanzahl und -daten werden gelöscht; Ein identischer owner/group in jeder Zeile wird zu einer `owner:group` Zeile, ansonsten bleibt er pro Eintrag.                                                                              |
| `find` (`shell-find`)                                  | korrelierter Befehl                                                                                                                                                 | Nach Verzeichnis gruppierte Pfade als `dir/ (N)` plus die N eingerückten Namen in der Reihenfolge ihres ersten Auftretens. Ein Verzeichnis mit weniger als 3 Einträgen behält seine vollständigen Pfade.                                                                                                                  |
| `tree` (`shell-tree`)                                  | korrelierter Befehl oder (kein Befehl) eine Stammzeile, ein Konnektor in Zeile 2 und eine Fußzeile, deren Anzahl übereinstimmt                                      | Zwei Leerzeichen pro Ebene anstelle von Zeichenzeichen (Unicode-, ASCII und Non-Breaking-Leerzeichen-Layouts), `/` nach einem Verzeichnis mit untergeordneten Verzeichnissen, Fußzeile bleibt wörtlich.                                                                                                                   |
| Native `Glob` und Verzeichnislisten (`native-listing`) | Werkzeugname `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` oder `dir` (jeder Fall) | Ein Pfad pro Zeile, optional hinter einem `Found N files` Header, dessen Anzahl übereinstimmen muss. Gruppiert wie bei `find`, aber eine Pfadfolge endet, wenn sich das Verzeichnis ändert, da die Reihenfolge eines Glob-Ergebnisses sinnvoll ist. Der Nachrichtenumschlag von `tool_result` /tool wird niemals berührt. |

Es wird eine Auflistung zurückgegeben** unverändert** wenn eine Zeile nicht klassifiziert ist: eine Diagnose (`find: …: Permission denied`, `ls: cannot open …`), eine Kürzungsnotiz, Suchtreffer (`path:12:text`), eine falsche `Found N` oder Baumfußzeilenanzahl, gemischte CRLF/LF-Endungen (ein einzelnes CR kann Teil eines Namens sein) oder eine Option, die das Layout ändert (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF Auflistungen werden mit LF gelesen und zusammengefasst. `ls` ohne `-l`, eine Pipe in etwas anderes als `head`/`tail`/`sort`/`uniq`/`cat` und ein `find` oder `ls`-Ergebnis ohne korrelierten Befehl bleiben auf dem Legacy-Pfad. Ohne eine Einsparung von Tokens oder oberhalb der RTK Zeilen- und Zeichenbegrenzungen bleibt auch das Original erhalten.

### Suchtreffer (`rg`, `grep`, `ag`, natives `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, Format `shell-grep`) fasst die Suchausgabe im Inhaltsmodus zusammen, wobei jede Zeile `path:line:text` (`rg -n`, `grep -rn`) ist. Pro Datei werden in der zuerst angezeigten Reihenfolge der Pfad, die Gesamtzahl der Übereinstimmungen, die ersten fünf wörtlichen Übereinstimmungen (einschließlich Zeilennummer) und eine `(+N omitted)` Anzahl gespeichert. Ein einzeiliger `N matches in M files` Header öffnet die Zusammenfassung. Der Befehl wird vom korrelierten Shell-Aufruf (`rg`, `grep`, `ag`) erkannt und die Ausgabe muss sich auch wie eine Match-Liste öffnen, sonst läuft der Legacy-Pfad. Für `rg` und `grep` muss der Befehl auch nach Zeilennummern fragen (`-n`, `--line-number`, `--vimgrep`; der letzte von `-n` / `-N` / `--no-line-number` gewinnt): Ohne diese ist ein numerisches Präfix der Dateiinhalt und kein Speicherort, sodass die Ausgabe unverändert zurückkommt.

Das native `Grep` Tool wird anhand seines Toolnamens (ohne Berücksichtigung der Groß- und Kleinschreibung) über `NATIVE_TOOL_ROUTES` in `structural.ts` weitergeleitet, da RTK niemals Shell-Filter für Nicht-Shell-Tools ausführt. Die Ausgabe im Inhaltsmodus wird auf die gleiche Weise zusammengefasst. Eine optionale `Found N matches` Kopfzeile und eine `[Showing results with pagination = …]` Fußzeile werden wörtlich beibehalten, sodass der Umschlag erhalten bleibt. Die Ausgaben `files_with_matches`, „count“ und „keine Übereinstimmungen“ werden nicht wie eine Übereinstimmungsliste geöffnet und bleiben im alten Pfad.

Der Renderer validiert die gesamte Auflistung und lehnt die erste Zeile ab, die nicht passt: eine Kontextzeile (`path-12-text`) oder `--` Trennzeichen, ein `Binary file … matches` Hinweis, ein I/O Fehler wie `rg: … No such file or directory`, eine Leerzeile, ein nicht numerisches Zeilenfeld oder ein Pfad mit einem mehrdeutigen Doppelpunkt (ein Windows Laufwerkspfad). Eine Auflistung, die gültig beginnt und mit einer unbekannten Zeile endet, wird daher vollständig zurückgegeben, niemals mit einer teilweisen Anzahl.

### Git-Status (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, Format `git-status`) akzeptiert nur die Textform v1: eine optionale `## branch` Zeile, dann `XY path` Einträge. Es behält die Verzweigungslinie wörtlich bei und teilt die Einträge in `staged`, `unstaged`, `unmerged`, `untracked` und `ignored` auf, jeweils mit ihrer Summe. Eine auf beiden Achsen geänderte Datei (`MM`) erscheint unter beiden mit dem Buchstaben jeder Achse; Umbenennungen und Kopien behalten beide Seiten (`R old.ts -> new.ts`). Gestaffelte, nicht bereitgestellte und nicht zusammengeführte Einträge werden vollständig aufgelistet; Nicht verfolgte und ignorierte Dateien werden nach Verzeichnis mit einer Gesamtsumme und ihren ersten drei Namen gruppiert. In Anführungszeichen gesetzte Pfade (Namen mit Leerzeichen oder Sonderbytes) werden als geschrieben aufgeführt und nie neu gruppiert.

Der Befehl muss nach diesem Format fragen (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); Das für Menschen lesbare `git status` bleibt auf dem Legacy-Pfad. `-z` Ausgabe (NUL getrennt), Porzellan v2, Farbcodes, unbekannte Statusbuchstaben, eine Umbenennung ohne beide Seiten, eine `##`-Zeile nach der ersten oder eine beliebige Streuzeile werden vollständig zurückgegeben: `-z` und v2 werden allein vom Befehl erkannt, sodass sie niemals einen Kürzungsfilter erreichen.

### Testläuferausgabe (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) fasst einen Testlauf zusammen, der nachweislich bestanden wurde. Das Format wird durch den entsprechenden Befehl benannt (`vitest`, `jest`, `pytest`, auch hinter `npx`, `pnpm exec`, `yarn`, `python -m` und `uv run`); Ein Paketskript wie `npm test` leitet nur weiter, wenn die Ausgabe selbst den Läufer identifiziert. Ohne einen Befehl wird nichts erraten. Die Namen der `rtkConfig.renderers`-Zulassungslisten lauten `test-vitest`, `test-jest` und `test-pytest`, und eine akzeptierte Zusammenfassung ist mit `rtk-render:test-summary` gekennzeichnet.

- **Behalten:** die eigenen Gesamtsummen des Läufers (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` und die letzte `N passed, M skipped in Xs` Zeile), hinter einer einzeiligen Notiz mit der Anzahl der ausgelassenen Fortschrittszeilen. Übergebende Pro-Datei-, Pro-Test- und Fortschrittspunktzeilen werden gelöscht.
- **Die Klassifizierung ist streng.** Die Ausgabe wird mit entfernten ANSI-Codes gelesen (die Zusammenfassung enthält keine), und jede nicht leere Zeile muss eine sein, die der Läufer für einen Durchgangslauf druckt. Die Läuferzählungen müssen miteinander (angegebene Summen entsprechen den Ergebnissen) und mit den Fortschrittslinien (Pytest-Punkte und `PASSED` Linien gegenüber den Endzählungen, Vitest und Jest-Zeilen pro Datei gegenüber den Datei- und Suite-Zählungen) übereinstimmen, und die endgültige Zusammenfassung muss vorhanden sein. `failed: 0` / `0 failed` wird akzeptiert; Fehlschläge oder Fehler über Null sind nicht der Fall. Die Fehlerwächter von `renderTestGreen` (`hasFailureSignal`) laufen über die beibehaltenen Leitungen.
- **Alles andere wird im Ganzen zurückgegeben** , nicht an die Legacy-Filter übergeben: ein Fehler, Snapshot-Diff oder Stack-Trace, ein Konsolen- oder `stdout |` Block, Pytest-Warnungen, Coverage-Tabellen, eine fehlende oder abgeschnittene Zusammenfassung, ausführliche Jest-Überschriften, xdist- oder Watch-Mode-Ausgabe, Terminal-Neuzeichnungscodes (Cursorbewegung, Löschzeile), ein gemischtes Runner-Format oder Zählungen, die sich nicht summieren.
- Bei Eingaben über der oben genannten Analyseobergrenze wird weiterhin das alte RTK verwendet (ein Testbefehl über die Obergrenze zeichnet `rtk:structural:over-budget` auf).

**Wiederholte Protokolle** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, Formatname `docker-logs`). Das Format kommt nur vom korrelierten Befehl. Der Renderer fasst eine Reihe von `>= 3`-Zeilen, die byteidentisch, aufeinanderfolgend und routinemäßig sind (Ebenen `TRACE`, `DEBUG`, `INFO`, `NOTICE`, mit optionalem Compose-Präfix und Zeitstempel), in der ersten Zeile plus `[N repetições omitidas]` zusammen, wobei `N` die Anzahl der gelöschten Zeilen ist. Es zählt Ausführungen mit demselben Hilfsprogramm, das der Legacy-Deduplizierer verwendet (`identicalRunLength`), dessen Ausgabe unverändert bleibt. Alles andere wird wörtlich und in der Reihenfolge kopiert: Diagnoseebenen (`WARN`, `ERROR`, `FATAL`, ...), auch wenn sie wiederholt werden, Routinezeilen, die ein Fehlerwort aus dem gemeinsamen Schweregradvokabular erwähnen oder ein Ergebnis enthalten (`started`, `finished`, `listening`, ...), Fortsetzungszeilen (Stapelrahmen, Nutzlasten, Leerzeilen) und ein Routinedatensatz, der Fortsetzungszeilen besitzt. Zwei Bursts, die durch eine andere Zeile getrennt sind, werden separat gezählt. Eine Eingabe, die bereits eine Zeile in Form der Auslassungsmarkierung enthält, ist mehrdeutig und wird unverändert zurückgegeben, ebenso wie jeder Text ohne Lauf zum Ausblenden.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) komprimiert ein eingerücktes JSON Dokument. Es validiert den gesamten Text mit `JSON.parse` und entfernt dann nur die Leerzeichen zwischen Token (Leerzeichen, Tab, CR, LF) mit einem linearen String-sensitiven Scan, sodass die Ausgabe keine Neuserialisierung ist: Schlüsselreihenfolge, doppelte Schlüssel, Zahlenlexeme (`9007199254740993`, `1.50`, `1E+400`) und String-Escapes werden Byte für Byte ausgegeben, während sie eingegeben wurden, und Leerzeichen innerhalb von Strings werden beibehalten.

- Routing: Der korrelierte Befehl muss `jq`, `cat <file>.json` oder `aws` ohne `--output`-Flag oder `--output json` sein (alle anderen `--output` bleiben auf dem Legacy-Pfad). Der Text muss mit `{` oder `[` beginnen. Ein Anruf ohne Befehl wird niemals an JSON weitergeleitet. Die `rtkConfig.renderers` Zulassungsliste stimmt mit `json-output` für `jq`/`cat` und `aws` für `aws` überein, den gleichen Namen, die der Legacy-Detektor verwendet.
- Es wird ein bereits komprimiertes JSON oder ein Dokument ohne zu entfernendes Leerzeichen zurückgegeben** unverändert** . Es gibt keinen Sampling- oder Auslassungsmodus.
- Text, der nicht genau ein gültiges Dokument ist (abgeschnitten, nachgestelltes Komma, mehrere verkettete Dokumente, nachgestellte Wörter), wird unverändert zurückgegeben.
- Ein komprimiertes Dokument, das nicht in `maxCharsPerResult` passt, wird wie bei jedem anderen Format unverändert zurückgegeben.
- Eingaben über der Analyseobergrenze (512 KiB, 8.192 Zeilen, 16 KiB in einer Zeile) gehen an das Legacy- RTK ohne dass der Parser aufgerufen wird (`rtk:structural:over-budget`).
- Wenn der Strukturpfad aktiviert ist, erreicht ein an JSON weitergeleiteter Aufruf nicht mehr den alten `structured-table` Renderer: Ein JSON Array von Objekten wird mit jeder Zeile und Spalte komprimiert oder intakt gehalten, anstatt in eine Tabelle geschnitten zu werden. Der Tabellenrenderer bleibt unverändert und bedient weiterhin alle anderen Fälle (Flag aus, Eingabe über das Budget hinaus, ein anderer Befehl).

## Entfernen von Codekommentaren (`stripCodeComments` / `preserveDocstrings`)

Wenn `rtkConfig.applyToCodeBlocks` aktiviert ist, kann RTK auch Kommentare aus mit Fences abgegrenzten Codeblöcken entfernen:

- `stripCodeComments` (Standardwert `false`) — optional. Wenn `true`, entfernt RTK Kommentare aus mit Fences abgegrenzten JavaScript-
  und TypeScript-Blöcken. Historisch wurde das Flag zwar ausgelesen, aber nie angewendet; daher bleibt der Standardwert
  „beibehalten“, um eine unbemerkte Änderung im Produktivbetrieb zu vermeiden.
- `preserveDocstrings` (Standardwert `true`) — beim Entfernen von Kommentaren bleiben JSDoc-/`/** … */`-Blockkommentare
  erhalten (sie enthalten API-Dokumentation, deren Wert die durch sie verursachte Byteanzahl übersteigt). Auf `false` setzen, um
  auch diese zu entfernen.

Das Entfernen von Kommentaren ist in `open-sse/services/compression/engines/rtk/codeStripper.ts` implementiert. Dabei wird
der **TypeScript-Parser** (kein regulärer Ausdruck) verwendet, sodass Zeichenketten-, Template- und Regex-Literale nie fälschlich
als Kommentare interpretiert werden. Bei erkanntem JSX wird der Vorgang vollständig abgebrochen (damit Kommentare in JSX-Ausdruckscontainern
niemals beschädigt werden). Das Entfernen von Kommentaren wird derzeit **nur auf JavaScript und TypeScript** angewendet — für andere
Sprachen in der `CodeLanguage`-Menge des Strippers (Python, Rust, Go, Ruby, Java) werden Leerzeilen und
Leerraum reduziert, Kommentare jedoch nicht entfernt. Der Durchlauf für bereinigte Blöcke wird in
`rulesApplied` mit `rtk:code-strip` gekennzeichnet.

> **Hinweis — GCF/tabellarische Codierung ist eine separate Engine.** RTK enthält **nicht** den tabellarischen/spaltenorientierten
> „GCF“-JSON-Encoder (Graph Compact Format). Dieser Encoder — der einen älteren
> `omni-tabular`-Encoder ersetzt hat — befindet sich in der **headroom**-Engine
> (`open-sse/services/compression/engines/headroom/`, der eingebundene Codec liegt unter
> `headroom/gcf/`). Er steht in keinem Zusammenhang mit der hier dokumentierten RTK-Filterpipeline.

## Konfiguration

Globale Einstellungen sind über `/api/settings/compression` verfügbar. RTK-spezifische Einstellungen sind außerdem
über `/api/context/rtk/config` verfügbar.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` und `disabledFilters` verwenden Filter-IDs, zum Beispiel `test-vitest` oder `git-diff`.

Die vollständige Struktur von `rtkConfig` wird durch `RtkConfig` / `DEFAULT_RTK_CONFIG` in
`open-sse/services/compression/types.ts` definiert. Das gesamte Objekt wird als einzelner JSON-Wert in
der SQLite-Tabelle `key_value` unter `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`) gespeichert und beim Lesen durch `normalizeRtkConfig` normalisiert. Daher
durchläuft jedes der folgenden Felder — einschließlich `enableGrouping`, `groupingThreshold`,
`stripCodeComments` und `preserveDocstrings` — denselben Speicher und bleibt auch nach einem Neustart erhalten.

| Schlüssel              | Standardwert | Zweck                                                                                                      |
| ---------------------- | ------------ | ---------------------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`          | Engine-weit: Mindestanzahl aufeinanderfolgender identischer Zeilen zum Zusammenfassen (begrenzt auf 2–100) |
| `enableGrouping`       | `false`      | Optional: Folgen nahezu gleichwertiger aufeinanderfolgender Zeilen zusammenfassen                          |
| `groupingThreshold`    | `3`          | Mindestanzahl aufeinanderfolgender ähnlicher Zeilen, die eine Gruppierung auslöst                          |
| `stripCodeComments`    | `false`      | Optional: Kommentare aus abgegrenzten Codeblöcken entfernen (erfordert `applyToCodeBlocks`)                |
| `preserveDocstrings`   | `true`       | Beim Entfernen von Kommentaren JSDoc-/`/** … */`-Blöcke beibehalten                                        |

## API

| Route                              | Methode | Zweck                                                       |
| ---------------------------------- | ------- | ----------------------------------------------------------- |
| `/api/context/rtk/config`          | GET     | RTK-Konfiguration lesen                                     |
| `/api/context/rtk/config`          | PUT     | RTK-Konfiguration aktualisieren                             |
| `/api/context/rtk/filters`         | GET     | Filterkatalog und Ldiagnosen auflisten                      |
| `/api/context/rtk/import`          | POST    | RTK-TOML-Dateien mit Schema v1 validieren oder installieren |
| `/api/context/rtk/test`            | POST    | Vorschau der RTK-Komprimierung für eine Textnutzlast        |
| `/api/context/rtk/raw-output/[id]` | GET     | Aufbewahrte, redigierte Rohausgabe lesen                    |
| `/api/compression/preview`         | POST    | Vorschau für einen beliebigen Komprimierungsmodus           |

RTK-Testnutzlast:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Nutzlast für die Komprimierungsvorschau:

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

Verwaltungsrouten erfordern eine Dashboard-Verwaltungsauthentifizierung oder die entsprechende API-Schlüsselrichtlinie.

Nutzlast für die RTK-TOML-Validierung:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Verwenden Sie `"action": "install"`, um die validierte Datei global zu installieren. Fügen Sie
`"overwrite": true` erst hinzu, nachdem Sie das Ersetzen einer vorhandenen globalen Datei geprüft und bestätigt haben.

## Wiederherstellung der Rohausgabe

RTK gibt normalerweise nur komprimierten Text zurück. Für die Fehlersuche kann `rawOutputRetention` die geschwärzte
Rohausgabe aufbewahren:

| Wert       | Verhalten                                                        |
| ---------- | ---------------------------------------------------------------- |
| `never`    | Rohausgabe nicht aufbewahren                                     |
| `failures` | Nur Ausgaben wahrscheinlicher Fehler aufbewahren                 |
| `always`   | Jede komprimierte RTK-Rohausgabe nach der Schwärzung aufbewahren |

Aufbewahrte Dateien werden unter folgendem Pfad gespeichert:

```txt
DATA_DIR/rtk/raw-output/
```

Geheimnisse werden vor der Speicherung geschwärzt, darunter gängige Bearer-Token, API-Schlüssel, Slack-Token,
AWS-Zugriffsschlüssel sowie Zuweisungswerte wie `token=...`, `secret=...` und `password=...`. Die Analyse
speichert nur die Zeiger-ID sowie Metadaten zu Größe und Hash.

## Verifizierungs-Gate

Das fokussierte Verifizierungs-Gate führt integrierte Inline-Filtertests aus, ohne externe Befehle über eine Shell aufzurufen:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Das umfassendere RTK-Gate lautet:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Führen Sie vor der Veröffentlichung das umfassende Komprimierungs-Gate aus:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## RTK erweitern

1. Fügen Sie eine Filter-JSON-Datei hinzu oder aktualisieren Sie eine vorhandene.
2. Fügen Sie mindestens ein `tests[]`-Beispiel hinzu, das das wichtige Verhalten nachweist.
3. Fügen Sie für neue Befehlsfamilien eine Fixture unter `tests/unit/compression/fixtures/rtk/` hinzu.
4. Ergänzen Sie beim Einführen einer neuen Ausgabeklasse die Abdeckung der Befehlserkennung.
5. Führen Sie das Verifizierungs-Gate und das umfassende RTK-Gate aus.
6. Wenn der Filter projektspezifisch ist, committen Sie `.rtk/filters.json` und aktualisieren Sie `.rtk/trust.json` erst nach der Überprüfung.

---

## Intensitätsstufen (v3.8.16 +)

RTK unterstützt** 3 Intensitätsstufen** dieser Kompromiss zwischen** Kompressionsaggressivität** Und** Sicherheit** . Der Level wird über `config.intensity` in der Engine-Konfiguration eingestellt.

### Die 3 Ebenen

| Ebene                 | Linienbudget (`maxLinesPerResult` x)              | Kopf/Schwanz behalten | Token-Einsparungen | Risiko       | Am besten für                       |
| --------------------- | ------------------------------------------------- | --------------------- | ------------------ | ------------ | ----------------------------------- |
| `minimal`             | x1,5 (180 Zeilen bei der Standardeinstellung 120) | 24 / 24               | ~20-40%            | Sehr niedrig | Produktion mit kritischem Kontext   |
| `standard` (Standard) | x1 (120 Zeilen)                                   | 24 / 24               | ~50-70%            | Niedrig      | Tägliche Codierungssitzungen        |
| `aggressive`          | x0,5 (60 Zeilen)                                  | 16 / 16               | ~70-90%            | Medium       | Lange Sitzungen, maximale Ersparnis |

Die Intensität skaliert nur die**line/char Budget** . Es handelt sich nicht um einen Sicherheitsschalter: Jede Filterstufe läuft auf jeder Ebene, sodass `minimal` immer noch die Zeilen mit `dropPatterns` Übereinstimmung eines Filters löscht und weiterhin seinen `includePatterns` anwendet.

### Wo die Kürzung stattfindet

Das Budget wird in `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`) berechnet, am Anrufstandort auf `maxLinesPerResult` / `maxCharsPerResult` skaliert (`index.ts:369-374`) und durch `smartTruncate()` (`engines/rtk/smartTruncate.ts`) durchgesetzt:

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Sowohl die** Kopf** Und** Schwanz** jedes Abschnitts bleiben erhalten; Der mittlere Inhalt wird gelöscht, wenn die Kürzung einsetzt. Schweregradzeilen und Zeilen, die mit der `preserve.*Patterns` eines Filters übereinstimmen, werden außerhalb dieser Slices gehalten, und die `[rtk:truncated N lines]` Markierung wird nach der char-Übergabe neu gezählt, sodass die Zahl im Text immer mit dem übereinstimmt, was fehlt.

Wenn `maxLinesPerResult` `1` oder größer ist und das skalierte Budget zu klein für den gesamten Kopf und Schwanz ist, verkleinert sich die endgültige Kappe proportional zu beiden, bis sie passen, einschließlich der Markierungslinie. Die Schweregradlinien liegen immer noch an erster Stelle, sodass eine Ausgabe mit vielen davon länger sein kann als das Budget. Dieser Zeilenschritt verlässt immer die erste und die letzte Zeile, sodass sein kleinstes Ergebnis drei Zeilen beträgt; Die Zeichenbeschränkung kann noch weiter gesenkt werden. `0` behält den vollständigen Kopf und Schwanz und die eigenen `headLines` / `tailLines` eines Filters werden niemals verkleinert.

### Was bleibt vs. was gestrichen wird

| Inhalt                          | minimal                  | Standard                 | aggressiv                |
| ------------------------------- | ------------------------ | ------------------------ | ------------------------ |
| Fehler/Stacktraces              | ✅ erhalten              | ✅ erhalten              | ✅ erhalten              |
| Testfehler                      | ✅ erhalten              | ✅ erhalten              | ✅ erhalten              |
| Build-Fehler                    | ✅ erhalten              | ✅ erhalten              | ✅ erhalten              |
| Test besteht (ausführlich)      | ✅ erhalten              | 🟡 ist zusammengebrochen | 🟡 ist zusammengebrochen |
| Routineausgabe (Infoprotokolle) | 🟡 ist zusammengebrochen | 🟡 ist zusammengebrochen | ❌ ist gefallen          |
| Fortschrittsbalken              | 🟡 ist zusammengebrochen | ❌ ist gefallen          | ❌ ist gefallen          |
| Banner / ASCII-Kunst            | 🟡 ist zusammengebrochen | ❌ ist gefallen          | ❌ ist gefallen          |

### Garantien der Linienstufen

- **Ergebnislinien überleben.** Eine Exit-Status-Zeile (`exit code 0` / `exit code 1`), ein Status-Token in Großbuchstaben wie diejenigen, die Skripte bei einer bestandenen Prüfung ausgeben, und die eigenen `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]`-Marker der Pipeline sind von `dropPatterns` ausgenommen, werden immer von `includePatterns` aufbewahrt und niemals reduziert (`severityVocabulary.ts:isOutcomeLine`, aufgerufen von `lineFilter.ts`). Ausführliche pro-Test-Zeilen (eine pro-Test-Zeile, die mit `ok` endet, oder eine `PASS`-Zeile, die eine Testdatei benennt) können weiterhin gelöscht werden: Dafür sind die jest/cargo-Include-Listen gedacht.
- **Ein Filter kann Zeilen nur löschen, wenn sein Befehl bestätigt wird.** Die Filterauswahl greift auch auf das eigene `match.patterns` des Filters zurück, und ein Inhaltstreffer ist das Vertrauen `0.25`. Die Zeilenlöschstufen (`includePatterns` / `dropPatterns` / `collapsePatterns`) erfordern daher die Detektorkonfidenz `>= 0.5` oder das filtereigene `commands` Muster, das mit dem erkannten Befehl (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`) übereinstimmt. Bei schwächeren Beweisen trägt der Filter immer noch seine preserve/priority Muster bei, er kann einfach nichts löschen.
- **Ergebnisse aus mehreren Dateien werden pro Datei eliminiert.** Ein Tool-Ergebnis, das mehrere Dateien (`--- path ---`, `=== path ===`, `<file path=...>`) verkettet, wird in Segmente aufgeteilt und jedes behält seinen eigenen Header sowie einen Teil seines eigenen Inhalts, jedes mit seiner eigenen Drop-Anzahl (`smartTruncate.ts:splitFileSegments`). Weniger als zwei Header bedeuten, dass keine Aufteilung erfolgt, sodass der Lesevorgang einer einzelnen Datei nie umgestaltet wird.
- **Ein Nicht-Shell-Lesevorgang ist nicht auf einen Content-Detector-Treffer begrenzt.** Für Tools `read`/`glob`/`grep`-Stil benötigt eine Klassifizierung zwei ausgerichtete Inhaltsmuster, bevor die generische line/char Obergrenze angewendet wird (`index.ts:isDocumentLikeRead`).

### Die richtige Intensität wählen

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Intensität konfigurieren

**Pro Combo** (in der Combo-Konfiguration):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**Programmatisch** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) ist ein `CompressionEngine` und hat keine `updateConfig` Methode. Aktualisieren Sie stattdessen die Konfiguration einer Engine über den Registrierungsassistenten:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Überprüfung der Wirkung

Benutzen Sie die** Tor überprüfen** (siehe unten), um zu bestätigen, dass Ihr Filter bei der von Ihnen gewählten Intensität sicher ist:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Benutzerdefinierte Filterentwicklung (v3.8.16 +)

Das `engines/rtk/filters/` Verzeichnis enthält** 49 integrierte + -Filter für JSON Dateien** . Sie können Ihre eigenen hinzufügen, um die Ausgabe von benutzerdefinierten Tools zu komprimieren, die nicht durch die Standardeinstellungen abgedeckt sind.

### Filterschema (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### Beispiel: Python-Traceback-Filter

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### Laden benutzerdefinierter Filter

Platzieren Sie die Datei an einem anerkannten Speicherort:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filter werden beim Start automatisch über `loadRtkFilters()` in `open-sse/services/compression/engines/rtk/filterLoader.ts` geladen. Der Loader erkennt Filter von:

- Eingebauter Katalog: `open-sse/services/compression/engines/rtk/filters/`
- Benutzerverzeichnis: `~/.omniroute/rtk/filters/`
- Projektverzeichnis: `<project>/.rtk/filters/`

So laden Sie Filter programmgesteuert:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validierung

Filter werden beim Laden anhand des Zod Schemas validiert. Ein Filter mit fehlerhafter Struktur kann nicht geladen werden und meldet einen Fehler:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Um alle installierten Filter zu validieren, rufen Sie `runRtkFilterTests()` auf, das aus `open-sse/services/compression/engines/rtk/verify.ts` exportiert wird.

### Best Practices

1. **Geben Sie immer `tests[]`** — sie beweisen, dass Ihr Filter funktioniert und verhindern Regressionen
2. **Bei Kurzschlüssen `matchOutput` verwenden** — Wenn eine einzelne Zeile die Geschichte erzählt, ersetzen Sie den gesamten Block
3. **Bevorzugen Sie `keep` gegenüber `strip`** Die expliziten — Regeln „Immer beibehalten“ sind sicherer als „Immer entfernen“.
4. **Testen Sie auf allen 3 Intensitätsstufen** — `minimal` erweitert nur das Zeilenbudget, sodass ein Filter, der zu viel löscht, dort ebenfalls sichtbar ist; `aggressive` sollte weiterhin Fehler bewahren
5. **Verwenden Sie das `unless` Feld** — Guard-Kurzschlüsse mit „Nicht auslösen, wenn X vorhanden ist“

---

## Wiederherstellung der Rohausgabe und Überprüfung des Gates

Wenn RTK die Ausgabe aggressiv komprimiert, können Sie dies tun** den Originaltext wiederherstellen** zum Debuggen, Prüfen oder Wiedergeben.

### So funktioniert die Wiederherstellung der Rohausgabe

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### Aktivieren der Rohausgabespeicherung

**Auf Anfrage** (in der Combo-Konfiguration):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**Standard** : `rawOutput.enabled: false` (spart Speicherplatz).

### Lagerkosten

| Auf Anfrage                            | Maximal 1 MB | Maximal 10 MB |
| -------------------------------------- | ------------ | ------------- |
| Durchschnittliche komprimierte Ausgabe | ~ 5 KB       | ~ 5 KB        |
| Rohausgabe gespeichert                 | ~ 50-500 KB  | ~ 500 KB-5 MB |
| Mit 1000 requests/day                  | 50-500MB/day | 500MB-5GB/day |

> **Empfehlung** : Nur Rohausgabe aktivieren für** Debugging-Sitzungen** oder** Stichprobenprüfung** , nicht immer eingeschaltet.

### Das Original wiederherstellen

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

Das `pointerId` wird nach der Komprimierung in `CompressionStats.rtkRawOutputPointers[]` zurückgegeben. Siehe `open-sse/services/compression/engines/rtk/rawOutput.ts:102` für die Funktionssignatur.

### Das Verify Gate

Der**RTK -Filterüberprüfung** (`open-sse/services/compression/engines/rtk/verify.ts`) validiert alle Filter anhand ihres `tests[]` und stellt sicher, dass das Verhalten auf allen drei Intensitätsstufen korrekt ist.

**Rufen Sie `runRtkFilterTests()`** So führen Sie die Überprüfung durch:

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**Was es bestätigt** :

1. Jeder Filter wird geladen und besteht die Schemavalidierung
2. Jeder `tests[]` Eintrag erzeugt die erwartete Ausgabe
3. `minimal` Intensität erweitert das Leitungsbudget (x1,5), wendet aber dennoch jede Filterstufe an
4. `aggressive` Intensität bewahrt Fehler, Testfehler und Stack-Traces
5. Die komprimierte Ausgabe ist niemals größer als die ursprüngliche Eingabe

- Quelle: `open-sse/services/compression/engines/rtk/` (Motormodule plus `filters/`)

- **Vor dem Zusammenführen einen Filterwechsel durchführen** — stellt immer sicher, dass die Tests bestanden werden
- **Nach dem Upgrade RTK Engine** — Schema hat sich möglicherweise geändert
- **Regelmäßig im Monitoring** — schützt vor Drift in Prüfvorrichtungen
- **Beim Hinzufügen einer neuen tool/command Familie** — beweist, dass der neue Filter funktioniert

---

## Siehe auch

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Vollständige Übersicht über die Komprimierungspipeline
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Engine-Registrierung und integrierte Engines
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Benutzerdefinierte Engines, Sprachpakete, gestapelte Pipelines
- Quelle: `open-sse/services/compression/engines/rtk/` (Motormodule plus `filters/`)
