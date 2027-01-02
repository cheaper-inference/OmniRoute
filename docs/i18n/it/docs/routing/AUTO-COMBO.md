# OmniRoute Auto-Combo Engine (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Per gli utenti** : Cerchi un avvio rapido? Consulta la [Guida per l'utente di Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md) per semplici spiegazioni ed esempi.

<!-- -->

> Catene di modelli autogestiti con punteggio adattivo + instradamento automatico a configurazione zero

## Routing automatico Zero-Config (prefisso `auto/` )

Non è richiesta la creazione di combo. Utilizza `auto` o una variante `auto/` direttamente nel tuo client.

### Esempi rapidi

| Modello ID          | Comportamento                                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | Modelli di fornitori idonei, strategia LKGP e pesi bilanciati                                                                                                                  |
| `auto/coding`       | Pesi di qualità per le attività di codifica                                                                                                                                    |
| `auto/fast`         | Favorisce una latenza inferiore e fornitori integri                                                                                                                            |
| `auto/cheap`        | Pesi di risparmio sui costi: assegna un punteggio ai modelli dell'ultimo buon fornitore conosciuto; il prezzo pesa di più, ma non è rigorosamente il primo tipo più economico  |
| `auto/subscription` | Solo quota inclusa nel piano, verificata in tempo reale; un pool vuoto restituisce HTTP 503, mai un fallback fatturato                                                         |
| `auto/thrifty`      | abbonamento → keyless → gratuito → economico → premium, un gradino alla volta; può fatturare                                                                                   |
| `auto/offline`      | Favorisce la disponibilità delle quote e la salute del fornitore (`offline-friendly` pack); le richieste — di inferenza non offline vengono comunque inviate a provider remoti |
| `auto/smart`        | Pesi di prima qualità con un tasso di esplorazione del 10%.                                                                                                                    |
| `auto/lkgp`         | LKGP esplicito, con gli stessi pesi di `auto` predefinito                                                                                                                      |
| `auto/chaos`        | Pannello parallelo con un modello per fornitore, fino a cinque per impostazione predefinita, che restituisce una risposta                                                      |

