# RTK Compression (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

La compressione RTK è il motore di compressione di OmniRoute sensibile ai comandi per l'output del terminale e degli strumenti. È
progettata per le sessioni degli agenti di programmazione, in cui la maggior parte della crescita del contesto deriva da log dei test, output di compilazione,
rumore dei gestori di pacchetti, trascrizioni della shell, output di Docker, output di git e stack trace.

RTK può essere eseguito direttamente con `defaultMode: "rtk"` oppure come primo passaggio di una pipeline concatenata, in genere:

```txt
rtk -> caveman
```

Quest'ordine comprime prima l'output macchina ridondante, quindi consente a Caveman di condensare il testo rimanente.

Il progetto RTK upstream dichiara un risparmio del `60-90%` sull'output dei comandi. La sessione di esempio nel suo README passa da
`~118,000` token standard a `~23,900` token RTK, con un risparmio del `79.7%` (`~80%`). OmniRoute utilizza
questa media upstream per calcolare il risparmio della concatenazione con la compressione dell'input di Caveman:

```txt
Media RTK:       80% risparmiato
Input Caveman:   46% risparmiato
Concatenati:     1 - (1 - 0.80) * (1 - 0.46) = 89.2% risparmiato
Intervallo:      1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Cosa Comprime

Il catalogo integrato include attualmente 56 filtri suddivisi in queste categorie:

| Categoria | Esempi                                                        |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, test Cargo     |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, log generici della shell                |
| `docker`  | `docker ps`, log di Docker                                    |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | output JSON, stack trace, fallback per output generico        |

Il rilevatore in `open-sse/services/compression/engines/rtk/commandDetector.ts` classifica l'output
prima della selezione del filtro. I filtri possono anche corrispondere in base a un pattern di comando
o a una regex sull'output quando la classe di comando non è sufficiente.

## Risoluzione dei filtri

RTK carica i filtri nel seguente ordine:

1. Filtri del progetto da `.rtk/filters.toml` e `.rtk/filters.json`, solo se considerati attendibili.
2. Filtri globali da `DATA_DIR/rtk/filters.toml` e `DATA_DIR/rtk/filters.json`.
3. Filtri integrati da `open-sse/services/compression/engines/rtk/filters/`.

All'interno dello stesso ambito, i filtri TOML con schema RTK v1 hanno la precedenza sui filtri JSON di OmniRoute. Le espressioni TOML
`match_command` vengono verificate prima della corrispondenza per tipo di comando, in modo che un filtro importato specifico per un comando
possa sostituire un filtro più generico nello stesso ambito. L'ambito del progetto continua ad avere la precedenza sull'ambito globale,
indipendentemente dal formato del file.

I filtri del progetto sono intenzionalmente soggetti a verifica dell'attendibilità, poiché i filtri basati su espressioni regolari possono modificare il modo in cui l'output degli strumenti viene
mostrato agli agenti. Un file di filtri del progetto viene accettato quando è soddisfatta una delle seguenti condizioni:

- `rtkConfig.trustProjectFilters` è `true`.
- È impostata `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1`.
- `.rtk/trust.json` contiene l'hash SHA-256 corrispondente per il file di filtri del progetto.

Esempio di file di attendibilità:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Gli hash sono separati: `filtersSha256` autorizza `.rtk/filters.json`, mentre `filtersTomlSha256`
autorizza `.rtk/filters.toml`. La modifica di uno dei due file invalida solo la relativa voce di attendibilità. I file globali
vengono installati dall'amministratore e utilizzano il comportamento esistente per l'attendibilità dei filtri globali.

I filtri personalizzati possono essere costituiti da un singolo oggetto filtro o da un array di oggetti filtro. I filtri personalizzati non validi vengono
ignorati e segnalati dalla diagnostica di `/api/context/rtk/filters`. I filtri integrati non validi causano invece un errore immediato.

## Compatibilità con lo schema RTK TOML v1

OmniRoute può analizzare, convalidare, testare e installare file di filtri dichiarativi utilizzando lo schema RTK TOML v1.
I campi supportati sono `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` e i test inline `[[tests.<filter>]]`.
I campi sconosciuti, le espressioni regolari non valide o non sicure, le regole di rimozione e mantenimento simultanee, i file di dimensioni superiori a
1 MiB e i riferimenti a filtri sconosciuti vengono rifiutati. Un file i cui test inline non vengono superati può essere
convalidato per l'ispezione, ma non può essere installato o caricato. Gli errori di caricamento dei file personalizzati rimangono
fail-open: il file non valido viene ignorato e i filtri rimanenti continuano a funzionare.

OmniRoute riceve l'output dello strumento dopo che il client lo ha già acquisito, pertanto `filter_stderr = true`
non può modificare l'acquisizione del processo. Il campo viene accettato come no-op e la convalida restituisce un avviso.
Questa funzionalità viene intenzionalmente descritta come **compatibilità con lo schema RTK TOML v1**, non come compatibilità completa
con l'eseguibile RTK, gli hook della shell, le implementazioni dei comandi Rust o la struttura del relativo archivio di attendibilità.

La vista RTK avanzata della dashboard accetta TOML incollato o caricato. La convalida è di sola lettura.
L'installazione scrive atomicamente `DATA_DIR/rtk/filters.toml` con autorizzazioni restrittive e aggiorna
il catalogo dei filtri attivo senza richiedere un riavvio. La sostituzione di un file esistente richiede una conferma esplicita tramite `overwrite`
e crea prima `DATA_DIR/rtk/filters.toml.bak`.

## DSL dei filtri

I filtri utilizzano lo schema JSON descritto in [Formato delle regole di compressione](./COMPRESSION_RULES_FORMAT.md).
Il runtime applica queste fasi nell'ordine seguente:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> rimozione/inclusione delle righe
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Campi importanti:

| Campo                        | Scopo                                                                               |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Rimuove le sequenze di colore/controllo del terminale prima del confronto           |
| `rules.filterStderr`         | Normalizza i prefissi stderr comuni prima del confronto/filtro                      |
| `rules.replace`              | Applica sostituzioni regex ordinate                                                 |
| `rules.matchOutput`          | Restituisce un riepilogo compatto quando l'output corrisponde a una condizione nota |
| `rules.matchOutput[].unless` | Ignora la scorciatoia quando è presente un pattern di errore/fallimento             |
| `rules.dropPatterns`         | Rimuove le righe superflue                                                          |
| `rules.includePatterns`      | Privilegia le righe su cui è possibile intervenire                                  |
| `rules.collapsePatterns`     | Raggruppa le righe corrispondenti ripetute                                          |
| `rules.deduplicate`          | Attivazione facoltativa per filtro: raggruppa le righe duplicate consecutive        |
| `rules.truncateLineAt`       | Troncamento per riga compatibile con Unicode                                        |
| `rules.onEmpty`              | Messaggio di riserva se tutte le righe vengono escluse                              |
| `tests[]`                    | Esempi inline utilizzati dal controllo di verifica                                  |

I filtri integrati devono includere esempi inline in `tests[]`. Anche i filtri personalizzati dovrebbero
includerli, soprattutto quando vengono condivisi tra progetti.

## Deduplicazione delle righe (due livelli)

RTK comprime le righe duplicate a due livelli indipendenti:

1. **`deduplicate` per filtro (facoltativo, valore predefinito `false`).** Un filtro può impostare `rules.deduplicate: true`
   per comprimere le righe duplicate consecutive _all'interno dell'output corrispondente a quel filtro_, prima del troncamento.
   Questa operazione viene eseguita in `lineFilter.ts`. Per i filtri legacy, viene abilitata automaticamente quando il filtro definisce
   `collapsePatterns`. Schema: `deduplicate: z.boolean().default(false)` in
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` a livello di motore (valore predefinito `3`).** Dopo l'esecuzione di tutti i filtri, il motore comprime
   qualsiasi sequenza di `>= deduplicateThreshold` righe consecutive identiche nell'intero risultato
   (`deduplicateRepeatedLines`, applicato in `engines/rtk/index.ts`). Durante la normalizzazione, il valore viene limitato all'intervallo 2–100.

