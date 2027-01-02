# 🗜️ Prompt Compression Guide — OmniRoute (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Il risparmio dipende dal motore e dai contenuti idonei in ciascuna richiesta. Vedi la [panoramica sulla compressione README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Abilita e verifica la compressione

1. Aprire** Dashboard → Contesto → Impostazioni** . La compressione è immediata e il motore spegne la nave. Attiva la compressione rapida, quindi seleziona i motori desiderati. Ad esempio, seleziona** Output dello strumento di risposta** for supported tool results on the Responses API, or**RTK** per uscite di comando rumorose.
2. Controllo** Conduttura efficace** per ciò che utilizzerà una richiesta ordinaria. Per impostazione predefinita, le richieste ordinarie utilizzano il piano sicuro finché l'operatore non lo accetta. Attiva** Consenti la compressione con perdita senza un'intestazione client** quando si desidera che i passaggi con perdita configurati vengano eseguiti senza modificare ogni client. Puoi impostare questo criterio prima di attivare la compressione. Quando sono consentiti passaggi con perdita, Lite può troncare i risultati precedenti dello strumento a 2.000 caratteri per impostazione predefinita. Per disabilitare il troncamento di Lite, apri la pagina Lite e disattiva** Tronca in modo proattivo i risultati lunghi degli strumenti** .
3. Invia una richiesta con contenuto adatto e controlla** Cruscotto → Analytics → Compressione** . Un breve messaggio o il risultato di uno strumento protetto dal motore potrebbero non salvare nulla anche quando il motore è in funzione.** Conduttura efficace** ti dice quali motori sono selezionati; Analytics ti dice cosa hanno salvato. Per una richiesta HTTP, l'intestazione della risposta `X-OmniRoute-Compression`, quando presente, identifica la modalità e la fonte selezionate.