Le varianti di peso mantengono la viscosità LKGP, quindi `fast` e `cheap` esprimono preferenze piuttosto che garantire la latenza o il prezzo più bassi su ogni richiesta. All'interno dell'ultimo buon fornitore conosciuto, solo le rotte che pesano di più in termini di prezzo ottengono il punteggio dei modelli; gli altri usano il primo in piscina. `auto/chaos` effettua più chiamate upstream. `auto/thrifty` può utilizzare capacità a pagamento; il ritorno alla quota del piano dipende dalla rinnovata idoneità e dal tempo di recupero della connessione, non solo dal tempo di reimpostazione. Consulta [Routing prima dell'abbonamento](./SUBSCRIPTION_LADDER.md).

Claude Code ha il proprio ordine su `auto` semplice: Claude Sonnet riceve fino a due tentativi, il secondo su un altro account se ce n'è uno, quindi la richiesta prosegue nell'ordine consueto, iniziando con un altro provider se uno soddisfa la richiesta. Un modello Sonnet troppo piccolo per la richiesta, o non in grado di leggere le sue immagini, non va per primo. Una conversazione mantiene lo stesso modello Sonnet mentre risponde. Scegliendo un** Variante automatica predefinita** diverso da "Ultimo provider noto" (Impostazioni → Routing) lo disattiva, ma l'impostazione predefinita si applica al semplice `auto` di ogni client. Gli altri clienti e le rotte `auto/…` mantengono il loro ordine. Quando Vision Bridge sposta una richiesta di immagine in un modello di visione, questo viene comunque prima.

### Categoria × Composizione del livello (`auto/<category>:<tier>`)

I suffissi in stile OpenRouter sono separati** che tipo di percorso** (categoria) da** come ottimizzarlo** (livello), quindi puoi comporli liberamente (#4235 Fase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Categorie** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` mantengono i modelli con capacità visiva; `reasoning` mantiene i modelli reasoning/thinking. `coding` e `chat` non aggiungono un filtro di funzionalità. Le categorie non chat selezionano i pesi di qualità prima di sostituire qualsiasi livello.
- **Livelli** (scegliere i pesi del punteggio/filtro del pool): `fast` (spedizione veloce) · `cheap` (alias `floor`, risparmio di costi) · `reliable` (salute dell'interruttore, stabilità della latenza + ) · `free` / `pro` (filtrare il pool in base al livello del modello tramite `classifyTier` — livello gratuito rispetto a premium). `subscription` e `thrifty` applicano la [scala di abbonamento](./SUBSCRIPTION_LADDER.md) basata sulla connessione.

| Esempio                | Risolve a                                                                         |
| ---------------------- | --------------------------------------------------------------------------------- |
| `auto/coding:fast`     | pool idoneo, pesi a bassa latenza                                                 |
| `auto/coding:cheap`    | pool ammissibile, ponderazioni con risparmio di costi (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Solo modelli reasoning/thinking, livello premium                                  |
| `auto/vision`          | modelli con capacità visiva con pesi di prima qualità                             |
| `auto/multimodal:free` | modelli con funzionalità multimodale, solo livello gratuito                       |

Qualsiasi `auto/<category>[:<tier>]` valida si risolve su richiesta; un sottoinsieme curato è pubblicizzato in `/v1/models` e nella dashboard (`AUTO_SUFFIX_VARIANTS` in `open-sse/services/autoCombo/builtinCatalog.ts`). il filtraggio Category/tier lo è** fail-chiuso per impostazione predefinita** : se nessun modello idoneo corrisponde, il percorso viene [rifiutato con HTTP 503](#when-an-auto-route-is-refused-http-503). Il filtro è `narrowPoolByCategoryTier` in `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` ripristina il fallback category/tier legacy sul pool completo quando il filtro non corrisponde a nulla; ciò può eliminare il livello richiesto o il vincolo di capacità. I filtri della famiglia di modelli non utilizzano mai tale fallback, il routing di solo abbonamento richiede comunque la capacità verificata inclusa nel piano e un percorso chiuso da un'impostazione dell'operatore o da un'esclusione dell'account della chiave API rimane chiuso.

### Famiglie modello e livelli

`auto/<family>` conserva solo i modelli di una famiglia, di qualsiasi fornitore collegato. L'eccezione è `auto/zai`, che mantiene i modelli del provider z.ai. Le famiglie sono `MODEL_FAMILIES` in `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` e il dashboard elencano ciascuna famiglia che un account connesso può servire.

Alcune famiglie sono una linea di una famiglia più ampia:

| Famiglia più ampia | Mantiene            | Una riga di esso                                                 |
| ------------------ | ------------------- | ---------------------------------------------------------------- |
| `auto/gpt`         | ogni modello GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`      | ogni modello Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Le famiglie Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` e `auto/claude-fable`) non condividono modelli.

Una famiglia occupa gli stessi livelli di una categoria. Il percorso mantiene quindi i modelli che corrispondono a entrambe le parti:

| Esempio                     | Risolve a                                                         |
| --------------------------- | ----------------------------------------------------------------- |
| `auto/gpt-sol:subscription` | modelli GPT Sol, solo sui conti il cui piano li copre             |
| `auto/claude-opus:cheap`    | modelli Claude Opus, pesi che consentono di risparmiare sui costi |
| `auto/gpt:free`             | Modelli GPT, solo livello gratuito                                |

Eventuali `auto/<family>:<tier>` valide si risolvono su richiesta, ma vengono elencate solo le famiglie nuda. Senza un livello, una famiglia utilizza i pesi predefiniti. Quando nessun modello connesso è adatto, il percorso viene [rifiutato con HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Intelligenza del modello dal vivo:** L'idoneità al routing automatico viene informata dal vivo** Arena ELO** classifica +** modelli.dev** dati del livello quando il flag `ARENA_ELO_SYNC_ENABLED` è attivo (in caso contrario ritorna alla mappa di fitness statica).

**Come usare:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**Che succede:**

1. OmniRoute rileva il prefisso `auto/` in `src/sse/handlers/chat.ts`
2. Interroga tutti** connessioni attive del fornitore** dalla banca dati
3. Applica filtri relativi a credenziali, visibilità del modello e idoneità
4. Crea candidati provider/model logici dai modelli disponibili, mantenendo le liste consentite degli account idonei per l'invio
5. Costruisce un** combinazione virtuale** in memoria (non archiviato in DB)
6. Percorsi che utilizzano la strategia + LKGP del profilo di peso della variante selezionata

I modelli noti di sola chiamata agli strumenti (ScaleDown Toolcall e Toolcall Fast su OpenRouter, ScaleDown Toolcall su Kilo Code) sono esclusi dai candidati rilevati automaticamente, incluso il fallback del catalogo: non possono produrre una risposta testuale finale. Le richieste di modello diretto e le destinazioni combinate configurate esplicitamente rimangono disponibili.

**Proprietà chiave:**

- ✅** Sempre attivo:** Nessuna attivazione/disattivazione, nessuna creazione di combo, nessuna configurazione necessaria
- ✅** Dinamico:** Riflette automaticamente gli attuali fornitori connessi
- ✅** Persistenza della sessione:** LKGP garantisce che venga data la priorità all'ultimo fornitore di successo
- ✅** Consapevole di più account:** I candidati logici provider/model mantengono le liste consentite degli account idonei
- ✅** Nessuna combinazione salvata richiesta:** La configurazione virtuale rimane in memoria; le normali metriche di routing e lo stato di runtime possono ancora persistere

### Quando un percorso `auto` viene rifiutato (HTTP 503)

Alcuni percorsi `auto` lo sono** Chiuso** : quando nessuno può servirli, OmniRoute risponde HTTP 503 invece di riempire il percorso dal resto del catalogo attivo. La richiesta non raggiunge nessun fornitore e nemmeno il modello di fallback globale ne risponde. Un percorso vuoto viene chiuso quando:

- filtra per famiglia di modelli (`auto/glm`), per capacità (`auto/vision`) o per livello `free`/`pro` (`auto/coding:free`), oppure è `auto/subscription`;
- un'impostazione dell'operatore decide chi può servire: `freeAccessPolicy: "strict"` lo fa sempre, e `hidePaidModels`, un elenco di visibilità del modello e `excludeTosAvoid` lo fanno quando saltano un modello di un account connesso, anche uno che è in pausa o che `auto` tralascia;
- la chiave API esclude un account su quel canale (vedi la sezione successiva).

Qualsiasi altro percorso vuoto si espande comunque nelle connessioni attive.

Quando solo una lettura di quota mancante lascia vuoto un percorso chiuso, la richiesta richiede innanzitutto la quota, rinnovando, se necessario, l'accesso scaduto dell'account. Attende fino a 2,5 secondi, quindi controlla nuovamente il percorso prima che venga rifiutato.

Un percorso chiuso solo da un'impostazione o dalla chiave, senza filtro proprio, attende anche il ritorno di un modello bloccato, fino a 90 secondi per impostazione predefinita, ma solo per i blocchi che una [combo attende](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Il blocco lasciato da un 429 di un provider senza limiti per modello in OmniRoute (OpenAI o Mistral, ad esempio) non è uno di questi. Per tale blocco, e per un account in pausa, il rifiuto è immediato e porta con sé il tempo rimasto.

Il messaggio fornisce il motivo senza nominare gli account. Il motivo riguarda solo gli account che la chiave può utilizzare:

| Motivo                                                                          | Cosa aiuta                                                                                                         |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| La quota rimanente non è ancora nota                                            | Riprovare a breve; se continua, accedi nuovamente all'account                                                      |
| Gli account corrispondenti vengono sospesi                                      | Riprovare al termine della pausa                                                                                   |
| Gli account corrispondenti non hanno più alcuna quota                           | Riprovare dopo il ripristino                                                                                       |
| Gli account collegati appartengono a fornitori contrassegnati con ToS "evitare" | Attiva "Includi fornitori contrassegnati ToS: evita in auto" nella pagina Combo o richiedi direttamente il modello |
| Le impostazioni attuali del routing, o la chiave, non lasciano nessuno          | Modificali o collega un altro account                                                                              |
| Nessun fornitore connesso corrisponde                                           | Collegane uno o utilizza un percorso diverso                                                                       |

Quando l'attesa è nota, la risposta porta `Retry-After`. `x-should-retry: false` dice al client di non ripetere la richiesta, perché l'attesa è sconosciuta o superiore a 60 secondi. Una richiesta di streaming in attesa potrebbe già avere la connessione aperta: riceve lo stesso motivo di un evento di errore, senza queste intestazioni.

Un modello alias di un percorso `auto` ottiene lo stesso rifiuto, la stessa attesa per la quota e gli stessi account esclusi. Può essere rifiutato subito laddove il percorso stesso attenderebbe un modello bloccato.

Un passo di una combo memorizzata non viene rifiutato: quando il suo percorso è vuoto risponde il passo successivo, e se nessun passo può farlo, il modello di fallback globale può ancora farlo. Un semplice passaggio `auto` attende prima la quota; un passaggio `auto/…` no. Gli account che la chiave esclude da un percorso ne restano fuori anche come passaggio e come modello di fallback globale.

### Controllo candidato per chiave (#7819, Livello 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = il suffisso dopo `auto/` o il letterale `auto` per il canale base) è un** sola lettura** endpoint che elenca l'attuale pool di candidati di un canale `auto/*` decorato con raggiungibilità in tempo reale, riutilizzando le letture di resilienza esistenti (mai raw breaker `state`):

- interruttore automatico del fornitore — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- cooldown della connessione — `rateLimitedUntil` / `testStatus` sulla riga `provider_connections` risolta (lo stato `unavailable` può durare più della pausa di circa un minuto, mentre i percorsi utilizzano già l'account)
- modello di blocco — `isModelLocked(provider, connectionId, model)`

Ogni candidato porta anche il flag `excluded` di questa chiave API. Le esclusioni vengono archiviate per chiave API (tabella `auto_candidate_overrides`, migrazione `128`) — OmniRoute è a tenant singolo senza tabella `users`, quindi `apiKeyId` è l'identità reale per chiamante più vicina — e applicata al punto di immissione del pool di candidati in `open-sse/services/autoCombo/virtualFactory.ts` tramite `filterExcludedCandidates()` puro e testato dall'unità (`open-sse/services/autoCombo/candidateOverrides.ts`). Il filtro è** fail-open** : un apiKeyId/channel non impostato o un errore di ricerca DB lasciano entrambi il pool non filtrato, quindi un operatore senza sostituzioni configurate vede il routing identico al byte prima di questa funzionalità. Una volta che una chiave esclude un account su un canale, un pool vuoto rimane lì: la richiesta viene [rifiutata](#when-an-auto-route-is-refused-http-503) invece di raggiungere l'account escluso.

**Rimandato a una questione successiva:** per candidato pondera l'ordinamento esplicito + (il livello 3 — alimenta i percorsi strategici weighted/priority esistenti) e fissa una strategia `combo.ts` specifica per canale `auto/*` (livello 4). Consulta il piano #7819 per la domanda aperta sull'opportunità che le sostituzioni debbano rimanere per chiave API o diventare globali dato il modello a tenant singolo.

**Dietro le quinte:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**File di implementazione:**

| File                                                      | Scopo                                               |
| --------------------------------------------------------- | --------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Analizzatore del prefisso (`parseAutoPrefix`)       |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Crea oggetti `AutoComboConfig` virtuali             |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Hook di prova per il registro del provider fittizio |
| `src/sse/handlers/chat.ts`                                | Integrazione: cortocircuito del prefisso automatico |
| `src/shared/constants/providers.ts`                       | voce di sistema `SYSTEM_PROVIDERS.auto`             |

## Preferenze account per le combo automatiche salvate

L'editor Intelligent Auto offre un optional** Preferenze dell'account** sezione. Ciascuna connessione può essere Preferita, Normale (impostazione predefinita), Riservata o Esclusa. Più connessioni possono condividere un livello. Seleziona automaticamente all'interno del primo livello idoneo, mantenendo lì il suo comportamento scoring/router ; i tentativi falliti ricadono sui restanti conti concreti, preferiti alla normalità rispetto alla riserva. Le connessioni escluse non vengono mai utilizzate da questa combinazione.

L'impostazione viene memorizzata come `config.accountPreferences`, codificata dalla connessione ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Una mappa omessa o vuota mantiene il percorso esistente. Le preferenze non abilitano connessioni disabilitate, concedono l'accesso alla chiave API, ripristinano i candidati bloccati dalla quota o ignorano i controlli del budget. Ogni tentativo è limitato alla sua connessione concreta, quindi il fallback dell'account non può saltare i livelli dietro il router combinato. L'affinità di sessione esistente può mantenere un account idoneo; escludendo l'account legato a un turno nativo, si interrompe quel turno invece di modificare silenziosamente gli account.

Le preferenze configurate utilizzano il percorso automatico basato sull'account: i collegamenti cache di contesto non associati, smart pipeline, caos e shadow non vengono inviati. La copertura speculativa è disabilitata per queste richieste, quindi i conti di riserva non possono competere con quelli preferiti. Altre strategie combinate non interpretano questa impostazione. La modifica di una combinazione da Auto mantiene le preferenze salvate per un successivo passaggio indietro.

## Nomi combinati che corrispondono a un ID modello reale

Una combo il cui `name` è identico all'id del modello semplice (ad esempio una combo denominata `gpt-5.5`) è un** modello intenzionale e supportato** , non è un bug: è il meccanismo per il fallback del provider per ID modello documentato in [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Poiché la risoluzione della combo viene controllata prima della risoluzione del bare-model-id (`getComboForModel()` in `src/sse/services/model.ts`), una richiesta per il bare id `gpt-5.5` viene instradata attraverso le destinazioni della combo (ad esempio `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) invece che direttamente a un singolo provider — questo riutilizza la precedenza combo-before-rewrite creata per [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) ed è testata con regressione da `tests/unit/responses-combo-resolution-3227.test.ts` e `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Creare o rinominare una combo con un nome che ombreggi un ID modello reale lo è** mai rifiutato** — farlo interromperebbe questo flusso di lavoro documentato. Invece (#8530), `POST /api/combos` e `PUT /api/combos/[id]` allegano un campo `warning` non bloccante alla risposta quando il (nuovo) nome entra in collisione con un ID modello reale:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

All'avvio, `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) registra anche un avviso `[STARTUP]` di una riga che enumera ogni combinazione esistente che oscura un ID modello, in modo che gli operatori che lo colpiscono per sbaglio (piuttosto che intenzionalmente, per #6940) abbiano un segnale. L'aiutante nel rilevamento vive a `src/lib/combos/modelNameCollision.ts`.

## Chiamare una combo personalizzata da un client

Le combo persistenti (Impostazioni → Combo) vengono utilizzate solo quando il client invia la combo** nome esatto** nel campo `model` — non vi è alcuna corrispondenza parziale o fuzzy del nome della combo e non è coinvolto alcun prefisso `auto/`. Ordine di risoluzione (`getComboForModel()` in `src/sse/services/model.ts`):

1. corrispondenza esatta del nome della combinazione (`model: "my-combo"`),
2. prefisso `combo/<name>` (`model: "combo/my-combo"`),
3. mappature glob combo modello →(`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Due trappole comuni:

- **`auto` non usa le tue combo.** `auto`/`auto/*` crea il proprio pool di candidati a configurazione zero e consulta le combo persistenti solo se una combo è letteralmente denominata `auto` (non consigliato). Per instradare attraverso una combo, invia il suo nome esatto — non `auto`.
- **`openrouter/auto` è un vero prodotto OpenRouter a pagamento** ("Auto Best Available"), non un alias OmniRoute. È la singola voce del modello statico del registro OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) e viene fatturata separatamente. Utilizza Impostazioni → Routing → Nascondi modelli a pagamento per escluderli dai pool `auto`.

Vedi [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) e [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) per la confusione originale di questi documenti.

### Fallback di sovraccarico confermato per combo chat prioritarie

Imposta `config.fallbackOnlyOnConfirmedOverload` su `true` su una combinazione prioritaria con esattamente due passaggi `kind: "model"` espliciti. L'impostazione è disattivata per impostazione predefinita e non cambia nulla su altre combo. Si applica quando si chiama direttamente la combo di chat di livello superiore, non i riferimenti alle combo nidificate espanse, altri percorsi endpoint o le impostazioni predefinite delle combo globali.

Il secondo passaggio è idoneo solo dopo un rifiuto strutturato `provider_overloaded` da JSON compatibile con OpenAI o un errore SSE prima dell'output. Il solo stato HTTP, le credenziali mancanti, gli errori di policy e di budget e gli errori relativi al contenuto, al ragionamento o alla chiamata di uno strumento non si qualificano. Un'indagine con limite corto considera i formati sconosciuti come non idonei. Questa combinazione non ha fallback globale o invio speculativo. Entrambe le sezioni eseguono ancora i normali controlli di autorizzazione, selezione della connessione e criteri di richiesta, quindi un account a velocità limitata passa all'account successivo dello stesso modello. Un sovraccarico confermato termina immediatamente la sua tratta, senza provare gli altri account. Il secondo modello riceve i messaggi originali, senza una nota o un riepilogo universale.

### Scegli una combinazione dal prompt

Con `PROMPT_TAG_ROUTING_ENABLED` attivo (è disattivato per impostazione predefinita), uno `[tag]` all'inizio di un messaggio utente nomina la combo che risponde. Il cliente mantiene selezionato un modello e la persona cambia combo mentre digita:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Questa richiesta va al combo `audit-pro` e il provider riceve `review the patch`.

- Il tag è il nome della combinazione, con o senza `combo/`. Le lettere maiuscole e minuscole contano solo quando due combinazioni hanno lo stesso nome, altrimenti.
- Il tag più recente viene mantenuto finché non ne viene digitato un altro. Il client deve inviare l'intera conversazione, come fanno i client agente.
- Un tag che non nomina alcuna combinazione è testo semplice: `[see the docs]` rimane nel prompt. Lo stesso vale per il nome di una combo inattiva, di una combo senza modelli di chat o di una che il tasto API non può utilizzare.
- La richiesta deve richiedere un percorso combinato o `auto`. Un modello concreto vince sempre, anche quando un modello → combo mapping lo invia a un combo.
- Una chiave API bloccata, `X-Route-Model`, un hook pre-richiesta, l'instradamento di attività o ricerca web e una regola di ragionamento mantengono la loro scelta.
- Un messaggio che è solo un tag sceglie comunque la combo, ma mantiene il suo testo, perché alcuni provider rifiutano un messaggio vuoto.

Chiunque possa scrivere il prompt può scegliere qualsiasi combinazione che il tasto API può utilizzare. Limita le combinazioni del tasto quando altre persone scrivono i prompt.

<a id="how-it-works-persisted-auto-combos"></a>

## Come funziona (combo automatici persistenti)

Il motore Auto-Combo assegna dinamicamente un punteggio ai candidati provider/model utilizzando** 16 fattori dichiarati** (definito in `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). La somma dei pesi predefiniti è `1.0`; i pesi personalizzati vengono rinormalizzati da `normalizeScoringWeights()`. Tre fattori hanno peso zero per impostazione predefinita: `cacheAffinity`, `resetWindowAffinity` e `reliability`. I pacchetti di modalità danno `reliability` un peso di `0.03` o `0.04` in `reliability-first`; `quality` trasporta `0.03` per impostazione predefinita e in `quality-first` e `0.02` negli altri pacchetti. `cacheAffinity` esclude inoltre la deduplicazione della cache dei prompt al di fuori del punteggio ponderato.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Fonte: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (rigenerazione tramite `npm run docs:render-diagrams`). Il nome del file è storico; il diagramma sorgente e visualizzato mostra tutti i 16 fattori dichiarati in `DEFAULT_WEIGHTS`.

| Fattore               | Peso predefinito | Descrizione                                                                                                                                                                                                                                                   |
| :-------------------- | :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `quota`               | 0.1429           | Quota rimanente/margine limite di velocità [0..1]                                                                                                                                                                                                             |
| `health`              | 0.1605           | Punteggio di salute dall'interruttore (CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                                                                                |
| `costInv`             | 0.1429           | Inverso** miscelato** costo (60% input + 40% prezzo token output, normalizzato) — più economico = punteggio più alto                                                                                                                                          |
| `latencyInv`          | 0.1143           | Latenza p95 inversa normalizzata per raggruppare — più velocemente = punteggio più alto                                                                                                                                                                       |
| `taskFit`             | 0.0762           | Idoneità al tipo di attività (codifica, revisione, pianificazione, analisi, debug, documenti)                                                                                                                                                                 |
| `stability`           | 0.0476           | Stabilità basata sulla varianza dalla deviazione standard della latenza — un candidato il cui tempo di risposta oscilla ottiene punteggi inferiori                                                                                                            |
| `tierPriority`        | 0.0476           | Priorità a livello di account — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Gratis = 0.0                                                                                                                                                                        |
| `tierAffinity`        | 0.0476           | Affinità tra il livello del candidato e il livello consigliato da manifest                                                                                                                                                                                    |
| `specificityMatch`    | 0.0476           | Corrispondenza tra specificità della richiesta (suggerimento manifest) e livello del modello                                                                                                                                                                  |
| `contextAffinity`     | 0.0476           | Affinità tra la necessità della finestra di contesto della richiesta e la finestra di contesto del modello                                                                                                                                                    |
| `sessionAvailability` | 0.0476           | OAuth disponibilità della sessione della connessione candidata per questa sessione (`getOAuthSessionAvailability()`; connessioni non OAuth punteggio 1,0)                                                                                                     |
| `connectionDensity`   | 0.0476           | Distribuisce il carico tra le connessioni dello stesso provider (anti-concentrazione)                                                                                                                                                                         |
| `cacheAffinity`       | 0.00             | Affinità rendezvous-hash verso la connessione che con maggiore probabilità contiene già il prefisso della cache del prompt di questa richiesta (`open-sse/services/combo/promptCacheAffinity.ts`); disabilitato per impostazione predefinita (#8008)          |
| `resetWindowAffinity` | 0.00             | Preferenza verso le connessioni la cui finestra di reimpostazione della quota è favorevole (disabilitata per impostazione predefinita)                                                                                                                        |
| `quality`             | 0.03             | Segnale di qualità di uscita basato sul feedback dal tracker della qualità degli eventi di routing; i candidati senza osservazioni ricevono un neutrale 0,5                                                                                                   |
| `reliability`         | 0.00             | Quota di successo osservata, `1 - failureRate`, da 24 ore di cronologia di utilizzo dietro un piano di dieci campioni (altrimenti parametri in tempo reale); i candidati senza osservazioni vengono letti come 1.0. Disabilitato per impostazione predefinita |

Il tracker `quality` in memoria (`open-sse/services/routing/quality.ts`) è vuoto dopo un riavvio a freddo, quindi ogni candidato ottiene un punteggio `0.5` neutro finché non arrivano le prime osservazioni.

> **Quota illeggibile (#15347).** Quando un provider dispone di un quota fetcher ma non restituisce nulla di leggibile (recupero non riuscito, credenziali mancanti, utilizzo di soli messaggi o uno snapshot non valido senza `windows` analizzabile e `percentUsed` finito, incluso `percentUsed: null`), il candidato ottiene un punteggio `0` sull'asse `quota` e il suo punteggio finale viene moltiplicato per `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5, `autoStrategy.ts`), lo stesso modello di penalità morbida della penalità sullo stato della connessione. Una lettura di utilizzo non riuscita è una prova della telemetria, non del provider, quindi si colloca rigorosamente al di sotto di qualsiasi lettura reale, inclusa una confermata al 100%-used, ma non viene mai bloccata o sfrattata. Un fornitore senza limite riporta `unlimited: true` e ottiene il punteggio come quota piena; un provider senza quota fetcher registrato non ha alcuna origine di telemetria e mantiene l'impostazione predefinita di `100`.

**Somma:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` come dichiarato in `DEFAULT_WEIGHTS`; i pesi configurati dall'utente vengono rinormalizzati in una distribuzione da `normalizeScoringWeights()` prima del punteggio.

## Pacchetti modalità

6 profili di peso predefiniti in `open-sse/services/autoCombo/modePacks.ts`. Ogni pacchetto sostituisce completamente i pesi predefiniti per orientare la selezione verso un obiettivo. Ogni pacchetto ha già la somma `1.0` (`0.9999` come stampato a quattro decimali), quindi `normalizeScoringWeights()` non ha nulla di significativo da correggere quando un pacchetto è attivo — i valori seguenti sono, arrotondando, quelli applicati dal punteggio.

| Fattore               | nave veloce | risparmio di costi | la qualità prima di tutto | offline-friendly | l'affidabilità innanzitutto | modalità caos |
| :-------------------- | :---------- | :----------------- | :------------------------ | :--------------- | :-------------------------- | :------------ |
| `quota`               | 0.1133      | 0.1133             | 0.0752                    | **0.3324**       | 0.1133                      | 0.0376        |
| `health`              | 0.2667      | 0.1810             | 0.1714                    | 0.2667           | **0.3524**                  | **0.4000**    |
| `costInv`             | 0.0276      | **0.3324**         | 0.0276                    | 0.0752           | 0.0181                      | 0.0140        |
| `latencyInv`          | **0.3048**  | 0.0476             | 0.0476                    | 0.0476           | 0.0476                      | 0.0186        |
| `taskFit`             | 0.0952      | 0.0952             | **0.3524**                | 0.0000           | 0.0952                      | 0.1905        |
| `stability`           | 0.0000      | 0.0476             | 0.1429                    | 0.0952           | 0.1905                      | 0.1714        |
| `tierPriority`        | 0.0376      | 0.0376             | 0.0276                    | 0.0376           | 0.0276                      | 0.0040        |
| `tierAffinity`        | 0.0000      | 0.0000             | 0.0000                    | 0.0000           | 0.0000                      | 0.0000        |
| `specificityMatch`    | 0.0000      | 0.0000             | 0.0000                    | 0.0000           | 0.0000                      | 0.0000        |
| `contextAffinity`     | 0.0095      | 0.0000             | 0.0000                    | 0.0000           | 0.0000                      | 0.0186        |
| `sessionAvailability` | 0.0476      | 0.0476             | 0.0476                    | 0.0476           | 0.0476                      | 0.0476        |
| `resetWindowAffinity` | 0.0000      | 0.0000             | 0.0000                    | 0.0000           | 0.0000                      | 0.0000        |
| `connectionDensity`   | 0.0476      | 0.0476             | 0.0476                    | 0.0476           | 0.0476                      | 0.0476        |
| `quality`             | 0.02        | 0.02               | **0.03**                  | 0.02             | 0.02                        | 0.02          |
| `reliability`         | 0.03        | 0.03               | 0.03                      | 0.03             | **0.04**                    | 0.03          |

Note:

- **I pacchi trasportano `quality` e `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) e sostituisci la mappa del peso all'ingrosso (`weights = pack`, non una fusione). `DEFAULT_WEIGHTS` porta `quality 0.03 / reliability 0`; selezionando `balanced`/`default` si mantengono le impostazioni predefinite, selezionando un pacchetto vengono utilizzati i valori del pacchetto sopra. Su un pool freddo (ancora nessuna osservazione, quindi `quality 0.5` e `reliability 1`) questi due fattori aggiungono `+0.04` sotto un pacchetto generico (`0.03 + 0.01`), `+0.045` sotto `quality-first` e `+0.05` sotto `reliability-first`.
- `tierAffinity`, `specificityMatch` e `resetWindowAffinity` sono esplicitamente `0` in ogni pacchetto.
- L'enfasi di ogni pacchetto in breve:
  - **nave veloce** → latencyInv 0.3048 + salute 0.2667 (bassa latenza, connessioni integre)
  - **risparmio di costi** → costInv 0.3324 (vincono i token più economici)
  - **la qualità prima di tutto** → taskFit 0,3524 + stabilità 0,1429 + qualità 0,03, il più alto di qualsiasi pacchetto (miglior modello per l'attività, coerente)
  - **offline-friendly** quota → 0,3324 salute + 0,2667 (headroom massimo indipendentemente da speed/cost)
  - **l'affidabilità innanzitutto** salute → 0,3524 stabilità + 0,1905 affidabilità + 0,04, la più alta di qualsiasi pacchetto (meno sorprese)
  - **modalità caos** → salute 0.4000 + taskFit 0.1905 (il pacchetto pesi `auto/chaos` assegna ai suoi membri del panel; il fan-out parallelo non legge questi pesi e questo non è un profilo di iniezione di errori, vedere [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Controlli per richiesta (intestazioni) — #6023 / #6024 / #6025 / #3470

Una combo `auto` può essere guidata** per richiesta** tramite tre intestazioni, senza modificare la configurazione memorizzata della combo. Questi si applicano solo alla strategia `auto` e solo per la richiesta che li porta; gli `modePack`/`budgetCap`/`budgetFallback` salvati nella combo vengono utilizzati quando l'intestazione è assente.

| Intestazione                  | Accetta                                                                                                                                                                                                             | Effetto                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | un alias preimpostato (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) o il nome di un pacchetto non elaborato (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Sostituisce i pesi del punteggio per questa richiesta. `balanced`/`default` forzano i pesi predefiniti (no pack). I valori sconosciuti vengono ignorati (configurazione preservata).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `X-OmniRoute-Budget`          | un numero positivo (max USD per richiesta)                                                                                                                                                                          | Soffitto di costo rigido: i candidati il cui costo stimato lo supera vengono filtrati prima della selezione. Cosa succede quando** ogni** il candidato supera il controllo `X-OmniRoute-Budget-Fallback` riportato di seguito.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (predefinito, alias: `cheapest-viable`, `soft`) o `strict` (alias: `block`, `hard`)                                                                                                                      | `cheapest`: ritorna al candidato più economico a livello globale anche se supera ancora il limite (comportamento legacy). `strict`: rifiuta di selezionare — la richiesta fallisce velocemente con `HTTP 402` invece di spendere silenziosamente in eccesso. I valori sconosciuti vengono ignorati.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `X-OmniRoute-Effort`          | `auto` (altri valori riservati)                                                                                                                                                                                     | Sui target OpenAI Chat Completions, il gateway risolve `auto` in `low`, `medium` o `high` dall'ultimo messaggio utente, dalla lunghezza del contesto e dai risultati dello strumento prima del turno corrente. Ignora gli eventi successivi all'ultimo messaggio dell'utente per mantenere stabile lo sforzo in un ciclo di strumenti. I controlli client espliciti hanno la precedenza. Un oggetto `reasoning` contenente solo un booleano `exclude` controlla la visibilità, quindi ogni bersaglio della combo può ancora applicare il proprio sforzo. Il gateway preserva `exclude` e aggiunge `reasoning.effort` sulle destinazioni che accettano quell'oggetto. L'intestazione non ha effetto sui target Claude o Gemini (vedi `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Ad esempio, con `reasoning: {"exclude": true}`, `-medium` primario e `-xhigh` fallback richiedono entrambi un ragionamento nascosto ma utilizzano livelli di impegno diversi. L'invio di `reasoning: {"exclude": true, "effort": "low"}` mantiene `low` in entrambi i tentativi. Il flag di visibilità da solo non trasforma mai una richiesta in uno sforzo adattivo. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

La risoluzione è una funzione pura (`open-sse/services/autoCombo/requestControls.ts`); i valori risolti alimentano gli input `config.modePack` / `config.budgetCap` / `config.budgetFallback` esistenti del motore. `config.budgetFallback` memorizzato di una combo ("rigoroso" | "più economico") imposta la politica persistente; l'intestazione lo sovrascrive per una singola richiesta.

Per un budget debole, per la scelta iniziale e i tentativi viene utilizzato lo stesso insieme di modelli idonei, indipendentemente dalla strategia del router. Se almeno un modello si adatta, un tentativo fallito non fallisce ai modelli il cui costo stimato supera il tetto. Se nessuno dei candidati iniziali è idoneo, nell'ordine di tentativo iniziale rimangono solo i modelli con la stima più bassa. Un recupero dello stesso nucleo familiare altrimenti idoneo può comunque utilizzare un fratello che non è elencato nella combinazione, ma solo con una stima nota entro il massimale (o non superiore alla stima più bassa quando si applica il soft fallback). Con un budget rigoroso, anche il recupero deve avere una stima nota entro il massimale.

## Tutte le strategie di routing

Il motore combinato di OmniRoute supporta** 22 strategie di routing** (dichiarato in `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Lo stesso motore Auto Combo è esposto nella strategia `auto` ; gli altri sono disponibili per combo persistenti.

| Strategia           | Descrizione                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Elenco ordinato del primo target con priorità esplicita                                                                                                                                                                                                                                                                                                                                                                                                      |
| `weighted`          | Estrazione casuale proporzionale per richiesta in base al peso target; gli altri obiettivi diventano fallback (vedi sotto)                                                                                                                                                                                                                                                                                                                                   |
| `round-robin`       | Scorri i bersagli in ordine, in gruppi persistenti (3 successi per bersaglio per impostazione predefinita; vedi sotto)                                                                                                                                                                                                                                                                                                                                       |
| `context-relay`     | Ordine di priorità più un riepilogo del trasferimento quando la conversazione si sposta su un altro account                                                                                                                                                                                                                                                                                                                                                  |
| `fill-first`        | Riempi la quota di ciascun target prima di passare a quello successivo                                                                                                                                                                                                                                                                                                                                                                                       |
| `p2c`               | Prova due target e preferisci quello più sano e più veloce                                                                                                                                                                                                                                                                                                                                                                                                   |
| `random`            | Mescolamento fresco Fisher-Yates su richiesta; le richieste consecutive possono iniziare sullo stesso target                                                                                                                                                                                                                                                                                                                                                 |
| `least-used`        | Scegli il target con il minor numero di richieste registrate in questa combinazione (per account + modello)                                                                                                                                                                                                                                                                                                                                                  |
| `cost-optimized`    | Prova prima il prezzo del token di input più basso nel catalogo; i prezzi sconosciuti vanno per ultimi (non il costo della richiesta finale)                                                                                                                                                                                                                                                                                                                 |
| `reset-aware` ⭐    | Punteggio della sessione rimanente e quota settimanale più urgenza di reimpostazione; i legami vicini ruotano                                                                                                                                                                                                                                                                                                                                                |
| `reset-window`      | Preferire target la cui finestra di quota si reimposta prima                                                                                                                                                                                                                                                                                                                                                                                                 |
| `expiry-first`      | Spendi per primo l'account la cui quota altrimenti scadrebbe inutilizzata — il rimanente più alto con la scadenza di ripristino più vicina va per primo                                                                                                                                                                                                                                                                                                      |
| `headroom`          | Scegli il target con il margine di quota più rimanente                                                                                                                                                                                                                                                                                                                                                                                                       |
| `quota-weighted`    | Distribuire le richieste in base alla disponibilità della quota e al carico in volo; preservare l'affinità della sessione                                                                                                                                                                                                                                                                                                                                    |
| `strict-random`     | Mazzo mescolato per combo: ogni bersaglio viene utilizzato una volta prima di rimescolare; l'ultimo di un ciclo non inizia mai quello successivo                                                                                                                                                                                                                                                                                                             |
| `auto`              | Utilizza il punteggio Auto Combo (fattore 16) —** raccomandato**                                                                                                                                                                                                                                                                                                                                                                                             |
| `lkgp`              | Ultimo percorso conosciuto come valido (si fissa all'ultimo fornitore di successo, quindi si torna alle regole)                                                                                                                                                                                                                                                                                                                                              |
| `context-optimized` | Prova prima la finestra di contesto più grande conosciuta (limiti di capacità del modello risolti)                                                                                                                                                                                                                                                                                                                                                           |
| `cache-optimized`   | Preferire la connessione idonea che probabilmente conterrà il prefisso del prompt nella cache (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                                                      |
| `fusion` 🧬         | Distribuiscilo a un gruppo di modelli in parallelo, quindi sintetizza una risposta tramite un giudice (vedi sotto)                                                                                                                                                                                                                                                                                                                                           |
| `pipeline`          | Esegui gli obiettivi in sequenza, inserendo l'output di ogni passaggio nell'input del passaggio successivo; viene restituita solo la risposta finale (#6396)                                                                                                                                                                                                                                                                                                 |
| `jev`               | Elenco delle preferenze classificato dall'utente; Jev ammette quali voci vengono eseguite per questa richiesta. Il vincitore per primo, gli altri manterranno il tuo ordine. A pagamento: chiamato solo quando `COMBO_JEV_STRATEGY_ENABLED` è attivo (disattivato per impostazione predefinita); ogni chiamata invia un estratto delimitato, o la query di ricerca o la pagina URL, a api.typesafe.ai. Ritorna al tuo ordine quando non disponibile (#15276) |

⭐ = Nuovo nella v3.8.0 · 🧬 = Nuovo nella v3.8.36

La strategia `jev` effettua chiamate TypeSafe a pagamento solo quando `COMBO_JEV_STRATEGY_ENABLED` è abilitato. Una chiave TypeSafe memorizzata da sola non lo abilita. Con il flag disattivato, il combo mantiene l'ordine dell'operatore senza effettuare quella chiamata (`open-sse/services/combo/jevAsk.ts`). Quando OmniRoute non trova testo utente da inviare, la combo mantiene quell'ordine anche senza una chiamata. Legge solo `messages`, `input` e `prompt`, quindi copre un rerank, una richiesta di incorporamento il cui `input` è un elenco, un'immagine in una conversazione senza testo e una ricerca o un recupero di pagina in una combo che ha scelto `jev` solo per la chat.

Una combo può anche scegliere `jev` per il suo percorso `search` o `web-fetch`. Questo percorso invia la query di ricerca o la pagina URL ad api.typesafe.ai, mai i risultati o il testo della pagina. Lo URL è privo delle informazioni utente, del frammento e dei parametri di query che non sono nella lista consentita in `open-sse/services/combo/jevWebCapabilities.ts`; il suo percorso viene inviato così com'è. Il fornitore scelto da Jev viene eseguito per primo e ogni altro target rimane nel tuo ordine come fallback.

### Ordine di priorità e richiesta di compatibilità

`priority` inizia con l'ordine salvato nella combo. Questa è la linea di base, non una promessa che verrà tentato il primo obiettivo configurato per ogni richiesta.

Ad esempio, una richiesta breve può mantenere l'ordine salvato, mentre una richiesta lunga può provare prima un modello di livello inferiore. Se si stima che la richiesta superi il limite del contesto noto di una destinazione e rimangono più candidati, il filtro di compatibilità può promuovere le destinazioni che sembrano adatte. La stima può includere sia il budget di input che quello di output richiesto. I target promossi mantengono l'ordine salvato e i target con una finestra di contesto sottodimensionata o sconosciuta li seguono, anch'essi nell'ordine salvato. Una finestra di contesto sottodimensionata o sconosciuta non è, di per sé, un’esclusione difficile. Un caso riordina ancora gli obiettivi di adattamento: quando la stima è superiore a una sostituzione manuale del contesto ma non più di cinque volte, gli obiettivi di adattamento con una sostituzione memorizzata vanno per primi, poi quello di sostituzione manuale, quindi gli obiettivi di adattamento il cui limite proviene solo dal catalogo. Una sostituzione memorizzata può provenire dal rilevamento automatico del modello nonché da una modifica dell'operatore.

L'opzione combinata `demoteZeroOutputHeadroom`, disattivata per impostazione predefinita, consente anche all'output richiesto di modificare l'ordine. Con questa opzione attivata, quando una richiesta richiede un ragionamento e il limite di output noto di un obiettivo di ragionamento è uguale `max_tokens`, gli obiettivi successivi con un limite noto più grande vengono provati prima, perché il ragionamento può utilizzare l'intero budget prima che inizi la risposta. Attivalo nelle impostazioni avanzate della combo ("Prova prima i modelli con più spazio di uscita") o impostalo in `config` della combo. Le impostazioni predefinite della combinazione globale e il provider la sostituiscono la rifiutano.

L'opzione cambia solo l'ordine. Non aumenta mai lo `max_tokens` del cliente, quindi da solo invia lo stesso valore al target con il massimale maggiore (`open-sse/services/reasoningTokenBuffer.ts`). Il soffitto più grande viene utilizzato in due casi:

- Una richiesta in formato OpenAI va a un target in formato Claude con un budget di pensiero numerico. Il traduttore aggiunge quel budget a `max_tokens`, fino al tetto dell'obiettivo (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` è impostato sopra il valore richiesto. OmniRoute poi alza `max_tokens` a quel piano, fino al soffitto del bersaglio.

Cinque cose limitano il cambiamento:

- Un bersaglio impostato per avanzare solo all'esaurimento della quota mantiene il suo posto, e nessun bersaglio successivo si muove davanti a lui.
- In una combo `weighted`, un bersaglio il cui passo ha peso `0` non avanza mai. Resta un ripiego.
- Un target con una finestra di contesto sconosciuta non ne supera mai una che è nota per adattarsi.
- Nessun target si sposta da un gruppo di contesto a un altro. Quando si stima che la richiesta superi il limite del contesto noto di una destinazione, le destinazioni adatte con un contesto memorizzato sostituiscono un gruppo che rimane davanti a quelli solo del catalogo, anche senza spazio di output rimasto. `priority` e `auto` dividono i gruppi solo quando la stima è superiore a un override manuale del contesto ma non più di cinque volte (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` mantiene l'ordine salvato.

L'opzione non ha effetto nelle combinazioni `round-robin`, `jev`, `fusion` e `pipeline`. Inoltre, non riordina le voci di una combo che esegue una combo nidificata con `nestedComboMode: "execute"`; la combinazione nidificata segue la propria impostazione. Nelle strategie come `cost-optimized`, `least-used` e `random`, l'affinità prompt-cache viene eseguita successivamente e può riordinare nuovamente le destinazioni. In `context-relay` ciò accade solo quando il client invia uno `prompt_cache_key`, al livello più alto o in `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separatamente, se `evalRouting` è abilitato, i risultati della valutazione recente idonei possono riordinare le destinazioni prima dell'esecuzione del filtro di compatibilità.

Quando si esamina una modifica nell'ordine, confrontare i tentativi di destinazione per la richiesta effettiva con l'elenco salvato. Controlla il routing basato su valutazione nonché le finestre di contesto e le sostituzioni delle destinazioni. Il log `Trying model N/M` fornisce la posizione nell'ordine dei tentativi della richiesta, non lo slot configurato. Lo strumento MCP `omniroute_simulate_route` segnala un albero di fallback dall'elenco configurato. Accetta una stima del token per il calcolo dei costi, non il corpo della richiesta, e non esegue il filtro di compatibilità della richiesta in tempo reale. Una breve sonda o la simulazione possono quindi mostrare un ordine diverso rispetto ad una richiesta lunga.

### semantica `weighted`

`weighted` è un** estrazione casuale proporzionale per richiesta** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), non un equalizzatore:

- Ogni richiesta attira** uno** passo con probabilità `weight / totalWeight`; i passaggi rimanenti vengono ordinati in base al peso decrescente come catena di fallback per quella richiesta.
- Un passo il cui peso è `0` (o mancante) lo è** mai disegnato** mentre qualsiasi altro passaggio ha un peso > 0 — può fungere solo da fallback dopo che il passaggio disegnato fallisce. Solo quando** Tutto** i pesi sono 0 la selezione diventa uniforme.
- I passaggi i cui obiettivi sono tutti non disponibili — interruttore automatico del fornitore `OPEN`, raffreddamento della connessione, blocco del modello — vengono rimossi dall'estrazione prima che avvenga (`open-sse/services/combo/targetResolution.ts`), quindi un singolo passaggio integro può vincere temporaneamente ogni richiesta.
- `stickyWeightedLimit` (combo config, default `1` = off) blocca il passaggio disegnato per quel numero di successi consecutivi prima di ridisegnare.

Per una rotazione rigorosa utilizzare `round-robin`; pesi uguali su `weighted` forniscono un equilibrio — statistico e non rigoroso —.

### Modalità pipeline agenti

Una combinazione `pipeline` con almeno due modelli può optare per il routing planner/executor con `config.agenticOrchestration.enabled`. Il primo target possiede la progettazione e le risposte finali; il secondo target emette chiamate allo strumento nativo del client. OmniRoute rileva le continuazioni dei risultati dello strumento dal protocollo di richiesta, chiede al pianificatore se è necessario un altro giro di strumenti e rende dinamicamente l'esecutore o il pianificatore il passaggio finale rivolto al cliente.

`config.agenticOrchestration.contextCompaction` opzionale applica un budget di carico utile separato prima dell'invio di ogni pianificatore o esecutore. Abilitalo esplicitamente:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Si tratta di budget di caratteri JSON serializzati selezionati dall'operatore, non di finestre di contesto dei token o di limiti upstream garantiti. Il modello esatto IDs sovrascrive quello predefinito. Al di sopra della soglia, la compattazione rimuove le definizioni di strumenti identici, ritaglia le prove degli strumenti di grandi dimensioni con un digest e rimuove i vecchi gruppi di cronologia completa verso il rapporto target. Conserva le istruzioni system/developer, l'ultima richiesta dell'utente, l'ultimo round dello strumento incluso calls/results parallelo e l'istruzione di routing principale di Gemini. Le istruzioni di livello superiore e le impostazioni dello strumento vengono conservate. Un indicatore di omissione registra la cronologia rimossa; questo è un taglio deterministico, non un riassunto semantico. Se il contesto bloccato supera ancora il budget, la richiesta restituisce 413 prima di contattare il modello. Con compattazione disabilitata o sotto soglia la richiesta passa inalterata.

Nelle continuazioni dei risultati dello strumento, OmniRoute interrompe l'esecuzione anche quando due round completati consecutivi ripetono le stesse chiamate dello strumento con risultati invariati o quando ogni risultato contrassegnato esplicitamente in due round consecutivi non è riuscito. I risultati modificati consentono chiamate ripetute (ad esempio sondaggi). La guardia si reimposta su una nuova richiesta dell'utente, raggruppa le chiamate parallele in un unico round e supporta Anthropic, completamenti chat, risposte e cronologie Gemini. Il pianificatore riceve il motivo e possiede la risposta finale anche se richiede un altro giro di strumento.

I modelli aggiuntivi dopo la seconda destinazione vengono ordinati come backup dell'esecutore. Una risposta HTTP fallita o un'eccezione di trasporto avanza all'esecutore successivo, portando con sé la stessa decisione del pianificatore e gli stessi strumenti nativi ma il prompt del passaggio di quell'esecutore e la connessione risolta. La prima risposta positiva viene restituita invariata, incluso lo streaming SSE ; gli errori dopo l'avvio corretto di uno streaming non possono essere riprovati qui. Se tutti gli esecutori falliscono, viene restituito l'ultimo errore. Il client interrompe l'invio.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

L'esecutore può emettere più chiamate indipendenti in un'unica risposta. Le chiamate dipendenti vengono gestite nei successivi turni di risultato dello strumento del cliente, con il pianificatore che esamina ogni risultato. `maxToolRounds` per impostazione predefinita è `8` e accetta `1`–`32`; una volta raggiunto, il pianificatore deve produrre la migliore risposta finale disponibile. Le decisioni del pianificatore interno vengono memorizzate nel buffer, mentre la risposta selezionata rivolta al cliente preserva la preferenza di streaming originale.

### `round-robin` batch appiccicoso ed espansione dell'account

Il round robin è batch, non una richiesta per passaggio:

- `stickyRoundRobinLimit` (combo config, quindi `comboStickyRoundRobinLimit`, quindi `settings.stickyRoundRobinLimit`, default** 3** ) mantiene lo stesso bersaglio per quel numero di successi consecutivi prima di ruotare. Imposta l'override combinato su `1` per la rotazione su una richiesta. L'editor combinato mostra il valore effettivo e da quale livello proviene.
- `connectionAwareExpansion` (configurazione combinata, quindi impostazioni, default** falso** ) espande ogni passaggio a livello di fornitore in target per account prima della rotazione. Le strategie del gruppo B (priorità, ponderata, round-robin, casuale, p2c, meno utilizzata, ottimizzata per i costi, lkgp, fill-first, strict-random, ottimizzata per il contesto, ottimizzata per la cache, inoltro per il contesto, fusion, pipeline, jev) mantengono una visualizzazione a livello di fornitore finché questa non è attiva. L'editor combinato espone eredita / attiva / disattiva; eredita utilizza l'impostazione predefinita globale (disattivata).
- Routing della località con cache dei prompt (`promptCacheAffinityEnabled`, impostazione predefinita** VERO** ) riordina le connessioni aggiunte in modo che le chiavi della cache corrispondenti rimangano su un account. Ha la precedenza sul round robin e sulla rotazione ponderata tra i passaggi bloccati per account. Disattivalo in Impostazioni predefinite → Combo se hai bisogno di una rotazione rigorosa. Non è previsto alcun override per combo.

Per la rotazione di più account su un modello, preferisci** un passaggio dell'account dinamico** ( `connectionId` vuoto, pool intero) con limite fisso `1`, non tre `connectionId` bloccati. I passaggi bloccati e l'affinità collassano sullo stesso account anche mentre il contatore RR avanza.

### Sospensione del ragionamento (attivazione)

Per impostazione predefinita, una combo impegna un bersaglio in streaming nel momento in cui il suo primo evento porta con sé il ragionamento. Un target che ragiona per un po' e poi viene tagliato ha già impegnato lo stream, quindi la combo non può eseguire il failover in modo pulito. Il holdback colma questa lacuna per le combo che lo richiedono:

- È necessario il flag di funzionalità `COMBO_REASONING_HOLDBACK_ENABLED` (default** spento** ) e `retainReasoningBeforeAnswer: true` nelle combo** Proprio** config. Impostazioni → Le impostazioni predefinite di Combo non lo concedono mai.
- Ambito: una richiesta di completamento chat in streaming a scelta singola con una cronologia di testo semplice (nessuno strumento, risultato dello strumento o supporto), nessuna sessione associata o modello bloccato e invio sequenziale (nessuna copertura, nessun obiettivo prioritario protetto). Qualsiasi altra cosa mantiene il comportamento di oggi. Funziona all'interno del gate di primo output per target, quindi necessita anche di un timeout per target superiore `0`: con il timeout disabilitato l'holdback non viene applicato (il ragionamento scorre come al solito) e il corridore registra un avviso che nomina il target.
- Mentre il target invia solo ragionamenti, eventi di ruolo o commenti, lo streaming viene mantenuto. Il primo token di risposta, la chiamata dello strumento, il rifiuto, il motivo della fine o il frame non riconosciuto lo confermano e ogni byte trattenuto raggiunge il client una volta, in ordine. Al massimo** 64 KiB** viene mantenuto e il restante budget di primo risultato dell'obiettivo è ancora applicabile.
- Se il bersaglio viene tagliato, va in timeout o supera il limite durante il ragionamento, la combo si sposta al bersaglio successivo. Lo stesso accade quando il turno si chiude sul limite di output (`finish_reason` `length`, o `max_tokens` grezzo ) dopo solo il ragionamento: nulla di quel target raggiunge il client e quando nessun target successivo risponde la combo restituisce il suo errore `502` aggregato. Solo un taglio o un timeout lasciano una bozza; overflow e il limite di uscita non ne inoltra mai uno. La bozza viene inoltrata solo a una destinazione il cui provider è elencato nello `reasoningCheckpointProviders` della combo, citato come dati JSON non attendibili in un messaggio di sistema principale con stringhe a forma di credenziale oscurate. Una destinazione non elencata o una richiesta che potrebbe richiamare strumenti ottiene il corpo originale. Un ragionamento firmato, crittografato o nascosto non fa mai parte di una bozza.
- La bozza vive in memoria solo per la richiesta. Non viene mai registrato e l'invio che lo inoltra viene gestito come una richiesta no-log: nessun registro delle chiamate, acquisizione della pipeline o payload della richiesta conservata mantiene il corpo che lo trasporta (i contatori di utilizzo e i risultati vengono comunque registrati).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Ripresa di uno stream tagliato (attivazione)

Il holdback sopra gestisce un taglio durante il ragionamento. Un taglio dopo che una parte della risposta ha raggiunto il cliente è un caso diverso: la combo può riprenderla al bersaglio successivo.

- È necessario il flag di funzionalità `COMBO_STREAM_CHECKPOINT_ENABLED` (default** spento** ), `resumeStreamFromCheckpoint: true` nelle combo** Proprio** config e uno `reasoningCheckpointProviders` non vuoto; solo un obiettivo successivo di un fornitore elencato può subentrare. Non ha bisogno `retainReasoningBeforeAnswer`.
- L'ambito è lo stesso dell'holdback (streaming, completamenti chat a scelta singola, cronologia di testo semplice, sessione senza associazione o modello bloccato, invio sequenziale).
- Una sostituzione per taglio, ammessa dai cancelli normali, utilizzando una fessura di `maxGlobalAttempts`. Deve riecheggiare un'ancora esatta del testo consegnato; il cliente riceve quindi solo ciò che segue. Senza un'ancora corrispondente o in caso di errore, il client mantiene il proprio prefisso e ottiene l'errore originale.

Dettagli, limiti e precedenza sulla prosecuzione con lo stesso target: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Strategia Fusion

`fusion` è l'unica strategia che **non** seleziona una singola destinazione. Distribuisce il prompt
a **ogni modello del panel in parallelo**, quindi un **modello giudice** configurabile sintetizza
un'unica risposta finale a partire da tutte le risposte del panel. Adattata dal progetto upstream `decolua/9router`
(il design Fusion di OpenRouter); implementazione in `open-sse/services/fusion.ts`.

Funzionamento:

0. **Bypass in presenza di strumenti** — una richiesta che contiene un array `tools` non vuoto con
   `tool_choice` non impostato esplicitamente su `"none"` ignora completamente il panel: viene instradata direttamente verso
   un singolo modello (il giudice configurato oppure `panel[0]`), passando `tools`/`tool_choice`
   senza modifiche. I membri del panel non hanno accesso agli strumenti e la direttiva di
   sintesi del giudice scoraggia l'emissione di chiamate agli strumenti; in questo modo, i client
   agentici o che effettuano chiamate agli strumenti ottengono una vera decisione di chiamata anziché testo sintetizzato (#6771).
1. **Distribuzione** (solo per richieste senza strumenti) — il prompt viene inviato contemporaneamente a ogni modello
   del panel, forzando la modalità non streaming e rimuovendo gli strumenti (il giudice necessita di
   testo completo per eseguire la sintesi).
2. **Raccolta con quorum e periodo di tolleranza** — non appena arrivano `minPanel` risposte, viene avviato un breve timer
   di tolleranza per i ritardatari; al termine, la fusione procede con quanto raccolto.
   Questo limita l'impatto del modello più lento sul tempo effettivo, entro un timeout massimo.
3. **Sintesi del giudice** — le risposte del panel vengono anonimizzate (`Source 1`, `Source 2`, … — affinché
   il giudice valuti il contenuto, non il marchio del modello) e passate al giudice, che analizza
   consenso / contraddizioni / copertura parziale / contributi unici / punti ciechi, quindi
   produce **un'unica** risposta autorevole. La chiamata al giudice mantiene il flag `stream` originale
   del client e gli strumenti, per continuare a supportare lo streaming e l'uso degli strumenti a valle.
4. **Degrado controllato** — 0 risposte dal panel → `503`; esattamente 1 risposta superstite → tale risposta
   viene restituita direttamente (non c'è nulla da fondere); un panel con un solo modello risponde direttamente.

Un membro del panel può anche essere un passaggio `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) che fa riferimento
a un'altra combo: viene risolto come **un'unica voce opaca del panel** (un dispatch ricorsivo completo verso la
combo referenziata, non una distribuzione alle destinazioni interne di tale combo), con le stesse protezioni
contro profondità e cicli già utilizzate da ogni altra strategia che supporta `combo-ref` (#6764).

### Configurazione

La configurazione è definita nel blob `config` della combo (nessuna migrazione dello schema: riutilizza la tabella
`combos` esistente):

| Campo                                    | Tipo     | Valore predefinito      | Scopo                                                                                               |
| :--------------------------------------- | :------- | :---------------------- | :-------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | primo modello del panel | Modello che sintetizza la risposta finale                                                           |
| `config.fusionTuning.minPanel`           | `number` | `2`                     | Risposte riuscite necessarie prima dell'avvio del timer di tolleranza (limitato a `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`                  | Tempo di attesa per i ritardatari una volta raggiunto il quorum                                     |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`                 | Limite assoluto per impedire che un modello bloccato arresti la richiesta                           |

I valori predefiniti si trovano in `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Esempio

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Quindi richiamala come qualsiasi altra combo: `{"model":"fusion-panel","messages":[...]}`.

## Fabbrica virtuale di auto-combo

Il motore Auto Combo non richiede combo predefinite. Invece, `open-sse/services/autoCombo/virtualFactory.ts` crea candidati al volo:

1. Pulls `getProviderConnections({ isActive: true })` (tutte le connessioni abilitate)
2. Filtra quelli con credenziali valide (chiave API o token OAuth non scaduto tramite `hasUsableOAuthToken()`)
3. Riferimenti incrociati con `getProviderRegistry()` per la disponibilità del modello e i prezzi +
4. Per ogni tupla `(provider, model, connection)`, costruisce uno `VirtualAutoComboCandidate`
5. Seleziona `connection.defaultModel` (o il primo modello del registro) come destinazione dell'invio
6. Assegna un punteggio a ciascun candidato utilizzando il fattore `scorePool()` a 16 e il pacco pesi della variante
7. Restituisce il risultato `AutoComboConfig` in memoria per `handleComboChat()` — mai persistente in DB

Questo significa** l'aggiunta di un nuovo provider con `auto/*` abilitato espande automaticamente il pool di candidati** — non è necessaria alcuna modifica combinata manuale. La combinazione virtuale viene ricostruita per richiesta, quindi le connessioni appena aggiunte o appena integre vengono rilevate immediatamente.

Il generatore candidato riutilizza le righe del catalogo personalizzato e sincronizzate decodificate solo quando il valore SQLite corrente è invariato. Non memorizza nella cache il pool di candidati, pertanto le modifiche e le rimozioni del catalogo si riflettono nella build successiva.

## Ripristino automatico

- **Esclusione temporanea**: punteggio < 0,2 → esclusione per 5 min (backoff progressivo, massimo 30 min)
- **Rilevamento del circuit breaker**: OPEN → esclusione automatica; HALF_OPEN → richieste di verifica
- **Modalità incidente**: >50% OPEN → disabilita l'esplorazione, massimizza la stabilità
- **Ripristino dopo il periodo di attesa**: dopo l'esclusione, la prima richiesta è una "verifica" con timeout ridotto

## Esplorazione dei banditi

Il 5% delle richieste (configurabili) viene instradato a provider casuali per l'esplorazione. Disabilitato in modalità incidente.

Una conversazione che abbia già un account utilizzabile non prende parte alle estrazioni casuali: né l'esplorazione né la rotazione tra punteggi vicini la muovono, perché una mossa costa la cache dei prompt a monte. Rimane sul modello su cui si è aperto anche quando ne è disponibile uno più economico: il vantaggio di prezzo di un altro modello non conta per spostarlo, e un prezzo più alto conta comunque contro quel modello. Cambia modello quando il punteggio di un altro candidato è superiore di almeno 0,1 senza tale vantaggio (ad esempio, entrambi sono stati misurati e l'altro è molto più veloce), quando il suo modello è superiore al budget richiesto o quando il suo account è in pausa, fuori quota o fuori dall'elenco delle chiavi API. A un modello senza latenza misurata viene assegnato un punteggio presunto; quando si presuppone uno dei due lati di tale confronto, l'altro modello non conta come più veloce di quello in uso. Partecipano ancora nuove conversazioni, così come ogni richiesta quando `disableSessionStickiness` è attivo. Questo vale per i router `rules` e `score`.

## API

C'è** nessun endpoint `POST /api/combos/auto` dedicato** — Auto-Combo viene consumato in due modi:

1. **Zero-config (consigliato):** Invia qualsiasi richiesta di completamento della chat con `model: "auto"` o `model: "auto/<variant>"`. La fabbrica virtuale crea la combo per richiesta — senza persistenza, non sono necessarie chiamate API.

2. **Combo persistente con `strategy: "auto"`:** Crea una combo regolare tramite `POST /api/combos` e imposta `strategy: "auto"` più `config.auto.weights` / `config.auto.candidatePool`. Viene utilizzato lo stesso motore di punteggio; la combo è memorizzata in `combos` e riutilizzabile da ID.

Per la scoperta, `GET /api/combos/auto` elenca ogni variante con il relativo pool di candidati risolto più `context_length` / `max_output_tokens` — MAX nelle finestre del pool di candidati. I client (ad esempio il plugin opencode) devono pubblicizzare questi valori invece di `0`: un contesto zero disabilita completamente la compattazione automatica di opencode, consentendo alle sessioni di crescere finché l'eliminazione della cronologia del gateway non distrugge il contesto. MAX è sicuro da pubblicizzare perché il prefiltro del contesto di combinazione automatica instrada le richieste sovradimensionate ai candidati con una finestra di grandi dimensioni.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Strategie di router automatici

Le combo `strategy: "auto"` persistenti possono impostare `config.routerStrategy` (o legacy `config.auto.routerStrategy`) su uno tra:

- `rules` — punteggio ponderato predefinito
- `score` — seleziona il punteggio ponderato configurato più alto. I legami esatti preservano l'ordine dei candidati configurato; i campioni `explorationRate` esistenti dall'intero pool classificato. Una conversazione in corso rimane sul suo modello a meno che un'altra non ottenga un punteggio superiore di almeno 0,1 senza contare un prezzo inferiore.
- `cost` / `eco` — fornitore sano più economico
- `latency` / `fast` — latenza p95 più bassa con penalità di affidabilità
- `sla-aware` / `sla` — preferiscono i candidati che soddisfano la latenza p95, il tasso di errore e il costo opzionale SLOs
- `lkgp` — prima l'ultimo buon fornitore conosciuto
- `nadir` — chiede la decisione di [Nadir](https://getnadir.com) API di quale modello nel pool ha bisogno il prompt; opt-in, fail-open a `rules`
- `decision` — chiede a un decisore configurato (TypeSafe System One, la tua decisione URL o uno dei modelli della combo) quale modello nel pool si adatta alla richiesta; dietro il flag `COMBO_DECISION_ROUTER_ENABLED` predefinito, fail-open su `rules`

### Strategie del router in dettaglio

Il motore di auto-combo espone 7 collegabili**RouterStrategy** implementazioni che puoi scambiare tramite `config.routerStrategy` (o `config.auto.routerStrategy` legacy). Ciascuna strategia sceglie un fornitore dal pool di candidati, dato uno `RoutingContext` (tipo di attività, suggerimenti tool/vision, stima del token, politica SLA opzionale, ultimo fornitore valido noto opzionale).

#### 1. `rules` (predefinito) — Punteggio ponderato su 16 fattori

Avvolge il motore di punteggio esistente. Filtra i candidati `OPEN` per gli interruttori automatici, quindi esegue `scorePool()` con il tipo di attività corrente e `getTaskFitness()`, selezionando il fornitore con il punteggio più alto.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Quando usarlo** : Predefinito. Da utilizzare quando si desidera un compromesso equilibrato tra tutti i segnali.

**Alias** : `rules` (nessun alias)

---

#### 2. `cost` / `eco` — fornitore sano più economico

Ordina il pool di candidati in base a `costPer1MTokens` (ascendente) e sceglie il più economico. Filtra prima i candidati `OPEN`.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Quando usarlo** : carichi di lavoro sensibili ai costi, elaborazione batch o processi in background.

**Alias** : `cost`, `eco`

---

#### 3. `latency` / `fast` — latenza p95 più bassa con penalità di affidabilità

Ordina per `p95LatencyMs + (errorRate * 1000)`. La penalizzazione del tasso di errore garantisce che i fornitori inaffidabili siano classificati più in basso anche se la loro latenza nominale è bassa.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Quando usarlo** : carichi di lavoro sensibili alla latenza come chat in tempo reale, completamento automatico o assistenti di codifica interattivi.

**Alias** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO

Assegna un punteggio a ciascun candidato in base al grado di soddisfazione della politica SLO configurata:

| Fattore                | Peso | Formula                                            |
| ---------------------- | ---- | -------------------------------------------------- |
| Punteggio di latenza   | 35%  | `threshold / max(value, ε)`                        |
| Punteggio di errore    | 35%  | `threshold / max(value, ε)`                        |
| Punteggio sulla salute | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)  |
| Punteggio di costo     | 10%  | `threshold / max(value, ε)` o normalizzato inverso |
| Punteggio di stabilità | 5%   | latenza normalizzata inversa stddev                |

Quando `hardConstraints: true`, i candidati vengono ordinati principalmente per** punteggio di violazione** (di quanto superano qualsiasi SLO), quindi per punteggio composito. Altrimenti è solo il punteggio composito.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**campi SLA** (impostato nella configurazione combinata):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Quando usarlo** : carichi di lavoro di produzione con latenza, tasso di errore o budget di costo rigorosi.

**Alias** : `sla-aware`, `sla`

---

#### 5. `lkgp` — l'ultimo buon fornitore conosciuto per primo

Prova il** ultimo buon fornitore conosciuto** (se impostato) prima, poi torna alla strategia `rules`. Utile per la persistenza della sessione — lo stesso provider gestisce le richieste di follow-up in una conversazione.

Quando il prezzo ha il peso maggiore (il pacchetto `cost-saver` o i pesi personalizzati che fanno lo stesso), assegna un punteggio ai modelli di quel fornitore e sceglie quello migliore. La velocità conta solo quando ciascuno di questi modelli ha una latenza misurata. Una conversazione rimane sul suo modello attuale a meno che un’altra non vinca chiaramente. Con qualsiasi altro peso, sceglie il primo modello nel pool.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Quando usarlo** : conversazioni a più turni in cui si desidera che lo stesso provider gestisca le richieste di follow-up (ad esempio, per la memorizzazione nella cache, la continuità del contesto o la coerenza dei prezzi).

**Alias** : `lkgp` (nessun alias)

---

#### 6. `nadir` — scelta del modello con riconoscimento del prompt tramite Nadir

Ogni strategia di cui sopra classifica i candidati in base alla propria telemetria; nessuno di loro legge la richiesta. `nadir` invia l'ultimo turno dell'utente più gli ID del modello del pool alla decisione di [Nadir](https://getnadir.com) API (`POST /v1/bucket`) e instrada al modello che Nadir seleziona da quel menu (`simple` → il modello più economico, `complex` → quello di frontiera). La connessione che serve quel modello viene ancora scelta da `rules`, quindi quota, salute e costi continuano a decidere quale account.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` e `OMNIROUTE_NADIR_BASE_URL` sono fallback env per le due stringhe. `baseUrl` è necessario solo per un Nadir self-hosted (è tollerato uno `/v1` finale). Le chiamate senza chiave arrivano al livello anonimo di Nadir, che ha una velocità limitata per IP. Con una chiave ( [creane una](https://app.getnadir.com/dashboard/api-keys) ), ogni decisione viene registrata sulla dashboard Nadir e conta come una richiesta Nadir: le prime 50 al mese sono gratuite, poi ciascuna preleva una commissione per richiesta da un saldo prepagato ( [prezzo corrente](https://getnadir.com/pricing) ). Con un saldo vuoto Nadir risponde HTTP 402, la riga di registro riporta il motivo `balance_empty` e la combo percorre con `rules` finché non si ricarica. Configurazione e verifica complete: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Cosa lascia la scatola: il testo dell'ultimo messaggio dell'utente (primi 16k caratteri), gli ID del modello candidato e un tag del canale `source: "omniroute"`. Nessun prompt di sistema, cronologia, strumenti o intestazioni.

Il comportamento di errore è fail-open: un timeout (default 2000 ms), uno non-2xx, un host irraggiungibile, una risposta non valida o una selezione esterna al pool si risolve nella decisione `rules` e il motivo ha il prefisso `NadirStrategy: fallback (…)`. Dopo una chiamata fallita la strategia salta la rete per 30 s, quindi un'interruzione costa un timeout ogni 30 s anziché uno per richiesta; dopo un 401, 402 o 403 (chiave errata o saldo vuoto) attende 5 minuti. Gli eventi di routing riportano `strategy: "nadir"` solo quando Nadir ha effettivamente effettuato la scelta.

**Quando usarlo** : traffico a difficoltà mista su un pool che abbraccia livelli di modello (un modello piccolo, medio e di frontiera), dove sempre-frontiera è il costo che si desidera ridurre.

**Alias** : `nadir` (nessun alias)

---

#### 7. Il decisore collegabile `decision` — sceglie il modello

`decision` chiede a** decisore** quale modello nel pool si adatta alla richiesta, quindi restringe il pool a quel modello e consente `rules` di scegliere la connessione (quota, salute e costi scelgono comunque l'account). Il decisore è impostato nel blocco decisionale della combo — `config.decision` quando le manopole del router si trovano nella parte superiore di `config` (ciò che scrive il dashboard) o `config.auto.decision` accanto a `config.auto.routerStrategy`:

| `decider`     | Chi risponde                                                                                                        | Esigenze                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), modello predefinito `jev-latest`                 | una connessione `typesafe` o la chiave env           |
| `http`        | il tuo decisore su `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) o `"openai-chat"` (completamenti chat) | `baseUrl` + `model`; chiave facoltativa              |
| `combo-model` | uno dei vostri modelli di provider, chiamato in causa come il giudice della fusione                                 | `model` come `provider/model` (nessuna combinazione) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Campi (convalidati da uno schema rigoroso al momento del salvataggio e nuovamente al momento della richiesta):

- `decider` — `systemone`, `http` o `combo-model`.
- `model` — TypeSafe modello, il modello decisionale nel tuo URL o `provider/model` di una chiamata di modello combinato (fino a 200 caratteri).
- `baseUrl` — `http` solo: an `http(s)` URL fino a 500 caratteri, senza credenziali, query o frammento. Uno URL che punta a questo OmniRoute (loopback + `PORT`) viene rifiutato.
- `wire` — `http` solo: `systemone` (predefinito) o `openai-chat`.
- `connectionId` — la connessione memorizzata di cui viene utilizzata la chiave (solo all'interno delle connessioni consentite della chiave API chiamante). Senza di essa, `systemone` legge una connessione `typesafe` e ogni decisore di rete ricorre a `OMNIROUTE_DECISION_API_KEY`. Non esiste un campo `apiKey` : una chiave non viene mai memorizzata in una combo.
- `timeoutMs` — intero, 100–5000, predefinito 2000.
- `minConfidence` — 0–1; una risposta con minore confidenza ricade su `rules` (un decisore che riporta nessuna confidenza conta come 0).
- `descriptions` — fino a 50 voci (chiave fino a 300, testo fino a 1000 caratteri), digitate per ID modello o `provider/model`; le voci non impostate ricevono una descrizione della classificazione dei costi generata.

**Bandiera.** `COMBO_DECISION_ROUTER_ENABLED` (default `false`) blocca ogni decisore. Mentre è disattivato, una combo `decision` non legge credenziali, non effettua chiamate e instrada con `rules`; il registro dice `fallback (disabled)`. Una chiave memorizzata da sola non lo accende mai. Le combo senza blocco decisionale non sono influenzate affatto.

**Ciò che lascia la scatola.** Solo il testo dell'ultimo messaggio dell'utente (fino a 8000 caratteri; chat/Claude `messages` o Risposte `input`) e il menu degli ID modello con le relative descrizioni. Mai il prompt del sistema, le risposte `instructions`, gli strumenti, la cronologia, le intestazioni o i dati dell'account. Le chiamate di rete passano attraverso la guardia in uscita del provider senza tentativi, senza reindirizzamenti e con un limite di risposta di 64 KB. La chiamata `combo-model` non è in streaming, non richiede strumenti, `temperature: 0`, con un budget di 256 token; una decisione avviata all'interno di una chiamata decisionale viene rifiutata.

**Comportamento fallimentare** è fail-open: qualsiasi errore si risolve nella decisione `rules` e il motivo si legge `decision(<decider>): fallback (<reason>)`, con `<reason>` uno tra `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` o `no_user_text`. Dopo un timeout, un errore HTTP o un errore di rete, l'endpoint viene saltato per 30 s. Una scelta di successo legge `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Nessuno URL, chiave, prompt o corpo upstream raggiunge il log.

Il combo builder mostra questi campi quando la strategia del router è `decision`, con le descrizioni generate come segnaposto e un** Decisione di prova** pulsante che chiama `POST /api/combos/decision-preview` una volta con le impostazioni non salvate (stesso flag).

**Quando usarlo** : traffico a difficoltà mista in cui desideri che il livello venga selezionato per richiesta da un classificatore scelto, non specificamente da Nadir.

**Alias** : `decision` (nessun alias)

---

### Strategie di router personalizzate

Puoi registrare la tua implementazione `RouterStrategy` tramite API pubblico:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Quindi usalo:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Guida alla scelta della strategia del router

| Caso d'uso                   | Strategia   | Motivo                                             |
| ---------------------------- | ----------- | -------------------------------------------------- |
| Carico di lavoro equilibrato | `rules`     | — predefinito considera tutti i fattori            |
| Ridurre al minimo i costi    | `cost`      | Scegli sempre il più economico                     |
| Minimizza la latenza         | `latency`   | Sceglie il fornitore affidabile più veloce         |
| SLOs rigoroso                | `sla-aware` | Filtri per soglie p95/error/cost                   |
| Chat a più turni             | `lkgp`      | Appiccicosità della sessione                       |
| Difficoltà mista             | `nadir`     | Seleziona il livello del modello in base al prompt |
| Proprio classificatore       | `decision`  | Chi decide sceglie il modello                      |

Campi compatibili con SLA:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Idoneità per le attività

Oltre 30 modelli valutati in 6 tipi di attività (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Supporta pattern con caratteri jolly (ad esempio, `*-coder` → punteggio elevato per il coding).

## Riepilogo delle varianti automatiche

`AutoVariant` in `autoPrefix.ts` dichiara** 7 valori** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together con `auto` nudo (gestito da `parseAutoPrefix()` come `variant: undefined`) e i due livelli piatti sovrapposti `auto/subscription` e `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` in `builtinCatalog.ts`), ci sono** 10 modello piatto IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Oltre a ciò, vengono risolte anche le composizioni `auto/<category>[:<tier>]` e [`auto/<family>[:<tier>]`](#model-families-and-tiers) e gli alias `auto/best-*` / `auto/pro-*` in `builtinCatalog.ts`.

## Come si integrano i livelli in Auto-Combo

La funzione di punteggio a 16 fattori (`open-sse/services/autoCombo/scoring.ts`) considera l'appartenenza a un livello come due segnali: `tierPriority` (0.0476) e `tierAffinity` (0.0476). Consulta la [tabella canonica dei fattori di punteggio](#how-it-works-persisted-auto-combos) sopra per l'insieme completo di `DEFAULT_WEIGHTS`: le sostituzioni specifiche per pacchetto (ship-fast/cost-saver/quality-first/
offline-friendly) sono elencate nella tabella "Profili di peso per pacchetto".

Il livello da solo **non** impone che il Livello 1 venga prima: se la latenza del Livello 1 è elevata o il rapporto costo-qualità non è ottimale, prevale il Livello 2. Per imporre l'ordinamento per livello, usa la strategia di combinazione `priority` e disponi i provider in base al livello.

Per favorire nettamente il Livello 1 (abbonamento), aumenta il peso di `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Consulta [`docs/guides/TIERS.md`](../guides/TIERS.md) per le definizioni dei livelli e la classificazione dei provider.

## Test e copertura

### Matrice deterministica della decisione di routing (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` dimostra il routing** decisione** delle strategie pubbliche che copre end-to-end attraverso la vera pipeline combinata con un upstream deriso. La copertura include:

- 18 delle 22 strategie `ROUTING_STRATEGY_VALUES` pubbliche (ordinate, ponderate, di costo, di contesto, di fusione,…); `quota-weighted`, `cache-optimized`, `pipeline` e `jev` non vengono esercitati dalla matrice e si basano sui propri test unitari.
- `quota-share` (interno) end-to-end: equità DRR + deprioritizzazione della saturazione tramite la cucitura `selectQuotaShareTarget` reale (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` copertura di trasferimento universale su ogni conteggio di target.

Questa suite viene eseguita in CI (lavoro `test:integration` ) con `--test-concurrency=1` e `--test-force-exit`, quindi è deterministica e non richiede credenziali live.

### Fumo vivo recintato (NOT in CI — fornitori reali)

| Comando                                | Cosa fa                                                                                  |
| :------------------------------------- | :--------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Routing reale in-process con `RUN_COMBO_LIVE=1`; scatta istantanee dal vivo OmniRoute DB |
| `npm run test:combo:live:vps`          | chiamate HTTP contro un server OmniRoute live (imposta `COMBO_LIVE_BASE_URL`)            |
| `npm run test:combo:live:vps:failover` | Lo stesso, con scenari di failover deliberati                                            |

Questi test del fumo esercitano il percorso del cavo reale (complemento → provider → combinato). Sono intenzionalmente esclusi da CI perché richiedono credenziali live e accesso VPS.

---

## File

| File                                                      | Scopo                                                                                                                                            |
| :-------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | Funzione di punteggio a 16 fattori, `DEFAULT_WEIGHTS`, norma del pool                                                                            |
| `open-sse/services/autoCombo/taskFitness.ts`              | Ricerca del fitness delle attività del modello ×                                                                                                 |
| `open-sse/services/autoCombo/engine.ts`                   | Logica di selezione, bandito, limite di budget                                                                                                   |
| `open-sse/services/autoCombo/selfHealing.ts`              | Esclusione, sonde, modalità incidente                                                                                                            |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 profili di peso (spedizione veloce, risparmio sui costi, qualità al primo posto, offline-friendly, affidabilità al primo posto, modalità caos) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Parser del prefisso `auto/` + 6 varianti                                                                                                         |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Crea `AutoComboConfig` in memoria da connessioni live                                                                                            |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Hook di prova per il registro del provider fittizio                                                                                              |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategie)                                                                                                         |
| `src/sse/handlers/chat.ts`                                | Integrazione: cortocircuito del prefisso automatico                                                                                              |