Il passaggio per filtro viene eseguito per primo (all'interno del filtro), mentre quello a livello di motore viene eseguito per ultimo (sull'output
combinato), pertanto i due si combinano senza doppi conteggi.

## Raggruppamento delle righe (`enableGrouping`)

Quando `rtkConfig.enableGrouping` è impostato su `true` (valore predefinito `false`), RTK esegue un ulteriore passaggio `groupSimilarLines`
sul risultato successivo alla deduplicazione, che comprime sequenze di righe consecutive _quasi equivalenti_ (non identiche byte per byte).
`rtkConfig.groupingThreshold` (valore predefinito `3`) rappresenta la lunghezza minima della sequenza che attiva
il raggruppamento. È la controparte strutturale di `deduplicateThreshold`: la deduplicazione gestisce le ripetizioni esatte,
mentre il raggruppamento gestisce «la stessa struttura con piccole differenze». Entrambi i flag fanno parte del JSON `rtkConfig`
salvato nella tabella `key_value` (vedere la sezione Configurazione sopra), pertanto l'impostazione persiste dopo i riavvii.

## Rendering strutturali (opt-in)

Il risultato di uno strumento può essere riepilogato dal suo formato invece che tagliato dai filtri. Questo è disattivato per impostazione predefinita e richiede tutti: il flag di funzionalità `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (vedi [Flag di funzionalità](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` e una richiesta la cui politica di compressione consente RTK (una richiesta `safe` non viene mai eseguita RTK, quindi non raggiunge mai questo percorso). Se uno di essi è disattivato, l'output è identico in byte alla pipeline legacy. Il flag viene letto una volta per richiesta al punto di ingresso della compressione e viaggia con la richiesta alla chiave di memoizzazione e all'addetto alla compressione; non può essere impostato da `stepConfig`.