**Aggiornamento dalla 3.8.56:** Tale versione richiede [l'override del client](#per-request-override) per i passaggi con perdita anche quando gli interruttori sono attivi. Nella 3.8.57 l'attivazione del dashboard è disattivata per impostazione predefinita, quindi le installazioni esistenti con motori di compressione e con perdite già selezionati continuano a utilizzare il piano sicuro per le richieste ordinarie dopo l'aggiornamento finché un operatore non si attiva** Consenti la compressione con perdita senza un'intestazione client** SU. I siti che lasciano la compressione disattivata non vengono interessati.

## Panoramica

OmniRoute applica la pipeline di compressione del prompt selezionata** Prima** invio di richieste a monte.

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

## Modalità di compressione

### Spento

Nessuna compressione applicata. Tutti i messaggi passano invariati.

### Modalità Lite (~ del 15%, < di 1 ms)

Lite esegue la pulizia della formattazione e può troncare i risultati precedenti dello strumento quando `compressToolResults` è abilitato. Il piano sicuro esegue Lite con `compressToolResults: false` e preserva alla lettera l'output unico dello strumento.

| Tecnica                  | Descrizione                                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Unisci righe vuote consecutive e spazi finali                                                                    |
| `dedupSystemPrompt`      | Rimuovi i messaggi di sistema duplicati                                                                          |
| `compressToolResults`    | Tronca i risultati precedenti dello strumento al limite Lite quando sono consentiti passaggi con perdita di dati |
| `removeRedundantContent` | Elimina le istruzioni ripetute                                                                                   |
| `replaceImageUrls`       | Accorciare i dati immagine base64 URIs                                                                           |

**Ideale per:** Utilizzo sempre attivo, flussi di lavoro critici per la sicurezza.

### Modalità standard (~ risparmio del 30%)

Ispirato da [Caveman](https://github.com/JuliusBrussee/caveman) — rimuove le parole di riempimento e le frasi verbose preservando il significato:

- Rimuove le parole di riempimento ("per favore", "sostanzialmente", "effettivamente")
- Condensa frasi verbose ("per" → "a", "come risultato di" → "perché")
- Strisce inquadrature educate ("Mi chiedevo se potessi...", "Sarebbe possibile...")
- Mantiene le parole di dubbio ("probabilmente", "lo penso"), perché tagliandole si afferma un'ipotesi come un dato di fatto
- 30 regole regex + ottimizzate per i prompt di codifica

**Ideale per:** Flussi di lavoro di codifica giornalieri, team attenti ai costi.

### Modalità aggressiva (~ risparmio del 50%)

Gestione intelligente della cronologia per sessioni lunghe:

- **Invecchiamento dei messaggi** — i messaggi più vecchi vengono progressivamente compressi
- **Compressione dei risultati dello strumento** — output dello strumento lungo troncato o eliso (linee first/last, filtraggio della linea di corrispondenza, compattazione della chiave JSON )
- **Protezioni di integrità strutturale** — garantisce che le coppie `tool_use` + `tool_result` rimangano coerenti
- **Consapevolezza della finestra di contesto** — rispetta i limiti dei token per modello

**Ideale per:** Sessioni di debug estese, codebase di grandi dimensioni.

### Modalità Ultra (~ del 75%)

Compressione massima per scenari critici per i token:

- **Potatura euristica** — potatura simbolica della prosa basata sul punteggio
- **Conservazione della struttura** I blocchi di codice recintati —, il codice in linea, URLs e gli identificatori sono rimossi e ricuciti parola per parola, mai potati
- **Livello SLM opzionale** — un piccolo modello locale può affinare la prugna quando configurato
- Indipendente dalla modalità Aggressiva: non esegue l'invecchiamento dei messaggi, la compressione dei risultati dello strumento o il riepilogo di fallback (solo un errore del livello SLM può instradare un passaggio di fallback attraverso aggressivo)

**Ideale per:** Quando raggiungi ripetutamente i limiti del contesto.

### Modalità RTK (intervallo a monte del 60-90%)

La modalità RTK è ottimizzata per gli output dettagliati dello strumento che appaiono nelle sessioni dell'agente di codifica:

- Rileva classi command/output come `git status`, `git diff`, `git log`, test runner, TypeScript/Vite/Webpack build, ESLint/Biome/Prettier, npm audit/installs, Docker logs, output infra e output generico della shell
- Applica i pacchetti di filtri JSON da `open-sse/services/compression/engines/rtk/filters/`
- Importa i filtri RTK TOML schema v1 dal progetto o da file `filters.toml` globali, con convalida del test in linea e trust-gating per i file di progetto
- Vengono forniti 56 filtri integrati con campioni di verifica in linea
- Rimuove sequenze di controllo ANSI, barre di avanzamento, righe ripetute e rumore non utilizzabile
- Conserva guasti, errori, avvisi, file modificati, riepiloghi e la coda di output lunghi
- Supporta filtri di progetto con controllo attendibile, filtri globali e ripristino facoltativo di output raw oscurati

**Ideale per:** Sessioni dell'agente con trascrizioni di shell, build, test, git, grep e file di output.

### Modalità in pila (intervallo idoneo 78-95%)

La modalità in pila esegue più motori in ordine. L'integrato** Risparmio standard** il profilo inizia con `session-dedup → lite`. Uno stack di esempio per l'output di strumenti rumorosi e la prosa dettagliata è:

```txt
RTK -> Caveman
```

Questo ordine mantiene innanzitutto compatto l'output terminal/tool, quindi applica la condensazione semantica di Caveman al rimanente prompt in linguaggio naturale. Le pipeline in pila possono essere configurate globalmente o tramite combo di compressione assegnate alle combo di routing.

**Ideale per:** Contesto misto con registri di strumenti di grandi dimensioni più istruzioni umane o riepiloghi dell'assistente.

---

## Matematica del risparmio a monte

OmniRoute documenta i risparmi di compressione da due fonti: benchmark del progetto upstream e composizione del motore stesso di OmniRoute.

| Fonte       | Numero README a monte utilizzato qui                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Cavernicolo | `~75%` meno token di output, risparmio medio di output del benchmark `65%`, intervallo `22-87%` e strumento di compressione di input `~46%` |
| RTK         | `60-90%` risparmio sull'output dei comandi; token `~118,000 -> ~23,900` della sessione di esempio o `79.7%` salvati (`~80%`)                |

Per i payload tool/context sovrapposti, l'esempio RTK e Caveman impila i motori:

```txt
RTK -> Caveman
```

I risparmi combinati sono moltiplicativi, non additivi:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Quel numero `78-95%` si applica quando sia RTK che Caveman possono ridurre lo stesso carico utile input/context. La modalità di output della risposta di Caveman è separata: quando abilitata, utilizza i risparmi di output di Caveman (media `65%`, titolo `~75%`, intervallo `22-87%` ). Il risparmio totale sulla fatturazione dipende dal tuo mix prompt/output.

### Cosa significa effettivamente "idoneo".

L'intervallo del titolo del 15-95% è reale, ma si applica solo a** ridondante o prolisso** contenuto — righe di errore ripetute, un registro di compilazione che invia spam con lo stesso avviso, un dump `grep` /file-read sovradimensionato. Lo fa** non** significa che ogni richiesta fa risparmiare così tanto.

Verificato empiricamente (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): un `stacked` (RTK + Caveman) eseguito contro un blocco `tool_result` di forma antropica contenente 300 righe di errore identiche prodotte** Risparmio di token del 95,93% / risparmio di personaggi del 96,26%.** — esattamente nell'intervallo pubblicizzato. Ma la stessa pipeline eseguita rispetto all'output normale e non ridondante dello strumento (un elenco di corrispondenze `grep` pulito, una breve lettura di file, testo conversazionale ordinario) produce correttamente** risparmio prossimo allo zero** , perché non c'è nulla di ripetitivo da rimuovere e `validateCompression()` (`validation.ts`) si rifiuta di inviare una riscrittura che eliminerebbe o altererebbe blocchi di codice, URLs, intestazioni, versioni o identificatori costanti ALL-CAPS.

Questo è un comportamento sicuro, previsto, non un bug: una sessione di codifica che per lo più reads/greps file puliti vedrà un modesto risparmio totale anche con la compressione completamente abilitata, mentre una sessione che colpisce un loop non riuscito o un linter loquace vedrà l'intero intervallo del 78-95% su quel traffico. Non utilizzare la bassa percentuale di risparmio aggregato di una singola sessione poiché la compressione delle prove è configurata in modo errato. — controlla prima se l'output dello strumento sottostante era effettivamente ridondante.

---

## Visualizzazione del risparmio di token

```
Senza compressione: 47K token inviati all'LLM
Con Lite:           40K token inviati          (15% risparmiato — sicuro, sempre attivo)
Con Standard:       33K token inviati          (30% risparmiato — regole caveman-speak)
Con Aggressive:     24K token inviati          (50% risparmiato — obsolescenza + riepilogo)
Con Ultra:          12K token inviati          (75% risparmiato — eliminazione euristica)
Con RTK:            19K-5K token inviati       (60-90% risparmiato sull'output di comandi/strumenti)
Con Stacked:        10K-2.5K token inviati     (intervallo idoneo RTK+Caveman del 78-95%)
```

---

## Configurazione

### Pannello di controllo

Aprire** Contesto** nel cruscotto:

- **Cavernicolo** Selezione della modalità —, pacchetti lingua, anteprima e impostazioni predefinite globali
- **RTK** Anteprima del filtro dei comandi —, impostazioni di sicurezza RTK e catalogo dei filtri
- **Combo di compressione** — pipeline del motore denominate assegnate alle combinazioni di routing
- **Impostazioni** interruttore principale —, selezione del motore, attivazione della compressione con perdita e soglia di attivazione automatica

### Override per combo

In** Dashboard → Contesto → Combo di compressione** , assegna una combo di compressione a una combo di routing:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Ciò ti consente di utilizzare la compressione in pila sui fornitori free/coding mantenendo la modalità Lite sugli abbonamenti a pagamento.

Questa assegnazione "Per-Combo Override" è un controllo diverso da** modalità di compressione combo di routing** override (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — lo schema del campo accetta anche `rtk`, `stacked` e `omniglyph`) — that override non seleziona una pipeline di compressione-combo denominata; imposta semplicemente il campo `compressionMode` consultato da `resolveCompressionPlan`. Può essere impostato sulla scheda combinata (`Dashboard → Combos`) o, a partire da #6760, per combo di routing nell'elenco "Assegna al routing" su `Dashboard → Context & Cache → Compression Combos`, proprio accanto alla casella di controllo di assegnazione della pipeline documentata sopra. Entrambe le superfici persistono attraverso lo stesso punto finale `PUT /api/combos/{id}`.

### Override per richiesta

Ometti `x-omniroute-compression` per utilizzare il piano configurato, saltando i passaggi con perdita a meno che l'operatore non abbia acconsentito. Invia l'intestazione per sovrascrivere il piano per una richiesta HTTP o sull'handshake WebSocket delle risposte Codex per impostare l'override per ogni turno su quella connessione. Gli interruttori globali e per tasto sono ancora validi; un'intestazione non può riattivare la compressione. Una chiave con un elenco di motori esplicito limita i motori che la richiesta può utilizzare.

| Valore        | Effetto                                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `off`         | Nessuna compressione per questa richiesta.                                                                             |
| `default`     | Il profilo Default derivato dal pannello (ignora il profilo attivo). I motori con perdite vengono lasciati spenti.     |
| `safe`        | Utilizza il piano configurato rimuovendo i passaggi con perdita di dati.                                               |
| `allow-lossy` | Conserva il piano dell'operatore di questa richiesta, inclusi riepiloghi, filtri di pertinenza e riscritture di stile. |
| `engine:<id>` | Un singolo motore quando abilitato, ad esempio `engine:rtk`. Questa è l'attivazione per richiesta per quel motore.     |
| `<combo>`     | Una combinazione denominata, abbinata prima al nome (senza distinzione tra maiuscole e minuscole), quindi all'ID.      |

Ad esempio, `x-omniroute-compression: engine:codex-responses` seleziona abilitato** Output dello strumento di risposta** motore. `x-omniroute-compression: allow-lossy` mantiene il piano configurato. I nomi di modalità bare come `standard` non sono selettori a meno che un profilo di compressione salvato non abbia quel nome. I valori non riconosciuti vengono ignorati, quindi la richiesta segue la policy configurata.

Quando un valore predefinito con perdita, un trigger automatico o un override del routing viene declassato, OmniRoute mantiene in ordine i passaggi senza perdita riconosciuti dalla pipeline in pila configurata. Ritorna a `session-dedup → lite` solo quando non sopravvive alcun passaggio senza perdite configurato.

Il pannello Impostazioni** Conduttura efficace** l'anteprima mostra il piano per le richieste ordinarie e, se configurato, un piano separato per le richieste che soddisfano la soglia di attivazione automatica.

Il piano applicato viene ripreso nell'intestazione della risposta `X-OmniRoute-Compression: <mode>; source=<source>`, dove `<source>` è uno tra `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` o `off`.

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

## Cosa viene protetto

Il motore di compressione **preserva sempre:**

- ✅ Blocchi di codice (delimitati e inline)
- ✅ URL e percorsi dei file
- ✅ Strutture JSON e dati strutturati
- ✅ Identificatori e token tecnici protetti
- ✅ Espressioni matematiche
- ✅ Definizioni di chiamate a strumenti/funzioni
- ✅ Prompt di sistema (in modalità lite)

Il recupero dell'output grezzo di RTK oscura le comuni chiavi API, i bearer token, i token Slack, le chiavi di accesso AWS,
le password, i token e i segreti prima che qualsiasi elemento venga salvato.

---

## Statistiche di compressione

Ogni richiesta compressa include statistiche nei log del server:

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

## Roadmap delle fasi

| Fase    | Modalità                                                                                                                                                                | Stato         |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Fase 1  | Off, Lite                                                                                                                                                               | ✅ Rilasciata |
| Fase 2  | Standard, Aggressive, Ultra                                                                                                                                             | ✅ Rilasciata |
| Fase 3  | RTK, Stacked, Combinazioni di compressione                                                                                                                              | ✅ Rilasciata |
| Fase 4  | Stili di output, Ultra di livello SLM, infrastruttura di valutazione                                                                                                    | ✅ Rilasciata |
| Fase 4C | Budget di contesto adattivo ("manopola") — motore di calcolo + API (`contextBudget` su `PUT /api/settings/compression`) + controlli di modalità/criteri nella dashboard | ✅ Rilasciata |

---

## Ringraziamenti

Le regole di compressione della modalità Standard si ispirano a **[Caveman](https://github.com/JuliusBrussee/caveman)** di **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ oltre 51.000) — il progetto virale "perché usare molti token quando pochi token bastano". Caveman dichiara `~75%` di token di output in meno, un risparmio medio sui token di output nei benchmark del `65%`, un intervallo di risparmio sull'output del `22-87%` e uno strumento di compressione dell'input del `~46%`.

La modalità RTK si ispira a **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** di **[RTK AI](https://github.com/rtk-ai)** — il progetto ad alte prestazioni per la compressione dell'output dei comandi destinato al filtraggio dell'output di terminale, compilazione, test, git e strumenti. RTK dichiara risparmi del `60-90%`, con una sessione di esempio nel relativo README che mostra un risparmio del `~80%`.

---

## Sistemi di compressione avanzati

Oltre alle 7 modalità descritte sopra (la sorgente accetta anche le modalità `codex-responses` e `omniglyph`, che questa guida non tratta), le sezioni seguenti coprono le funzionalità che funzionano all'interno o insieme a tali modalità: Compressione dei risultati dello strumento e Invecchiamento progressivo sono i passaggi 1 e 2 del motore aggressivo (modalità aggressiva e un passaggio `aggressive` di una pipeline in pila), Stacked Pipeline è il modo in cui viene eseguita la modalità in pila, Cache-Aware Compression esegue il downgrade `aggressive` e `ultra` a `standard` per i provider di memorizzazione nella cache mentre la compressione è attiva e la modalità di output Caveman e gli stili di output sono istruzioni di prompt del sistema attivabili, disattivate per impostazione predefinita, che modellano l'output del modello invece di comprimere la richiesta.

### Compressione con riconoscimento della cache

Alcuni provider (come Anthropic con memorizzazione nella cache immediata) supportano** memorizzazione nella cache tempestiva** , che consente loro di memorizzare nella cache parti del prompt per ridurre costi e latenza. Quando la memorizzazione nella cache è abilitata, la compressione aggressiva può effettivamente** male** prestazioni perché modifica i token memorizzati nella cache, invalidando la cache.

Il modulo `cachingAware.ts` risolve questo problema** rilevamento del contesto di memorizzazione nella cache** E** aggiustare la strategia di compressione** di conseguenza.

#### Come funziona

1. **Rileva il contesto della memorizzazione nella cache** — Esegue la scansione del corpo della richiesta per i marcatori `cache_control`
2. **Identificare i provider di memorizzazione nella cache** — Controlla se il provider di destinazione supporta la memorizzazione nella cache
3. **Adattare la strategia** — Downgrade `aggressive`/`ultra` a `standard` per i provider di caching
4. **Salta il prompt del sistema** — I prompt di sistema vengono solitamente memorizzati nella cache, quindi non comprimerli

L'assistente della strategia restituisce anche un flag `deterministicOnly`, ma il costruttore del piano consuma solo la strategia — oggi niente a valle legge il flag.

#### Esempio di codice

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

#### Quando usarlo

La compressione in grado di riconoscere la cache è** sempre acceso** — nessuna configurazione necessaria. Si attiva ogni volta che la compressione è attiva e il provider di destinazione supporta la memorizzazione nella cache dei prompt (Anthropic, OpenAI, ecc.); non sono richiesti marcatori `cache_control` espliciti — un provider di memorizzazione nella cache da solo attiva il downgrade e i marcatori da soli non lo fanno mai (il rilevamento dei marcatori alimenta la telemetria della cache, non la decisione sulla strategia).

OpenRouter conta come provider di caching solo per i modelli `anthropic/*` : le richieste mantengono i breakpoint `cache_control` inviati dal client (4 al massimo) e la guardia protegge il prefisso, mentre ogni altra famiglia OpenRouter (`openai/`, `google/`, `qwen/`, ...) rimane spogliata e incustodita.

#### Stabilità del prefisso (punti di interruzione mobili)

Un provider abbina un prefisso memorizzato nella cache in base al contenuto, non in base a dove si trova il punto di interruzione — ma il punto di interruzione decide quale prefisso viene memorizzato nella cache** affatto** . Quando un client sposta il suo punto di interruzione ad ogni turno (Claude Code contrassegna il penultimo messaggio), una trasformazione che si comporta diversamente su un blocco contrassegnato produce un corpo i cui primi messaggi cambiano man mano che il marcatore avanza. Il fornitore quindi corrisponde solo fino all'ultimo punto di interruzione che corrisponde ancora — di solito il sistema richiede — e rifattura tutto dopo.

La compressione quindi deve rimanere a** pura funzione del contenuto** : `cache_control` sono metadati che vengono trasportati intatti, mai un motivo per saltare un blocco. Questa regola vincola i motori per messaggio; `session-dedup` (contenuto già inviato in questa sessione), `read-lifecycle` (solo dopo che un successivo read/write tocca lo stesso percorso) e l'invecchiamento progressivo (distanza di svolta) non sono funzioni del solo messaggio, motivo per cui questi ID sono al di fuori della whitelist dei memo deterministici (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` comprime uno `tool_result` contrassegnato esattamente come uno non contrassegnato per questo motivo (regressione: `tests/unit/compression/rtk-cache-control-preserve.test.ts`) e la zona live (`liveZone.ts`) applica la stessa regola di un livello superiore riutilizzando un prefisso congelato, stabile ai byte e sovrapponendo solo i marcatori della richiesta corrente.

### Invecchiamento progressivo

Le conversazioni lunghe accumulano molti turni di messaggi, ma i turni più vecchi diventano meno rilevanti. Il modulo `progressiveAging.ts`** degrada i messaggi in base alla distanza di svolta** (distanza misurata dalla fine della conversazione). Con le impostazioni predefinite fornite (`verbatim: 2, light: 2, moderate: 3`):

- **Ultimi 2 giri (distanza ≤ 2)** : Mantenuto alla lettera
- **Distanza 3** : Compressione cavernicola (rimozione del riempitivo)
- **Distanza 4 +** : Riepilogo dei messaggi dell'assistente; messaggi utente ridotti alla prima riga, con un limite di 120 caratteri; altri ruoli intatti. I messaggi di sistema, i messaggi già obsoleti e l'ultimo messaggio dell'utente vengono sempre mantenuti alla lettera, indipendentemente dalla distanza. Nulla viene eliminato completamente e la banda `light` non è raggiungibile con le impostazioni predefinite fornite (`light` equals `verbatim`).

#### Esempio di codice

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

#### Quando usarlo

L'invecchiamento progressivo lo è** sempre acceso** per la modalità `aggressive` — è il passaggio 2 di `compressAggressive()`. La modalità Ultra non la esegue. È particolarmente efficace per:

- Sessioni di codifica di lunga durata
- Conversazioni di più giorni
- Flussi di lavoro agenti con molte chiamate di strumenti

### Modalità di uscita cavernicolo

Aggiunta la modalità di output Caveman** istruzioni tempestive del sistema** che chiedono al modello stesso un output conciso — il livello `lite` richiede risposte concise che mantengano frasi complete, `full` gli chiede di "rispondere conciso come un uomo delle caverne intelligente" e `ultra` richiede un output telegrafico; le istruzioni chiedono solo, non possono garantirlo. Le richieste le ricevono tramite `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` risolve prima la selezione con lo shim di retrocompatibilità (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), che, mentre `outputStyles` è vuoto, mappa uno `cavemanOutputMode` abilitato allo stile di output `terse-prose` su `cavemanOutputMode.intensity` (vedere Retrocompat di seguito); una selezione `outputStyles` non vuota viene utilizzata così com'è, e `cavemanOutputMode.enabled` e `intensity` non hanno alcun effetto, mentre la sua attivazione/disattivazione `autoClarity` è ancora valida. `outputMode.ts` contiene i testi delle istruzioni (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), il bypass del contenuto e l'helper di posizionamento utilizzato dall'iniezione; il proprio iniettore `applyCavemanOutputMode()` non ha alcun chiamante di produzione.

#### Come funziona

Questa modalità non comprime l'input. Aggiunge un blocco di istruzioni al prompt del sistema (vedere Come funziona l'iniezione di seguito) e qualsiasi modalità di compressione dell'input selezionata per la richiesta viene comunque eseguita successivamente, sul corpo che ora trasporta il blocco. Prima della clausola sui confini condivisi con cui termina ogni livello, il livello inglese `full` recita:

> "Rispondi in modo conciso come un uomo delle caverne intelligente. Elimina articoli (a/an/the), riempitivi (just/really/basically/actually/simply), convenevoli, coperture. Frammenti OK. Sinonimi brevi (grande non esteso, correggi non implementa). Mantieni tutta la sostanza tecnica, il codice, gli errori, URLs, gli identificatori esatti."

Funziona particolarmente bene per:

- Generazione del codice (output più conciso = meno token)
- Domande e risposte rapide (non sono necessarie spiegazioni elaborate)
- Elaborazione batch (massimizzare la produttività)

#### Quando usarlo

La modalità di output Caveman è** opt-in** . Con la compressione attivata (`enabled: true`, l'interruttore principale nella pagina Impostazioni di compressione), attivala con `cavemanOutputMode.enabled`; `intensity` seleziona `lite`, `full` o `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Una combinazione di compressione** Modalità di uscita** toggle (`outputMode`, level in `outputModeIntensity`) imposta lo stesso interruttore per le richieste a cui si applica la combinazione e lo strumento `omniroute_set_compression_engine` MCP lo scrive tramite il suo argomento booleano `outputMode`. Una selezione `outputStyles` non vuota ha la precedenza su questo interruttore. Nella dashboard, abilitando il** Prosa concisa** lo stile di output inserisce lo stesso blocco (vedi Stili di output di seguito).

### Stili di output (catalogo)

La modalità di output Caveman sopra è la** percorso legacy a stile singolo** . La Fase 4 lo ha generalizzato in un catalogo di stili di output componibili: `OUTPUT_STYLE_CATALOG` in `open-sse/services/compression/outputStyles/catalog.ts`. Ogni stile è un'istruzione di sistema che richiede al modello stesso un output più economico; gli stili possono essere abilitati insieme e vengono inseriti nell'ordine del catalogo.

| Stile                                       | `id`            | Cosa fa                                                                                                                                                                                                                                                                                     | Linguaggi di istruzione                       |
| ------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Prosa concisa                               | `terse-prose`   | Lascia cadere filler/articles/hedging; mantenere esatta la sostanza tecnica. Stesso testo della modalità di output legacy Caveman (riferito, non riscritto).                                                                                                                                | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Meno codice                                 | `less-code`     | YAGNI ladder: il minimo cambiamento lavorativo, nessuna astrazioni non richieste.                                                                                                                                                                                                           | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Coda di cavallo (sviluppatore senior pigro) | `ponytail`      | "Il codice migliore è il codice mai scritto": riutilizzo della riscrittura >, causa principale del sintomo >, differenza di funzionamento più breve.                                                                                                                                        | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Ho ADHD (prima l'azione)                    | `i-have-adhd`   | Prima l'azione (command/path/snippet prima della prosa), passi delimitati e numerati, ONE passo successivo concreto, no preamble/recap/closers. Adattato da [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                                              | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Filtro UI antisdrucciolo                    | `antislop-ui`   | Ogni tecnica visiva deve superare un test di finalità (gerarchia, identità, leggibilità); nessuna gradients/glass/glow predefinita, tavolozza limitata, nessun layout di modello. Entrambi gli stili antislop aggiungono un limite senza controlli morti/nessuna rivendicazione fabbricata. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Copia antislop e filtro umano               | `antislop-copy` | Testo specifico (nessun trattino, CTAs generico, parole d'ordine, chiusure di chatbot, fatti inventati) più regole relative alle persone: contrasto WCAG AA, focus visibile, portata della tastiera, stati empty/loading/error, riflusso mobile.                                            | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| CJK conciso (文言)                          | `terse-cjk`     | risposta `full`/`ultra` in cinese classico (文言); `lite` chiede solo risposte brevi senza parole funzionali, convenevoli o abbellimenti.                                                                                                                                                   | zh (dipendente dalla locale, vedi sotto)      |

Ogni stile fornisce tre livelli di intensità — `lite`, `full`, `ultra` — e ogni livello termina con la clausola dei confini condivisi (`SHARED_BOUNDARIES` in `outputMode.ts`), che mantiene esatti i blocchi di codice, i percorsi dei file, i comandi, gli errori e URLs. I testi di livello `terse-prose` e `terse-cjk` aggiungono identificatori a tale elenco.

`terse-cjk` è vincolato alle impostazioni locali di `zh` in due punti. La pagina Impostazioni di compressione elenca la sua riga solo quando la lingua UI del dashboard è cinese (`zh-CN` o `zh-TW`) e `applyOutputStyles()` la inserisce solo quando la lingua risolta della richiesta (vedi Selezione della lingua di seguito) è `zh`. Nascondere la riga non cancella una selezione `terse-cjk` salvata: le impostazioni API accettano qualsiasi ID di stile e il salvataggio di altri stili sulla pagina lo mantiene. Al momento della richiesta, il controllo della lingua `applyOutputStyles()` è l'unica porta locale.

#### Come funziona l'iniezione

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) risolve la selezione rispetto al catalogo (gli ID sconosciuti e gli stili non corrispondenti alle impostazioni locali vengono eliminati, non viene mai generato un errore; una selezione che non si risolve in nessuno stile lascia il corpo invariato, saltato come `no_styles`), concatena le istruzioni selezionate nell'ordine del catalogo, aggiunge la clausola dei limiti** una volta** (più la clausola di sicurezza, `SAFETY_BOUNDARIES` o la sua traduzione, quando è selezionato `less-code` o `ponytail` ) e avvia il blocco con un singolo indicatore di idempotenza (`[OmniRoute Output Styles]`), quindi riapplicare è una no-op. Quando la lingua risolta (vedere Selezione della lingua di seguito) ha una traduzione, viene inserita l'istruzione localizzata al posto dell'inglese.

Il controllo di idempotenza viene eseguito prima del bypass del contenuto. Se il marcatore `[OmniRoute Output Styles]` appare già nel campo `system` di livello superiore, in un messaggio di sistema con contenuto di tipo stringa o nel campo Risposte `instructions` per il formato di richiesta corrispondente, il corpo viene lasciato invariato come `already_applied`. IL** Bypass automatico della chiarezza** toggle (`cavemanOutputMode.autoClarity`, attivo per impostazione predefinita) controlla il testo dell'utente umano per parole chiave di sicurezza, azione irreversibile, chiarimento o sensibili all'ordine. Salta le risposte dell'assistente, l'output dello strumento e i segmenti `<system-reminder>` sfruttati all'interno del testo dell'utente. Il testo del promemoria originale raggiunge ancora il modello. Per impostazione predefinita, ad ogni turno decide l'ultimo testo umano. Con `cavemanOutputMode.cacheStableDecision` attivo (disattivato per impostazione predefinita; impostalo tramite `PUT /api/settings/compression`), una richiesta la cui destinazione supporta la memorizzazione nella cache dei prompt o che trasporta un indicatore di cache consente al primo prompt umano di impostare la scelta per la conversazione. I successivi messaggi di testo mantengono lo stesso prefisso di sistema e i limiti di sicurezza esistenti dello stile. La disattivazione della chiarezza automatica salta il controllo delle parole chiave. Le richieste che trasportano supporti saltano ancora l'iniezione di stile per preservare la messa a terra multimodale.

Quando la tangenziale consente il passaggio dei messaggi, `placeSystemInstruction()` utilizza la prima posizione corrispondente:

1. Un messaggio di sistema iniziale con contenuto di stringa: il blocco viene aggiunto dopo il testo.
2. Il campo `system` di livello superiore: il blocco viene aggiunto dopo il testo di una stringa o aggiunto come nuovo blocco di testo a un array di blocchi di contenuto.
3. Il primo messaggio di sistema successivo con contenuto di tipo stringa: il blocco viene aggiunto dopo il testo.
4. Una richiesta Claude Messages memorizzabile nella cache senza un prompt di sistema, con `cacheStableDecision` abilitato: il nuovo campo `system` di primo livello mantiene il blocco nel prefisso.
5. Una richiesta di completamento chat memorizzabile nella cache senza un prompt di sistema, con `cacheStableDecision` abilitato: un messaggio di sistema iniziale mantiene il blocco nella stessa posizione.
6. Altrimenti aggiungi un messaggio di sistema finale. La traduzione Claude lo gestisce in base alla politica di svolta del sistema del percorso.

Per il corpo di una risposta, Auto-Clarity controlla la stringa `input` oppure l'utente umano trasforma un array `input`. Il blocco viene aggiunto alla stringa `instructions` o diventa `instructions` se il corpo porta `input` e non ha una stringa `instructions`. Un corpo senza un campo stringa `instructions` né una stringa o un array `input` viene lasciato invariato e ignorato come `no_messages`.

#### Come abilitare

Nel cruscotto:** Contesto di compressione → Impostazioni di compressione** (`/dashboard/context/settings`), sezione Stili di output: una riga per stile con un interruttore on/off e un selettore di livello. Gli stili vengono inseriti mentre la compressione stessa è attiva (l'interruttore principale della pagina, `enabled`). IL** Bypass automatico della chiarezza** l'interruttore è su** Cavernicolo** pagina (`/dashboard/context/caveman`), nella sua** Modalità di uscita** carta. A livello di programmazione, la configurazione di compressione mantiene la selezione come:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Retrocompatibilità: mentre `outputStyles` è vuoto, l'impostazione `cavemanOutputMode.enabled` legacy viene mappata a `terse-prose` in `cavemanOutputMode.intensity`. Il blocco inizia quindi con il marcatore `[OmniRoute Output Styles]`, dove l'iniettore `applyCavemanOutputMode()` legacy ha scritto `[OmniRoute Caveman Output Mode]`. Sotto il marcatore, il testo corrisponde all'inserimento legacy in en, pt-BR, es, de, fr, it, ru, id e vi; in ja e zh porta uno spazio in più prima della clausola dei confini. `terse-prose` si traduce in pt-BR, es, de, fr, it, ru, zh, ja, id e vi, quindi una richiesta la cui lingua risolta è `hu` ottiene il testo inglese laddove l'iniettore legacy utilizzava quello ungherese.

Selezione della lingua in stile output (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): con `languageConfig.enabled` attivato, `autoDetect` campiona il testo dell'utente umano da `messages` o Responses `input` ed esegue il rilevatore di lingua del motore Caveman (`detectCompressionLanguage()`). Legge l'ultimo prompt utente contenente testo o il primo su una richiesta memorizzabile nella cache quando `cavemanOutputMode.cacheStableDecision` è attivo. Il rilevatore restituisce `zh` per testo con caratteri Han e senza kana; altrimenti restituisce quello tra `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` e `id` ha il maggior numero di corrispondenze di suggerimenti e `en` quando nessuno corrisponde al testo — che non può classificare diventa inglese, mai `defaultLanguage` e `vi` non viene mai rilevato sebbene gli stili spediscano testo `vi`. Quando la richiesta non contiene testo utente umano o con `autoDetect` disattivato, si applica `defaultLanguage`, quindi l'inglese. Con `languageConfig.enabled` disattivato, la lingua è l'inglese — a meno che alla richiesta non si applichi una combo di compressione (una combo assegnata alla combo di routing della richiesta o la combo di compressione predefinita chatCore ricorre per la pipeline in pila integrata): l'applicazione di una combo attiva `languageConfig.enabled` per quella richiesta e imposta `defaultLanguage` dai pacchetti di lingua della combo (il valore salvato se è uno dei pacchetti della combo, altrimenti il primo pacchetto della combo, che per impostazione predefinita è `en`), mentre il valore salvato `autoDetect` (attivato per impostazione predefinita) è ancora applicabile. Il motore di input di Caveman sceglie il linguaggio del pacchetto di regole in modo diverso — per parte di testo e, con il rilevamento automatico disattivato, viene bloccato su `enabledPacks`.

La matrice del linguaggio di stile × è fissata da `tests/unit/compression/output-styles-i18n-matrix.test.ts`: ogni stile di catalogo necessita di una voce nello `BASELINE_LANGUAGES` del test; uno stile che non è locale deve fornire una traduzione pt-BR (lo `terse-cjk` locale è esente da questa regola) a meno che non sia elencato in `KNOWN_ENGLISH_ONLY`, che può contenere solo stili senza alcuna traduzione — uno stile elencato che ha qualche traduzione non supera il test; e uno stile fallisce il test quando perde una lingua elencata nella sua voce `BASELINE_LANGUAGES`. Per aggiungere uno stile, vedere [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Compressione dei risultati dello strumento

`compressToolResult()` in `open-sse/services/compression/toolResultCompressor.ts` comprime il testo dei risultati dello strumento con** 5 strategie** . Li prova in questo ordine e la prima strategia abilitata il cui controllo corrisponde al contenuto decide il risultato:

1. **`fileContent`** : contenuto di 3 o più righe in cui almeno una riga, ignorando il rientro iniziale, inizia con `import`, `export`, `function`, `class`, `const`, `let`, `var` o `return` (la parola chiave più uno spazio), oppure con `if`, `for` o `while` seguita da `(` o uno spazio seguito da `(`, mantiene le prime 20 e le ultime 5 righe, con la parte centrale elisa segnato.
2. **`grepSearch`** : il contenuto con almeno una riga nella forma `<path>:<digits>:`, dove il testo prima dei primi due punti non ha spazi bianchi, mantiene solo quelle righe, al massimo 30, seguite dal conteggio di eventuali ulteriori corrispondenze e dall'elenco dei file corrispondenti; ogni altra riga viene eliminata. Una di queste righe è sufficiente per attivare la strategia, quindi conta anche una riga di registro che inizia con un timestamp come `12:30:45`.
3. **`shellOutput`** : l'output che contiene una sequenza ANSI CSI (`ESC[` quindi cifre o punto e virgola quindi una lettera, come nei codici colore) o uno `$` seguito da spazi bianchi in qualsiasi punto del testo perde quelle sequenze (altri escape, come `ESC[?25l` o una sequenza di titoli di finestra OSC, vengono mantenuti) e mantiene le sue ultime 50 righe, con le righe ripetute consecutive compresse. Poiché questo controllo viene eseguito prima `json` e `errorMessage`, JSON o l'output di errore che contiene tale `$` non li raggiunge mai mentre `shellOutput` è attivo.
4. **`json`** : un payload JSON di oltre 2.000 caratteri che inizia con `{` o `[` (dopo spazi bianchi opzionali) e viene analizzato: un array di più di 7 elementi mantiene i suoi primi 5 e gli ultimi 2 elementi e il relativo conteggio totale, e un oggetto mantiene le sue prime 20 chiavi, con ogni oggetto nidificato o valore di array sostituito da un segnaposto `{…N keys}` (per un array, N è la sua lunghezza) e un indicatore `_remaining_<N>_keys` che conta le chiavi rilasciate oltre le prime 20. I valori scalari vengono copiati interi, quindi un oggetto di 20 chiavi o meno senza valori annidati viene solo rientrato — uno minimizzato ottiene caratteri e rimane invariato.
5. **`errorMessage`** : output che contiene, ovunque e in qualsiasi lettera, `error:`, `error` (la parola seguita da uno spazio, come in `no error found`), `[error]`, `exception:`, `exception` seguita da uno spazio, `[exception]` o `traceback` mantiene la sua prima riga, le successive 10 righe e le ultime 3, con un indicatore `… [N frames elided] …` al posto delle righe tra di loro. Il contrassegno appare solo quando più di 13 righe seguono la prima riga, quindi l'output di errore di 14 righe o meno non viene accorciato (a 12 o 13 righe le ultime 3 righe ripetute sono già mantenute).

Dopo che una strategia corrisponde, anche se non salva nulla, le strategie successive non vengono provate. Quando la strategia di corrispondenza non salva token stimati (lunghezza ÷ 4, arrotondata per eccesso) — ad esempio un file simile a un codice di 25 righe o meno, o un array JSON di oltre 2.000 caratteri con 7 elementi o meno — il motore aggressivo mantiene il risultato originale dello strumento: entrambi i chiamanti (`compressAggressive()` e `compressAnthropicToolResultBlock()`) mantengono l'originale quando `saved` è 0 o inferiore, mentre `compressToolResult()` stesso restituisce comunque l'output di quella strategia. Il passaggio del risultato dello strumento non è l'ultima parola: il riepilogo di fallback del motore può comunque abbreviare un messaggio `tool` o `function` più lungo di 8.192 caratteri (`maxTokensPerMessage`, 2.048, volte 4).

#### Quando usarlo

La compressione dei risultati dello strumento è il passaggio 1 del motore aggressivo (`compressAggressive()` in `open-sse/services/compression/aggressive.ts`), quindi viene eseguito in modalità Aggressive e in un passaggio `aggressive` di una pipeline in pila. Comprime i messaggi `tool` e `function` in forma OpenAI e il testo all'interno dei blocchi Anthropic `tool_result`. Ogni strategia ha il proprio interruttore sotto `aggressive.toolStrategies`, tutto attivo per impostazione predefinita. Nella dashboard, gli interruttori si trovano nella pagina Caveman** Avanzato** visualizzare mentre la compressione è attiva e la modalità predefinita è Aggressiva.

### Conduttura impilata

Viene eseguita la modalità in pila** più motori in sequenza** — di solito prima RTK (risparmio del 60-90% sull'output dello strumento), quindi Caveman sul testo rimanente (~ risparmio del 46% sull'input). Composto, questo è il** Intervallo idoneo 78-95%.** (vedere i calcoli sui risparmi upstream sopra): `1 - (1 - 0.60..0.90) × (1 - 0.46)` in media ≈ 89%.

#### Come funziona

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Quando usarlo

Utilizza la modalità in pila per:

- Flussi di lavoro ricchi di strumenti (codifica degli agenti, ricerca)
- Elaborazione batch sensibile ai costi
- Quando hai bisogno del massimo risparmio in gettoni

Le pipeline in pila vengono configurate tramite l'impostazione di compressione globale `stackedPipeline` o tramite una combinazione di compressione denominata assegnata a una combinazione di routing (vedere Override per combo sopra) — non tramite una combinazione automatica `modePack` (quel campo ripondera solo la selezione del modello di combinazione automatica e `stacked` non è un nome di pacchetto valido).

---

## Override delle combinazioni di compressione

Puoi eseguire l'override della modalità di compressione globale **per ogni combinazione** per ottimizzare il comportamento
per diversi casi d'uso:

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

Questo è utile per:

- **Combinazioni per la programmazione**: usa la modalità `aggressive` per le sessioni lunghe
- **Combinazioni per domande e risposte rapide**: usa la modalità `lite` per risposte veloci
- **Combinazioni con uso intensivo di strumenti**: usa la modalità `stacked` per il massimo risparmio
- **Combinazioni di produzione**: lascia l'override disattivato per i provider con memorizzazione nella cache — la regolazione compatibile con la cache, sempre attiva, effettua automaticamente il downgrade di `aggressive`/`ultra` a `standard`
  (non è disponibile alcuna modalità `cache-aware` selezionabile)

---

## Vedi anche

- [Configurazione dell'ambiente](../reference/ENVIRONMENT.md) — Variabili d'ambiente per la compressione
- [Guida all'architettura](../architecture/ARCHITECTURE.md) — Dettagli interni della pipeline di compressione
- [Guida utente](../guides/USER_GUIDE.md) — Primi passi con la compressione
- [Compressione RTK](./RTK_COMPRESSION.md) — Filtri RTK, modello di attendibilità, gate di verifica, recupero dell'output non elaborato
- [Motori di compressione](./COMPRESSION_ENGINES.md) — Caveman, RTK, modalità `stacked`, API, MCP, dashboard
- [Formato delle regole di compressione](./COMPRESSION_RULES_FORMAT.md) — Formato JSON dei pacchetti di regole
- [Pacchetti linguistici di compressione](./COMPRESSION_LANGUAGE_PACKS.md) — Regole Caveman specifiche per lingua