Il primo formato è uno `git diff` unificato (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Mantiene ogni intestazione di file, metadati significativi (file creati, eliminati, rinominati, copiati e modificati in modalità), ogni intestazione di blocco e ogni riga modificata, aggiunge un conteggio `# +N -M` per file calcolato dall'intero input ed elimina gli ID blob e il contesto invariato. La spedizione vive a `engines/rtk/renderers/structural.ts`:

- Funziona sull'output originale, prima di qualsiasi filtro, deduplicazione o troncamento. Un riepilogo accettato va direttamente alla contabilità dei token e alla conservazione dei dati grezzi.
- Il formato deriva dal comando shell correlato (`git diff` / `git show`) quando ce n'è uno, altrimenti da una firma diff sulla prima riga. Gli strumenti non shell, il testo dell'assistente e i blocchi di codice non vengono mai indirizzati qui, con un'eccezione: lo strumento nativo `Grep` (vedere "Ricerca corrispondenze" di seguito), selezionato in base al nome dello strumento; in un corpo di risposta è presente solo uno `local_shell_call_output` idoneo. Anthropic `tool_result` i blocchi contrassegnati `is_error: true` o contenenti `cache_control` vengono restituiti intatti, come prima.
- Viene restituita una differenza riconosciuta che non può essere riepilogata fedelmente** invariato** : differenze combinate (unite), indicatori di conflitto, sezioni binarie (`Binary files … differ`, `GIT binary patch`), blocchi il cui conteggio delle righe dichiarate non corrisponde, output di differenze di parole (`--word-diff`, `--color-words` o un pezzo senza riga modificata), sezioni troncate o testo finale. Lo stesso vale quando il riepilogo supera `maxLinesPerResult` / `maxCharsPerResult` (dopo il ridimensionamento dell'intensità di `effectiveMaxLines`, che non scende mai al di sotto di una riga, quindi `maxLinesPerResult` di `0` qui è un budget di una riga; sul percorso legacy taglia qualsiasi output più lungo di una riga ma mantiene l'intera testa e coda) o non è inferiore in token.
- Soffitto dell'analisi: l'input su 512 KiB, 8.192 righe o 16 KiB (UTF-8 byte) su una riga salta il parser e utilizza l'eredità RTK; viene registrata la regola `rtk:structural:over-budget` in modo da poter misurare l'incidenza.
- Un progetto o un filtro globale che corrisponde al comando, a qualsiasi filtro abilitato esplicitamente o al filtro corrispondente che viene disabilitato esplicitamente mantiene il percorso legacy. La lista consentita `rtkConfig.renderers` viene confrontata con il nome del formato (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, un nome del corridore per l'output del test e i formati di elenco riportati di seguito).

### Elenchi di file

`engines/rtk/renderers/fileListing.ts` riassume gli elenchi di directory e file. Ogni nome e percorso viene mantenuto; vengono eliminate solo le colonne che non contengono informazioni sul percorso. Nomi della lista consentita tra parentesi.

| Fonte (nome `rtkConfig.renderers` )                      | Riconosciuto da                                                                                                                                                            | Riepilogo                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ls -l` (`shell-ls`)                                     | comando correlato con un breve cluster di opzioni contenente `l`                                                                                                           | `total`, quindi `mode size name` per voce (i collegamenti simbolici mantengono `name -> target`). I conteggi e le date dei collegamenti vengono eliminati; uno owner/group identico su ogni riga diventa una riga `owner:group`, altrimenti rimane per voce.                                                                         |
| `find` (`shell-find`)                                    | comando correlato                                                                                                                                                          | Percorsi raggruppati per directory come `dir/ (N)` più gli N nomi rientrati, in ordine di prima apparizione. Una directory con meno di 3 voci mantiene i percorsi completi.                                                                                                                                                          |
| `tree` (`shell-tree`)                                    | comando correlato o (nessun comando) una riga radice, un connettore sulla riga 2 e un piè di pagina i cui conteggi corrispondono                                           | Due spazi per livello invece di disegnare caratteri (layout Unicode, ASCII e spazi unificatori), `/` dopo una directory che ha figli, piè di pagina mantenuto alla lettera.                                                                                                                                                          |
| `Glob` nativo ed elenchi di directory (`native-listing`) | nome dello strumento `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` o `dir` (in ogni caso) | Un percorso per riga, facoltativamente dietro un'intestazione `Found N files` il cui conteggio deve corrispondere. Raggruppato come per `find`, ma una serie di percorsi termina quando la directory cambia, perché l'ordine di un risultato Glob è significativo. La busta del messaggio `tool_result` /tool non viene mai toccata. |

Viene restituito un elenco** invariato** quando una riga non è classificata: una diagnostica (`find: …: Permission denied`, `ls: cannot open …`), una nota di troncamento, corrispondenze di ricerca (`path:12:text`), un conteggio `Found N` o piè di pagina errato, finali CRLF/LF misti (un CR solitario può far parte di un nome) o un'opzione che modifica il layout (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). Gli elenchi CRLF vengono letti e riepilogati con LF. `ls` senza `-l`, una pipe in qualsiasi cosa tranne `head`/`tail`/`sort`/`uniq`/`cat` e un risultato `find` o `ls` senza comando correlato rimangono sul percorso legacy. Senza un risparmio in token, o al di sopra della linea RTK e dei limiti di caratteri, viene mantenuto anche l'originale.

### Corrispondenze di ricerca (`rg`, `grep`, `ag`, nativo `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, formato `shell-grep`) riassume l'output della ricerca in modalità contenuto, dove ogni riga è `path:line:text` (`rg -n`, `grep -rn`). Per file, in ordine di visualizzazione, mantiene il percorso, il numero totale di corrispondenze, le prime cinque corrispondenze letterali (numero di riga incluso) e un conteggio `(+N omitted)` ; un'intestazione `N matches in M files` di una riga apre il riepilogo. Il comando viene riconosciuto dalla chiamata alla shell correlata (`rg`, `grep`, `ag`) e anche l'output deve aprirsi come un elenco di corrispondenze, altrimenti viene eseguito il percorso legacy. Per `rg` e `grep` il comando deve anche chiedere i numeri di riga (`-n`, `--line-number`, `--vimgrep`; vince l'ultimo di `-n` / `-N` / `--no-line-number` ): senza di essi un prefisso numerico è il contenuto del file, non una posizione, quindi l'output ritorna invariato.

Lo strumento nativo `Grep` viene instradato in base al nome dello strumento (senza distinzione tra maiuscole e minuscole) tramite `NATIVE_TOOL_ROUTES` in `structural.ts`, poiché RTK non esegue mai filtri shell su strumenti non shell. L'output della modalità contenuto è riepilogato allo stesso modo; un'intestazione `Found N matches` opzionale e un piè di pagina `[Showing results with pagination = …]` vengono mantenuti alla lettera, quindi la busta sopravvive. Gli output `files_with_matches`, count e "nomatch" non si aprono come un elenco di corrispondenze e rimangono sul percorso legacy.

Il renderer convalida l'intero elenco e rifiuta la prima riga che non si adatta: una riga di contesto (`path-12-text`) o un separatore `--`, un avviso `Binary file … matches`, un errore I/O come `rg: … No such file or directory`, una riga vuota, un campo di riga non numerico o un percorso con due punti ambigui (un percorso di unità Windows ). Un elenco che inizia valido e termina con una riga sconosciuta viene quindi restituito per intero, mai con un conteggio parziale.

### Stato Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, formato `git-status`) accetta solo la forma testuale v1: una riga `## branch` opzionale, quindi le voci `XY path`. Mantiene la diramazione alla lettera e divide le voci in `staged`, `unstaged`, `unmerged`, `untracked` e `ignored`, ciascuna con il suo totale. Sotto entrambi appare un file modificato su entrambi gli assi (`MM`), con la lettera di ciascun asse; le rinominazioni e le copie mantengono entrambi i lati (`R old.ts -> new.ts`). Le voci organizzate, non organizzate e non unite sono elencate per intero; i file non tracciati e ignorati sono raggruppati per directory con un totale e i loro primi tre nomi. I percorsi tra virgolette (nomi con spazi o byte speciali) sono elencati come scritti, mai raggruppati.

Il comando deve richiedere questo formato (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); lo `git status` leggibile dall'uomo rimane sul percorso legacy. output `-z` (NUL separato), porcellana v2, codici colore, lettere di stato sconosciute, una ridenominazione senza entrambi i lati, una linea `##` dopo la prima o qualsiasi linea vagante vengono restituiti per intero: `-z` e v2 vengono riconosciuti solo dal comando quindi non raggiungono mai un filtro di troncamento.

### Output del test runner (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) riassume un test eseguito in modo dimostrabile. Il formato prende il nome dal comando correlato (`vitest`, `jest`, `pytest`, anche dietro `npx`, `pnpm exec`, `yarn`, `python -m` e `uv run`); uno script di pacchetto come `npm test` instrada solo quando l'output stesso identifica il corridore. Senza un comando non si indovina nulla. I nomi della lista consentita `rtkConfig.renderers` sono `test-vitest`, `test-jest` e `test-pytest` e un riepilogo accettato è contrassegnato con `rtk-render:test-summary`.

- **Tenuto:** i totali del corridore (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` e la riga finale `N passed, M skipped in Xs` ), dietro una nota di una riga con il numero di righe di avanzamento omesse. Il passaggio per file, per test e le linee con punti di avanzamento vengono eliminati.
- **La classificazione è rigorosa.** L'output viene letto con i codici ANSI rimossi (il riepilogo non ne contiene) e ogni riga non vuota deve essere quella stampata dal corridore per una corsa di passaggio. I conteggi del corridore devono concordare tra loro (i totali dichiarati corrispondono ai risultati) e con le linee di avanzamento (punti pytest e linee `PASSED` rispetto ai conteggi finali, linee Vitest e Jest per-file rispetto ai conteggi di file e suite) e il riepilogo finale deve essere presente. `failed: 0` / `0 failed` è accettato; qualsiasi conteggio di errori o errori superiore allo zero non lo è. Le guardie del fallimento di `renderTestGreen` (`hasFailureSignal`) corrono sulle linee mantenute.
- **Tutto il resto viene restituito intero** , non consegnati ai filtri legacy: un errore, una differenza di snapshot o un'analisi dello stack, un blocco della console o `stdout |`, avvisi pytest, tabelle di copertura, un riepilogo mancante o troncato, intestazioni Jest dettagliate, xdist o output in modalità orologio, codici di ridisegno del terminale (movimento del cursore, riga di cancellazione), un formato runner misto o conteggi che non tornano.
- L'input sul soffitto di analisi riportato sopra utilizza ancora l'eredità RTK (un comando di test sul soffitto registra `rtk:structural:over-budget`).

**Registri ripetuti** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nome del formato `docker-logs`). Il formato proviene solo dal comando correlato. Il renderer comprime una sequenza di righe `>= 3` identiche in byte, consecutive e di routine (livelli `TRACE`, `DEBUG`, `INFO`, `NOTICE`, con un prefisso di composizione e un timestamp opzionali) nella prima riga più `[N repetições omitidas]`, dove `N` è il numero di righe eliminate. Conta le esecuzioni con lo stesso helper utilizzato dal deduplicatore legacy (`identicalRunLength`), il cui output è invariato. Tutto il resto viene copiato parola per parola e in ordine: livelli diagnostici (`WARN`, `ERROR`, `FATAL`, ...) anche se ripetuti, righe di routine che menzionano una parola di errore dal vocabolario di gravità condiviso o riportano un risultato (`started`, `finished`, `listening`, ...), righe di continuazione (stack frame, payload, righe vuote) e un record di routine che possiede righe di continuazione. Due raffiche separate da qualsiasi altra linea vengono conteggiate separatamente. Un input che contiene già una riga a forma di indicatore di omissione è ambiguo e viene restituito invariato, così come qualsiasi testo senza sequenza da comprimere.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compatta un documento JSON rientrato. Convalida l'intero testo con `JSON.parse` e quindi rimuove solo lo spazio bianco tra i token (spazio, tab, CR, LF) con una scansione lineare in grado di riconoscere le stringhe, quindi l'output non è una riserializzazione: l'ordine delle chiavi, le chiavi duplicate, i lessemi numerici (`9007199254740993`, `1.50`, `1E+400`) e gli escape delle stringhe escono byte per byte mentre entrano e viene mantenuto lo spazio bianco all'interno delle stringhe.

- Routing: il comando correlato deve essere `jq`, `cat <file>.json` o `aws` senza flag `--output` o `--output json` (qualsiasi altro `--output` rimane nel percorso legacy). Il testo deve iniziare con `{` o `[`. Una chiamata senza comando non viene mai instradata a JSON. La lista consentita `rtkConfig.renderers` corrisponde `json-output` per `jq`/`cat` e `aws` per `aws`, gli stessi nomi utilizzati dal rilevatore legacy.
- Viene restituito JSON già compatto o un documento senza spazi bianchi da rimuovere** invariato** . Non esiste una modalità di campionamento o di omissione.
- Il testo che non è esattamente un documento valido (troncato, virgola finale, diversi documenti concatenati, parole finali) viene restituito invariato.
- Un documento compattato che non rientra `maxCharsPerResult` viene restituito invariato, come per qualsiasi altro formato.
- L'input oltre il limite massimo dell'analisi (512 KiB, 8.192 righe, 16 KiB su una riga) va al legacy RTK senza che venga chiamato il parser (`rtk:structural:over-budget`).
- Con il percorso strutturale attivo, una chiamata instradata a JSON non raggiunge più il renderer `structured-table` legacy: un array di oggetti JSON viene compattato con ogni riga e colonna, o mantenuto intatto, invece di essere tagliato in una tabella. Il renderer della tabella è rimasto invariato e funziona ancora in ogni altro caso (flag disattivato, input fuori budget, comando diverso).

## Rimozione dei commenti dal codice (`stripCodeComments` / `preserveDocstrings`)

Quando `rtkConfig.applyToCodeBlocks` è abilitato, RTK può anche rimuovere i commenti dai blocchi di codice delimitati:

- `stripCodeComments` (valore predefinito `false`) — facoltativo. Quando è impostato su `true`, RTK rimuove i commenti dai blocchi delimitati
  JavaScript e TypeScript. Storicamente il flag veniva letto ma mai applicato, quindi il valore predefinito rimane
  «mantieni» per evitare una modifica invisibile in produzione.
- `preserveDocstrings` (valore predefinito `true`) — durante la rimozione dei commenti, i commenti di blocco JSDoc/`/** … */` vengono
  mantenuti (contengono documentazione API che vale più dei byte che occupano). Impostarlo su `false` per rimuovere
  anche questi commenti.

La rimozione dei commenti è implementata in `open-sse/services/compression/engines/rtk/codeStripper.ts`. Utilizza
il **parser TypeScript** (non un'espressione regolare), in modo che le stringhe e i valori letterali template e regex non vengano mai scambiati
per commenti; inoltre, interrompe completamente l'operazione quando rileva JSX (così i commenti nei contenitori di espressioni JSX non vengono
mai danneggiati). Attualmente, la rimozione dei commenti si applica **solo a JavaScript e TypeScript** — gli altri
linguaggi nell'insieme `CodeLanguage` dello stripper (Python, Rust, Go, Ruby, Java) prevedono la compressione delle righe vuote e
degli spazi bianchi, ma non la rimozione dei commenti. L'esecuzione sul blocco ripulito viene contrassegnata con `rtk:code-strip` in
`rulesApplied`.

> **Nota — GCF / la codifica tabulare è un motore separato.** RTK **non** contiene il codificatore JSON
> tabulare/colonnare «GCF» (Graph Compact Format). Tale codificatore — che ha sostituito un precedente codificatore
> `omni-tabular` — si trova nel motore **headroom**
> (`open-sse/services/compression/engines/headroom/`, con il codec incorporato in
> `headroom/gcf/`). Non è correlato alla pipeline di filtri RTK documentata qui.

## Configurazione

Le impostazioni globali sono disponibili tramite `/api/settings/compression`. Le impostazioni specifiche di RTK sono disponibili anche tramite `/api/context/rtk/config`.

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

`enabledFilters` e `disabledFilters` utilizzano gli ID dei filtri, ad esempio `test-vitest` o `git-diff`.

La struttura completa di `rtkConfig` è definita da `RtkConfig` / `DEFAULT_RTK_CONFIG` in `open-sse/services/compression/types.ts`. L'intero oggetto viene salvato come un singolo valore JSON nella tabella SQLite `key_value` con `namespace = "compression"`, `key = "rtkConfig"` (`src/lib/db/compression.ts`) e normalizzato in fase di lettura da `normalizeRtkConfig`. Pertanto, ogni campo riportato di seguito — inclusi `enableGrouping`, `groupingThreshold`, `stripCodeComments` e `preserveDocstrings` — viene gestito dallo stesso archivio e persiste dopo un riavvio.

| Chiave                 | Valore predefinito | Scopo                                                                                           |
| ---------------------- | ------------------ | ----------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`                | A livello di motore: numero minimo di righe consecutive identiche da comprimere (2–100)         |
| `enableGrouping`       | `false`            | Facoltativo: comprime sequenze di righe consecutive quasi equivalenti                           |
| `groupingThreshold`    | `3`                | Numero minimo di righe consecutive simili che attiva il raggruppamento                          |
| `stripCodeComments`    | `false`            | Facoltativo: rimuove i commenti dai blocchi di codice delimitati (richiede `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`             | Durante la rimozione dei commenti, conserva i blocchi JSDoc/`/** … */`                          |

## API

| Route                              | Metodo | Scopo                                                              |
| ---------------------------------- | ------ | ------------------------------------------------------------------ |
| `/api/context/rtk/config`          | GET    | Legge la configurazione RTK                                        |
| `/api/context/rtk/config`          | PUT    | Aggiorna la configurazione RTK                                     |
| `/api/context/rtk/filters`         | GET    | Elenca il catalogo dei filtri e la diagnostica di caricamento      |
| `/api/context/rtk/import`          | POST   | Convalida o installa file conformi allo schema TOML RTK v1         |
| `/api/context/rtk/test`            | POST   | Mostra un'anteprima della compressione RTK per un payload testuale |
| `/api/context/rtk/raw-output/[id]` | GET    | Legge l'output grezzo oscurato conservato                          |
| `/api/compression/preview`         | POST   | Mostra un'anteprima di qualsiasi modalità di compressione          |

Payload di test RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Payload per l'anteprima della compressione:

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

Le route di gestione richiedono l'autenticazione di gestione della dashboard o la policy della chiave API corrispondente.

Payload di convalida TOML RTK:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Utilizzare `"action": "install"` per installare globalmente il file convalidato. Aggiungere `"overwrite": true` solo dopo aver esaminato e confermato la sostituzione di un file globale esistente.

## Recupero dell'output grezzo

RTK normalmente restituisce solo testo compresso. Per il debug, `rawOutputRetention` può conservare
l'output grezzo oscurato:

| Valore     | Comportamento                                                    |
| ---------- | ---------------------------------------------------------------- |
| `never`    | Non conserva l'output grezzo                                     |
| `failures` | Conserva solo l'output relativo a probabili errori               |
| `always`   | Conserva ogni output grezzo compresso da RTK, dopo l'oscuramento |

I file conservati vengono scritti in:

```txt
DATA_DIR/rtk/raw-output/
```

I segreti vengono oscurati prima della persistenza, inclusi i comuni bearer token, chiavi API, token Slack,
chiavi di accesso AWS e valori in stile assegnazione `token=...`, `secret=...`, `password=...`. Le analisi
memorizzano solo l'ID del puntatore, la dimensione e i metadati dell'hash.

## Gate di verifica

Il gate di verifica mirato esegue i test integrati dei filtri inline senza invocare comandi esterni tramite shell:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Il gate RTK più ampio è:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Esegui il gate di compressione completo prima del rilascio:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Estensione di RTK

1. Aggiungi o aggiorna un file JSON di filtro.
2. Includi almeno un esempio `tests[]` che dimostri il comportamento importante.
3. Aggiungi una fixture in `tests/unit/compression/fixtures/rtk/` per le nuove famiglie di comandi.
4. Aggiungi la copertura del rilevamento dei comandi quando introduci una nuova classe di output.
5. Esegui i gate di verifica e RTK completo.
6. Se il filtro è locale al progetto, esegui il commit di `.rtk/filters.json` e aggiorna `.rtk/trust.json` solo dopo la revisione.

---

## Livelli di intensità (v3.8.16 +)

RTK supporta** 3 livelli di intensità** quel compromesso tra** aggressività della compressione** E** sicurezza** . Il livello viene impostato tramite `config.intensity` nella configurazione del motore.

### I 3 livelli

| Livello                  | Budget di linea (`maxLinesPerResult` x)    | Testa/coda mantenute | Risparmio simbolico | Rischio     | Meglio per                         |
| ------------------------ | ------------------------------------------ | -------------------- | ------------------- | ----------- | ---------------------------------- |
| `minimal`                | x1.5 (180 righe al valore predefinito 120) | 24 / 24              | ~20-40%             | Molto basso | Produzione con contesto critico    |
| `standard` (predefinito) | x1 (120 linee)                             | 24 / 24              | ~50-70%             | Basso       | Sessioni di codifica giornaliere   |
| `aggressive`             | x0,5 (60 righe)                            | 16 / 16              | ~70-90%             | Medio       | Sessioni lunghe, massimo risparmio |

L'intensità scala solo il** bilancio line/char** . Non è un interruttore di sicurezza: ogni fase del filtro viene eseguita a ogni livello, quindi `minimal` elimina comunque le righe della corrispondenza `dropPatterns` di un filtro e applica comunque il suo `includePatterns`.

### Dove avviene il troncamento

Il budget viene calcolato in `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), scalato in `maxLinesPerResult` / `maxCharsPerResult` nel sito della chiamata (`index.ts:369-374`) e applicato da `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Entrambi i** Testa** E** coda** di ogni sezione sono conservati; il contenuto centrale viene eliminato quando entra in funzione il troncamento. Le linee di gravità e le linee che corrispondono a `preserve.*Patterns` di un filtro vengono mantenute all'esterno di tali sezioni e il marcatore `[rtk:truncated N lines]` viene riconteggiato dopo il passaggio dei caratteri, quindi il numero nel testo corrisponde sempre a ciò che manca.

Quando `maxLinesPerResult` è `1` o più e il budget ridimensionato è troppo piccolo per l'intera testa e coda, il limite finale si restringe entrambi in proporzione finché non si adattano, linea di riferimento inclusa. I limiti di gravità sono ancora in cima, quindi un risultato con molti di essi può essere più lungo del budget. Questo passaggio di riga lascia sempre la prima e l'ultima riga, quindi il suo risultato più piccolo è tre righe; il limite di caratteri può ancora ridursi ulteriormente. `0` mantiene la testa e la coda complete e `headLines` / `tailLines` del filtro non vengono mai ridotti.

### Cosa resta e cosa viene tagliato

| Contenuto                                | minimo        | standard      | aggressivo    |
| ---------------------------------------- | ------------- | ------------- | ------------- |
| Errori/tracce dello stack                | ✅ conservato | ✅ conservato | ✅ conservato |
| Fallimenti nei test                      | ✅ conservato | ✅ conservato | ✅ conservato |
| Errori di costruzione                    | ✅ conservato | ✅ conservato | ✅ conservato |
| Il test supera (dettaglio)               | ✅ conservato | 🟡 è crollata | 🟡 è crollata |
| Output di routine (registri informativi) | 🟡 è crollata | 🟡 è crollata | ❌ è caduto   |
| Barre di avanzamento                     | 🟡 è crollata | ❌ è caduto   | ❌ è caduto   |
| Banner/ ASCII art                        | 🟡 è crollata | ❌ è caduto   | ❌ è caduto   |

### Garanzie degli stadi di linea

- **Le linee di risultato sopravvivono.** Una riga di stato di uscita (`exit code 0` / `exit code 1`), un token di stato in maiuscolo come quelli stampati dagli script su un controllo superato e i marcatori `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` della pipeline sono esenti da `dropPatterns`, sempre mantenuti da `includePatterns` e mai compressi (`severityVocabulary.ts:isOutcomeLine`, chiamato da `lineFilter.ts`). Le righe dettagliate per-test (una riga per-test che termina con `ok` o una riga `PASS` che nomina un file di test) sono ancora rilasciabili: questo è lo scopo degli elenchi di inclusione jest/cargo.
- **Un filtro può eliminare righe solo quando il suo comando viene confermato.** Anche la selezione del filtro ricade sul `match.patterns` del filtro stesso e un risultato positivo è la confidenza `0.25`. Le fasi di eliminazione della riga (`includePatterns` / `dropPatterns` / `collapsePatterns`) richiedono pertanto la confidenza del rilevatore `>= 0.5` o il modello `commands` del filtro che corrisponde al comando rilevato (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Con prove più deboli, il filtro contribuisce ancora con i suoi modelli preserve/priority, semplicemente non può eliminare nulla.
- **I risultati con più file vengono eliminati per file.** Il risultato di uno strumento che concatena diversi file (`--- path ---`, `=== path ===`, `<file path=...>`) viene suddiviso in segmenti e ognuno mantiene la propria intestazione più una parte del proprio contenuto, ciascuno con il proprio conteggio di cadute (`smartTruncate.ts:splitFileSegments`). Meno di due intestazioni significa nessuna divisione, quindi la lettura di un singolo file non viene mai rimodellata.
- **Una lettura non shell non è limitata a un colpo del rilevatore di contenuto.** Per gli strumenti di stile `read`/`glob`/`grep` una classificazione necessita di due modelli di contenuto allineati prima che si applichi il limite line/char generico (`index.ts:isDocumentLikeRead`).

### Scegliere la giusta intensità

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

### Configurazione dell'intensità

**Per combo** (nella configurazione combinata):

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

**A livello di programmazione** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) è uno `CompressionEngine` e non ha un metodo `updateConfig`. Aggiorna invece la configurazione di un motore tramite l'helper del registro:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Verifica dell'effetto

Usa il** Verifica porta** (vedi sotto) per confermare che il filtro è sicuro all'intensità scelta:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Sviluppo di filtri personalizzati (v3.8.16 +)

La directory `engines/rtk/filters/` contiene** 49 file + con filtro JSON integrato** . Puoi aggiungerne uno tuo per comprimere l'output da strumenti personalizzati non coperti dalle impostazioni predefinite.

### Schema filtro (Zod)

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

### Esempio: filtro traceback Python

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

### Caricamento filtri personalizzati

Posiziona il file in una posizione riconosciuta:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

I filtri vengono caricati automaticamente all'avvio tramite `loadRtkFilters()` in `open-sse/services/compression/engines/rtk/filterLoader.ts`. Il caricatore rileva i filtri da:

- Catalogo integrato: `open-sse/services/compression/engines/rtk/filters/`
- Directory utente: `~/.omniroute/rtk/filters/`
- Directory del progetto: `<project>/.rtk/filters/`

Per caricare i filtri a livello di codice:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validazione

I filtri vengono convalidati rispetto allo schema Zod al caricamento. Un filtro con una struttura errata non verrà caricato e registrerà un errore:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Per convalidare tutti i filtri installati, chiamare `runRtkFilterTests()` che viene esportato da `open-sse/services/compression/engines/rtk/verify.ts`.

### Migliori pratiche

1. **Includi sempre `tests[]`** — dimostrano che il tuo filtro funziona e previene le regressioni
2. **Utilizzare `matchOutput` per i cortocircuiti** — se una singola riga racconta la storia, sostituisci l'intero blocco
3. **Preferisco `keep` a `strip`** — le regole esplicite "conserva sempre" sono più sicure di "rimuovi sempre"
4. **Testare tutti e 3 i livelli di intensità** — `minimal` allarga solo il budget della linea, quindi un filtro che cancella troppo è ugualmente visibile lì; `aggressive` dovrebbe comunque preservare gli errori
5. **Utilizza il campo `unless`** — protegge i cortocircuiti con "non attivare se X è presente"

---

## Recupero output raw e verifica gate

Quando RTK comprime l'output in modo aggressivo, puoi farlo** recuperare il testo originale** per il debug, il controllo o la riproduzione.

### Come funziona il recupero dell'output non elaborato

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

### Abilitazione dell'archiviazione dell'output non elaborato

**Su richiesta** (nella configurazione combinata):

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

**Predefinito** : `rawOutput.enabled: false` (salva spazio di archiviazione).

### Costo di archiviazione

| Su richiesta               | Limite di 1 MB | Limite di 10 MB |
| -------------------------- | -------------- | --------------- |
| Produzione media compressa | ~ 5KB          | ~ 5KB           |
| Output grezzo archiviato   | ~ 50-500KB     | ~ 500KB-5MB     |
| Con 1000 requests/day      | 50-500MB/day   | 500MB-5GB/day   |

> **Raccomandazione** : abilita solo l'output grezzo per** sessioni di debug** O** audit campione** , non sempre attivo.

### Recuperare l'originale

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

Lo `pointerId` viene restituito in `CompressionStats.rtkRawOutputPointers[]` dopo la compressione. Vedi `open-sse/services/compression/engines/rtk/rawOutput.ts:102` per la firma della funzione.

### La porta di verifica

IL**RTK Verifica del filtro** (`open-sse/services/compression/engines/rtk/verify.ts`) convalida tutti i filtri rispetto al relativo `tests[]` e garantisce che il comportamento sia corretto a tutti e 3 i livelli di intensità.

**Chiama `runRtkFilterTests()`** per eseguire la verifica:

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

**Ciò che convalida** :

1. Ogni filtro carica e supera la convalida dello schema
2. Ogni voce `tests[]` produce l'output previsto
3. L'intensità `minimal` amplia il budget della linea (x1,5) ma applica comunque ogni fase del filtro
4. L'intensità `aggressive` preserva gli errori, gli errori dei test e le tracce dello stack
5. L'output compresso non è mai più grande dell'input originale

- Fonte: `open-sse/services/compression/engines/rtk/` (moduli motore più `filters/`)

- **Prima di unire un cambio di filtro** — garantisce sempre il superamento dei test
- **Dopo aver aggiornato il motore RTK** Lo schema — potrebbe essere cambiato
- **Periodicamente in monitoraggio** — protegge dalla deriva nei dispositivi di prova
- **Quando si aggiunge una nuova famiglia tool/command** — dimostra che il nuovo filtro funziona

---

## Vedi anche

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Panoramica completa della pipeline di compressione
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registro del motore e motori integrati
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Motori personalizzati, pacchetti linguistici, pipeline impilate
- Fonte: `open-sse/services/compression/engines/rtk/` (moduli motore più `filters/`)
