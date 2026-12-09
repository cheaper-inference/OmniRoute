# Resilience Guide (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute ha tre meccanismi di resilienza distinti ma correlati. Ognuno ha una portata e uno scopo diversi. Mantienili separati durante il debug del comportamento del routing.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Fonte: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Precedenza ambiente/dashboard per l'attivazione/disattivazione della resilienza.** La resilienza opt-in attiva/disattiva il seeding dall'ambiente — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — fornisce solo _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Un valore booleano persiste in `resilienceSettings` (Dashboard →** Impostazioni → Resilienza** / `PATCH /api/resilience`, memorizzato in `key_value`) vince sul valore env: la normalizzazione (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) mantiene il booleano memorizzato ogni volta che ne esiste uno. L'impostazione di tale env var su `true` su una distribuzione in cui il dashboard ha già salvato `false` pertanto non cambia nulla — attiva l'interruttore** Impostazioni → Resilienza** (o cancellare il campo memorizzato).

## 1. Interruttore automatico del fornitore

**Ambito:** intero fornitore (ad esempio, `glm`, `openai`, `anthropic`).

**Scopo:** interrompere l'invio di traffico a un provider che fallisce ripetutamente a livello upstream/service.

**Attuazione:**

- Classe principale: `src/shared/utils/circuitBreaker.ts`
- Cablaggio: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stato API: `GET /api/monitoring/health`
- Ripristina API: `POST /api/resilience/reset`
- Involucri: `open-sse/services/accountFallback.ts`
- tabella DB : `domain_circuit_breakers`

**Stati:**

- `CLOSED` — traffico normale consentito
- Il traffico `DEGRADED` — è ancora consentito, ma vengono monitorati gli errori elevati del provider; ritorna a `CLOSED` in caso di sufficienti successi, in caso di test di connessione valido o dopo la sospensione `OPEN` più lunga per l'ultimo tipo di errore (il suo valore `cooldownByKind`, altrimenti `resetTimeout`, × `maxBackoffMultiplier`, almeno un tempo di recupero) senza un nuovo errore
- fornitore `OPEN` — temporaneamente bloccato; il routing combinato lo salta
- `HALF_OPEN` — timeout ripristino scaduto; richiesta sonda consentita

**Impostazioni predefinite configurabili (`open-sse/config/constants.ts`, esposte nella dashboard → Impostazioni → Resilienza):**

| Classe     | Degradato a  | Apre alle     | Reimposta il timeout |
| ---------- | ------------ | ------------- | -------------------- |
| OAuth      | 5 fallimenti | 8 fallimenti  | Anni '60             |
| Chiave API | 7 fallimenti | 12 fallimenti | '30                  |

`degradationThreshold` controlla quando un provider inserisce `DEGRADED`; `failureThreshold` controlla quando si apre e viene saltato. `PROVIDER_PROFILES.local` (2 guasti/15 s) è definito in `open-sse/config/constants.ts` but** non ancora cablato** : `getProviderCategory()` restituisce solo `oauth` o `apikey`, quindi i provider locali utilizzano il profilo OAuth o chiave API.

**Codici di viaggio:** solo stati a livello di fornitore `[408, 500, 502, 503, 504]`. Esegui NOT trip per errori a livello di account (la maggior parte 401/403/429 — appartengono al raffreddamento o al blocco).

**Recupero pigro:** quando `OPEN` scade, `getStatus()`, `canExecute()`, `getRetryAfterMs()` aggiornano lo stato in `HALF_OPEN`. Le stesse letture (e il successivo fallimento) decadono `DEGRADED` obsoleto in `CLOSED`. Non è necessario alcun timer in background.

---

### Attivazione del raffreddamento globale del fornitore (window gate)

Un quarto,** opt-in** livello (`PROVIDER_COOLDOWN_ENABLED`, predefinito** spento** ) mantiene una memoria di richieste incrociate di provider in errore in `open-sse/services/providerCooldownTracker.ts`, consultata dalla risoluzione di destinazione della combo in modo che le richieste combinate consecutive smettano di ripercorrere un provider che ha appena fallito. Le voci a livello di provider rispettano il window gate `PROVIDER_PROFILES` :

| Profilo | viaggi dopo (`providerFailureThreshold`) | dentro (`providerFailureWindowMs`) | si raffredda per (`providerCooldownMs`) |
| ------- | ---------------------------------------: | ---------------------------------: | --------------------------------------: |
| OAuth   |                                     `10` |                            `15min` |                                  `5min` |
| API     |                                     `15` |                            `30min` |                                 `10min` |

Al di sotto della soglia si trova il fornitore** non** considerato raffreddamento; un successo cancella la finestra. Le voci a livello di connessione (`provider:connectionId`) mantengono invece il backoff esponenziale `minRetryCooldownMs → maxRetryCooldownMs`. Sostituisce: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Guardia di regressione: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Raffreddamento della connessione

**Ambito:** fornitore unico connection/account/key.

**Scopo:** salta una chiave errata mentre le altre connessioni per lo stesso provider continuano a funzionare.

**Attuazione:**

- Segna non disponibile: `src/sse/services/auth.ts::markAccountUnavailable()`
- Selezione: `getProviderCredentials*` nello stesso file
- Calcolo del tempo di recupero: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Impostazioni: `src/lib/resilience/settings.ts`

**Campi per connessione:**

- `rateLimitedUntil` — timestamp fino alla scadenza del tempo di recupero
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — contatore di backoff esponenziale

**Tempi di recupero predefiniti:**

- OAuth base: 5s
- Base chiave API: 3 secondi
- Chiave API 429: preferisce il testo di ripristino upstream `Retry-After`/reset headers/parseable
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Ritardo tentativi per provider.** La pagina dei dettagli del fornitore ha un file** Riprova ritardata** selezionare (Auto, da 15 secondi a 1 ora). Salva `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, fino a `PATCH /api/resilience`). Quando un errore di limite di velocità non contiene alcun suggerimento per il nuovo tentativo upstream, tale valore sostituisce il backoff ridimensionato per il provider e reimposta `backoffLevel` su 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Precedenza per un errore con velocità limitata, prima il più alto: suggerimento per i nuovi tentativi upstream, quindi per connessione `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, quindi il ritardo per i nuovi tentativi per provider, quindi env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, quindi il backoff ridimensionato. Rimuove automaticamente il campo. Interessa solo il motivo del limite di velocità, mai gli stati terminali.

**Massimale `Retry-After` interno per fornitore.** Un `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` opzionale (numero intero, 1–2592000, `PATCH /api/resilience`, vuoto per impostazione predefinita) delimita un'attesa interna NEW che proviene dall'intestazione `Retry-After` upstream: il tempo di recupero connection/model in `checkFallbackError()`, l'attesa interna letta dai percorsi di errore di streaming e non streaming (`internalRetryAfterMs`), la pausa di integrità della chiave e il tempo di recupero della rotazione Codex. Si risolve nel profilo effettivo come `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Regole:

- Vengono limitate solo le attese create dopo il salvataggio dell'impostazione; i tempi di recupero già memorizzati scadono all'ora originale.
- Con il tetto impostato, `Retry-After` viene letto rigorosamente: secondi interi positivi o una data futura HTTP. `60junk`, `-1`, `0`, `1.5` e le date scadute vengono scartate e uno `X-RateLimit-Reset` valido si applica ancora con la sua durata originale (non viene mai limitato).
- I tempi di recupero espliciti delle regole, i percorsi delle quote giornaliere (TPD), settimanali e di sessione, i suggerimenti body/`RetryInfo` e la riaffermazione del gateway sintetico mantengono le proprie scadenze.
- Lo `Retry-After` restituito ai client non è limitato da questa impostazione, con o senza valore, sia negli errori di streaming che in quelli non di streaming: rimane come lo ha inviato l'upstream, soggetto solo a `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Un provider senza valore mantiene esattamente il comportamento precedente. Non è presente alcun flag di funzionalità.

**Guardia-mandria antituono:** impedisce agli errori simultanei di prolungare eccessivamente il tempo di recupero o di raddoppiare l'incremento `backoffLevel`.

**I 429 con limite di concorrenza non scalano la scala di backoff.** Uno `429` il cui corpo segnala un limite di concorrenza ("troppe richieste simultanee", "limite di concorrenza", "limite di richieste parallele", GLM `并发数过高`) significa che l'account è integro ma occupato. `checkFallbackError()` restituisce il motivo `concurrency_limited`: esegui il failover alla connessione successiva adesso, raffredda questa per un `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) fisso o il suggerimento per il nuovo tentativo upstream, mantieni `backoffLevel` invariato e imposta `skipProviderBreaker`. Un ente di quote esplicito vince comunque, quindi un ente che corrisponde anche a un modello di quote rimane un verdetto di quota. Rilevazione: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; verdetto: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` ( `FailureKind` dell'interruttore) è invariato e si legge ancora `rate_limit` per questi corpi.

**Le bancarelle di contenuti in streaming non raffreddano l'account.** Quando il watchdog dello stallo del contenuto (`open-sse/utils/streamHandler.ts`) si arrende su un flusso che non ha inviato alcun output del modello in tempo, `markAccountUnavailable()` registra l'errore sulla connessione ma non imposta alcun cooldown: lo stallo appartiene a quella richiesta, molto spesso un lungo giro di ragionamento senza ancora alcun output. Gli operatori possono riattivarsi con `resilienceSettings.streamStallCooldown.enabled` ( `false` predefinito).

**Segnale di latenza di attivazione per la selezione dell'account `p2c`.** Ogni tentativo inviato registra il tempo necessario per raggiungere il primo byte e il risultato per connessione (e per modello + per connessione) in una finestra mobile in memoria: gli ultimi 20 campioni entro 15 minuti (`open-sse/services/connectionLatencyTracker.ts`, registrato da `safeLogEvents()` in `src/sse/handlers/chatHelpers.ts`). Quando `resilienceSettings.p2cLatency.weight` è superiore `0` (intervallo 0-20, `0` = disattivato per impostazione predefinita), `compareP2CConnections()` in `src/sse/services/auth.ts` aggiunge punti `weight` a ciascun candidato della coppia. Metà di questo deriva dalla latenza come rapporto con il candidato più veloce (due volte più lento prende l'intera metà) e metà dal tasso di errore di rotazione. Il termine si applica solo quando entrambi i candidati hanno almeno 3 campioni, quindi i nuovi account non vengono penalizzati e il suo tetto rimane al di sotto delle sanzioni per quota bloccata e quota esaurita. Non aggiunge alcun circuito proprio: gli account in errore vengono comunque gestiti dai livelli di raffreddamento, blocco e interruzione. Impostalo con `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`.

**I frame di ragionamento riavviano il budget di stallo dei contenuti.** Un modello di ragionamento può pensare per minuti prima del suo primo token visibile: Claude trasmette frame `thinking_delta` il cui testo pensante può essere vuoto e Responses API trasmette un elemento di ragionamento dopo l'altro. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) riconosce questi frame e il watchdog riavvia il proprio budget su ciascuno di essi invece di annullare il turno. Non sono ancora output del modello, quindi un turno che termina solo con il ragionamento viene comunque segnalato come vuoto, e un turno che interrompe il ragionamento e invia solo battiti cardiaci fa comunque scattare il watchdog.

I frame `reasoningContentEvent` binari di Kiro con una firma non vuota preservano questa attività di ragionamento attraverso l'esecutore come un delta `reasoning_content` vuoto. La firma non viene inoltrata. Metadati, frame incompleti e firme vuote non riavviano il budget dei contenuti; si applicano ancora il timeout del flusso attivo indipendente e l'annullamento del client (`open-sse/executors/kiro/reasoning.ts`).

**Stati terminali (raffreddamenti NOT ):**

- `banned` — impostato dal rilevamento di parole chiave vietate/esclusione di account (vedere [BAN_DETECTION](../security/BAN_DETECTION.md) ). I rifiuti per richiesta upstream (`request_rejected`, ad esempio Anthropic OAuth 403 "Richiesta non consentita") non lo impostano mai: vengono conteggiati per connessione e modello e mettono quel modello fuori rotazione con un tempo di recupero crescente limitato a `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), o raffreddano la connessione quando non è noto alcun modello — `open-sse/services/requestRejectedStreak.ts`
- `expired` (transizioni al terminale dopo tentativi limitati — `EXPIRED_RETRY_MAX = 3` con backoff esponenziale — in modo che gli errori transitori OAuth possano autoripararsi prima che l'account venga disattivato permanentemente)
- `credits_exhausted`

Questi persistono finché le credenziali non cambiano o un operatore non le reimposta. Non sovrascrivere gli stati terminali con uno stato di raffreddamento temporaneo.

**Recupero pigro:** una volta trascorso `rateLimitedUntil`, la connessione diventa nuovamente idonea. In caso di utilizzo riuscito, `clearAccountError()` cancella tutti i campi di errore.

### Muro di utilizzo Claude OAuth : ripristino del limite di sessione + della corsia con priorità inferiore

**Ambito:** una connessione in abbonamento Claude (OAuth). Entrambe le caratteristiche lo sono** opt-in per connessione** (Modifica la connessione → Claude sezione → `lowPriorityMode` / `autoLimitReset` in `providerSpecificData`, entrambi disattivati per impostazione predefinita) e rispecchia i comandi `/low-priority` e `/limit-reset` di Claude Code (contratto cablato catturato da Claude Code 2.1.263).

**Attuazione:**

- Classificazione della risposta + della macchina a stati: `open-sse/services/claudeLowPriority.ts`
- Reimposta il client status/claim : `open-sse/services/claudeLimitReset.ts`
- Hook dell'esecutore (iniezione di intestazione + nuovo tentativo nello stesso account): `open-sse/executors/base.ts::execute()`
- Persistenza di attivazione: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Grilletto:** il muro di utilizzo di 5 ore — a `429` le cui intestazioni riportano `anthropic-ratelimit-unified-status: rejected` e, quando l'account è idoneo, `anthropic-ratelimit-unified-slow-offer: treatment`. Nulla viene inviato prima di quel primo muro 429; un burst 429 senza intestazioni unificate segue il normale percorso di recupero.

**Corsia con priorità inferiore** (`lowPriorityMode`):

- Sul muro 429 l'esecutore accetta l'offerta e ritenta immediatamente l'offerta** Stesso** conto con `anthropic-usage-limit: slow`; la corsia rimane attiva fino all'annunciato `anthropic-ratelimit-unified-reset` (+ 60s Grace) e ogni richiesta in quella finestra porta l'intestazione. Il 429 intercettato non raggiunge mai `handleChatCore`, quindi la connessione lo è** non** messo in cooldown e non viene ruotato.
- `anthropic-ratelimit-unified-slow-status` sulle risposte successive: `active` / `not_needed` mantieni la corsia; `slot_busy` (429) o `529` attendono `anthropic-ratelimit-unified-slow-retry-after` del server (default 20s, clamp 5–600s, ± 30% jitter) e riprova, limitato da `anthropic-ratelimit-unified-slow-max-wait` (default 20 min, clamp 1 min–6 h) — oltre questo termine la corsia termina e un raffreddamento di 10 minuti blocca la riaccettazione. L'attesa è inoltre limitata da ciò che resta del timeout di avvio upstream della richiesta (`resolveFetchStartTimeout`, 10 min per impostazione predefinita) meno un margine di 5 s: senza tale limite, il max-wait predefinito di 20 minuti sopravviverebbe alla richiesta e il sonno verrebbe interrotto a metà dell'attesa, emergendo uno `TimeoutError` invece del grazioso `max_wait` end + cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, un rollover della finestra 5h o `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (che termina come `extra_usage` su qualsiasi stato, poiché l'eccedenza pagata ora copre il muro) termina la corsia; la risposta passa quindi al normale percorso di recupero. `budget_exhausted` viene ricordato fino all'annunciato ripristino del budget (≤ 8 giorni).
- Il controllo del muro viene eseguito dopo i 400 tentativi intra-tentativi guidati dall'esecutore (modifica del contesto, morsetti thinking/effort, apprendimento automatico dei parametri), quindi un muro 429 che emerge solo su uno di questi tentativi viene comunque intercettato invece di raggiungere il percorso di recupero.
- Lo stato è in memoria per connessione (un riavvio costa un muro aggiuntivo 429 per riaccettare).

**Reimpostazione del limite di sessione** (`autoLimitReset`, provato prima della corsia quando entrambi sono accesi):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` blocco; quando `arm: "reset"` e `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` con `{ "program": "juniper_tide" }` (organizzazione UUID da `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → la richiesta viene ritentata a piena velocità (nessuna intestazione lenta). `already_used` / `not_offered` memoise `next_available_at` (predefinito una settimana); qualsiasi errore viene ritardato di 15 minuti. Il ripristino avviene una volta alla settimana e conta comunque ai fini del limite settimanale.

Guardie di regressione: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Applica automaticamente i ripristini bancari

**Ambito:** Connessioni di abbonamento Codex e Claude (OAuth).** Accettazione** : l'impostazione `bankedResetAutoApply` è disattivata e in modalità `dry-run` per impostazione predefinita (Impostazioni → AI → Applica automaticamente i ripristini bancari).

**Scopo:** spendere autonomamente i ripristini accumulati quando un account raggiunge un limite di utilizzo, invece di attendere che un operatore prema "Riscatta" nella pagina Limiti del fornitore.

| Tipo di credito (`creditTypes`) | Ciò che è redento                                                | Dove corre                                                                                        |
| ------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `codexCredits`                  | Codex reimposta i crediti                                        | lavoro in background, ogni 60 s                                                                   |
| `claudeCredits`                 | Sovvenzioni bancarie Claude (crediti `GRANT` )                   | lavoro in background, ogni 60 s                                                                   |
| `claudeSessionReset`            | Claude reimpostazione del limite di sessione settimanale (sopra) | percorso della richiesta, attraverso la stessa policy dell'attivazione/disattivazione per account |

**Attuazione:**

- Decisione pura (una serie di regole per entrambi i percorsi): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Lavoro in background: `src/lib/services/bankedResetAutoApply.ts` (avviato in `src/instrumentation-node.ts`)
- Claude gate del percorso della richiesta: `src/lib/usage/claudeSessionResetPolicy.ts`, registrato tramite `setClaudeLimitResetPolicy()` in `open-sse/services/claudeLimitReset.ts`
- Storia, limiti e webhook: `src/lib/usage/bankedResetAudit.ts`
- Cronologia API: `GET /api/settings/banked-reset-auto/history?limit=50` (autenticazione di gestione)

**Ordine di decisione** (la prima regola fallita è il motivo registrato):

1. Funzionalità disattivata, tipo di credito disattivato o account fuori ambito (`accountScope` `all` / `selected` più la mappa `connections` per account).
2. Al di fuori del programma UTC opzionale (`startHourUtc` > `endHourUtc` supera la mezzanotte).
3. Limiti massimi nelle ultime 24 ore: `maxPerAccountPerDay` (1), `maxPerDay` (3) e `minSpacingMinutes` (30) tra due riscatti qualsiasi.
4. Trigger: una finestra `session` o `weekly` murata (leggi da `getQuotaWindowStatus().reachedThreshold`, non `isAccountQuotaExhausted()`, che riporta solo un account con ogni finestra spesa), o un credito con scadenza entro `expiringCreditHours` (24) su un account che ha utilizzato almeno `expiringCreditMinUsedPercent` (50).
5. Protezione a ripristino naturale: salta quando la finestra murata di 5 ore si ripristina entro `sessionResetGuardMinutes` (90) o la finestra settimanale murata entro `weeklyResetGuardHours` (12).
6. Piano settimanale: salta un ripristino di 5 ore quando il rimanente settimanale è inferiore `weeklyFloorPercent` (10).
7. Modalità `last-resort` : salta mentre un altro account nell'ambito dello stesso provider ha almeno `poolHeadroomPercent` (10) rimasto in entrambe le finestre. I trigger del credito in scadenza ignorano questo problema.
8. `dry-run` registra una riga e non riscatta nulla; `last-resort` e `eager` riscattano.

I dati sulla quota mancanti non sbloccano mai un riscatto: un tempo di ripristino sconosciuto o un utilizzo settimanale saltano.

**Ripristino della sessione Claude :** con la funzione disattivata o `claudeSessionReset` disattivato, l'interruttore `autoLimitReset` per account decide esattamente come prima. Con entrambi attivi, la funzione sostituisce le opzioni per account: un account nell'ambito può richiedere solo quando la politica lo consente e in modalità `dry-run` non viene effettuata alcuna richiesta.

**Sicurezza:** il lavoro riscatta al massimo un credito per tick, decide prima di elencare i crediti (un account saltato non viene mai elencato), utilizza le chiavi di idempotenza `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` e annulla un account per 1 ora dopo un elenco o un riscatto fallito. Ogni decisione di riscatto, fallimento e prova viene scritta su `audit_log` (`action: "bankedReset.redeem"`, senza token o ID di credito); i tappi vengono contati da quelle righe, quindi sopravvivono ai riavvii. I riscatti riusciti attivano anche il webhook `provider.reset_redeemed`.

Guardie di regressione: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Affinità di sessione (#7274)

**Ambito:** una sessione client (intestazione `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) fissata a una connessione, per** Qualunque** fornitore.

**Scopo:** mantenere un agente multi-turno (codice Claude, aiutante, agenti personalizzati) sullo stesso account per tutte le richieste, riducendo la perdita di contesto tra account e i ripetuti 429 con avvio a freddo sui provider con stato della sessione per account.

**Attuazione:**

- risoluzione TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nuovi pin: `fill-first`, `priority` e `cost-optimized` aggiungono una nuova sessione al primo account idoneo in ordine di priorità (saltando gli account al limite di concorrenza), quindi le priorità inferiori rimangono solo di failover. Le altre strategie di account lo fissano all'account utilizzato meno di recente (`startsNewSessionsOnLru()`).
- Estrazione dell'intestazione (generica, qualsiasi fornitore): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tabella dei pin persistente: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Impostazione: `sessionAffinityTtlMs` ( TTL globale in ms, `0` disabilita) — `src/lib/db/settings.ts`. Rinominato dal solo Codex `codexSessionAffinityTtlMs` mediante migrazione `124_generic_session_affinity_ttl.sql`, che trasferisce qualsiasi Codex TTL precedentemente configurato come nuovo valore predefinito.

Prima di #7274, `resolveSessionAffinityTtlMs()` veniva salvato in `0` per ogni provider tranne `codex`, quindi l'impostazione TTL (e le intestazioni di sessione) non aveva alcun effetto altrove anche se il meccanismo di blocco e l'estrazione delle intestazioni erano già indipendenti dal provider. La correzione ha rimosso il reso anticipato; TTL ora si applica in modo uniforme a ogni provider una volta impostato a livello globale sopra `0`.

Le tre intestazioni di affinità di sessione non vengono mai inoltrate a monte. Gli esecutori — creano le proprie intestazioni a monte da zero anziché passare le intestazioni del client, quindi questo rimane solo un ID di correlazione interna.

### Locazioni esclusive di connessione per sessioni gestite

**Ambito:** uno HTTP client/session gestito attivo possiede una connessione OmniRoute idonea.

**Scopo:** fornire una proprietà di connessione esclusiva e duratura per i clienti che necessitano di un recinto di instradamento rigido tra le richieste. Ciò differisce dall'affinità di sessione, che è una preferenza di continuità morbida: un lease esclusivo persiste lo stato del ciclo di vita in SQLite, impone l'unicità globale del proprietario attivo e della connessione attiva e rifiuta una generazione obsoleta prima dell'invio del provider.

La funzionalità è l'attivazione per chiave API. Una chiave gestita deve avere l'ambito `lease:exclusive` e un elenco `allowedConnections` esplicito e non vuoto. Qualsiasi client HTTP può utilizzare l'endpoint del ciclo di vita; non è richiesto alcun nome client, agente utente, provider, metodo OAuth o modello. Il lease possiede una connessione, non un modello, quindi una modifica del modello mantiene l'associazione mentre la connessione rimane normalmente idonea. Le regole relative a modello normale, quota, integrità, tempo di recupero e lista consentita rimangono autorevoli e possono trasferire la stessa generazione a un'altra connessione idonea gratuita.

Il ciclo di vita è `POST /api/v1/session-leases` con azioni JSON `acquire`, `renew` e `release`. Le richieste di inferenza gestita presentano il valore `X-OmniRoute-Lease-Owner` opaco e `X-OmniRoute-Lease-Generation` esatto. Il proprietario utilizza `vlo_` seguito da 43 caratteri base64url; viene memorizzato solo il suo hash SHA-256. Ogni recinzione di spedizione finale vincola anche la chiave API autenticata ID e la connessione attiva ID. Le intestazioni di controllo del lease vengono rimosse dai log, dagli snapshot delle richieste conservate e dalle intestazioni dell'esecutore upstream.

Se il routing ordinario ha candidati gestiti idonei ma ogni candidato libero è occupato da un contratto di locazione attivo estero, OmniRoute restituisce HTTP `429`, il codice di capacità di locazione non disponibile, uno stato di attesa di capacità e uno `Retry-After` limitato derivato dalla prima scadenza rilevante. L'idoneità vuota ordinaria non è una contesa di lease e mantiene la semantica dell'errore di routing esistente.

I meccanismi correlati rimangono separati:

- L'occupazione della sessione OAuth è una distribuzione soft locale del processo per gli account OAuth.
- I semafori degli account concedono permessi di concorrenza delle richieste e terminano al completamento della richiesta.
- I lease di sessioni gestite esclusive rappresentano una proprietà durevole del ciclo di vita con un recinto di generazione.

---

## 3. Blocco del modello

**Ambito:** tripla provider + connessione + modello.

**Ambito della chiave in base allo stato:** lo stato che causa l'errore determina quale chiave scrive un blocco
(`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — un segnale di quota o autorizzazione — bloccano la **famiglia di quota**:
  per codex l'intero ambito `codex` / `spark` (ogni modello `gpt-5*` della
  connessione), per gli altri provider `getQuotaScopedModelForProvider()`.
- `404` blocca il modello senza modifiche (`getModelLockKey()` restringe `not_found`).
- Qualsiasi altro stato — errori di trasporto/server `5xx` e il `502` sintetizzato da OmniRoute
  per la convalida della qualità — blocca solo la tupla **esatta**
  provider/connessione/modello. Uno stream non valido su un modello non fornisce informazioni sulla quota dell'account;
  prima di questa regola, una risposta vuota su `codex/gpt-5.6-luna` rimuoveva ogni modello `gpt-5*`
  di quella connessione dal routing per 2–30 min (con escalation), mentre la quota rimaneva invariata.
- L'opzione `scope` esplicita del chiamante ha sempre la precedenza (Antigravity passa `"exact"`).

**Scopo:** evitare di disabilitare un'intera connessione quando non è disponibile o è soggetto a limitazioni di quota un solo modello.

**Esempi:**

- Provider con quota per modello che restituiscono 429
- Provider locali che restituiscono 404 per un modello mancante
- Errori di autorizzazione specifici del provider per modalità/modelli (ad es. modalità Grok)

**Implementazione:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Dashboard dei cooldown dei modelli (v3.8.0)

UI: Impostazioni → Cooldown dei modelli (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Elenca i blocchi attivi con: provider, connessione, modello, motivo, expiresAt. Gli operatori possono riabilitare manualmente un modello dalla scheda.

**API REST:**

- `GET /api/resilience/model-cooldowns` — elenca i blocchi attivi
- `DELETE /api/resilience/model-cooldowns` — riabilitazione manuale. Body: `{provider, connection, model}`. Auth: management.

### Gestore dei cooldown

UI: Monitoraggio → Gestore dei cooldown (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Una pagina per ogni connessione esclusa dal routing per un motivo transitorio, invece di
aprire la pagina di ogni provider. Elenca i cooldown delle connessioni, i blocchi dei modelli e gli
stati terminali, li cancella per connessione, per una selezione o per tutte le connessioni di un provider,
e modifica le regole dei cooldown più utilizzate: `streamStallCooldown.enabled` e il cooldown di base
`connectionCooldown` e il numero massimo di passaggi di backoff per le connessioni OAuth / con chiave API (salvati tramite
`PATCH /api/resilience`). Gli stati terminali (`banned`, `expired`, `credits_exhausted`) sono
elencati, ma non vengono mai cancellati qui.

La scheda **Regole dei cooldown degli errori** nella stessa pagina modifica le regole degli errori dell'operatore
(`settings.providerErrorRules`) e i valori predefiniti catch-all per provider
(`settings.providerErrorDefaults`) tramite `PATCH /api/settings` — vedere "Regole dichiarate
dall'operatore" nella §7 per informazioni sulla loro corrispondenza. Le durate sono Predefinita (nessun cooldown esplicito), 30 min,
1 h, 5 h, 24 h oppure un valore personalizzato da 1 a 43.200 minuti (30 giorni).

**API REST** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — connessioni con stato, cooldown rimanente,
  livello di backoff, ultimo tipo di errore e blocchi dei modelli (nessuna credenziale)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` oppure
  `{all: true, provider?}`; restituisce `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI delle impostazioni dei blocchi + recupero tramite decadimento dei successi (v3.8.23)

Il blocco del modello è passato da un comportamento sempre attivo e codificato staticamente a una funzionalità
completamente configurabile e attivabile, con una propria scheda delle impostazioni e un percorso di recupero automatico.

**Scheda delle impostazioni:** Impostazioni → Blocco del modello
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Questa è **distinta** dalla `ModelCooldownsCard` di sola lettura sopra (che
_si limita a elencare_ i blocchi attivi) — la nuova scheda _configura i parametri_. I valori predefiniti
risiedono in `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Impostazione            | Predefinito                      | Significato                                                                                     |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Interruttore principale — il blocco del modello è **disattivato per impostazione predefinita**. |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Stati upstream considerati errori con ambito del modello.                                       |
| `baseCooldownMs`        | `120_000` (120 s)                | Durata iniziale del blocco al primo errore.                                                     |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Limite del cooldown con escalation.                                                             |
| `maxBackoffSteps`       | `10`                             | Numero massimo di passaggi di escalation del backoff esponenziale.                              |
| `useExponentialBackoff` | `true`                           | Indica se errori ripetuti aumentano il cooldown in modo esponenziale.                           |

Le impostazioni vengono mantenute tramite il normale archivio delle impostazioni e convalidate tramite lo
schema delle impostazioni di resilienza; la scheda limita `baseCooldownMs`/`maxCooldownMs`
(con `maxCooldownMs ≥ baseCooldownMs`) e `maxBackoffSteps`.

**Recupero tramite decadimento dei successi:** il recupero **non** consiste esclusivamente nella scadenza del timer. Una
risposta corretta riduce progressivamente il conteggio degli errori del modello, così un modello che si è ripreso
durante la finestra smette di aumentare l'escalation (e viene sbloccato) prima della scadenza del timer. Su una destinazione combo corretta,
`open-sse/services/combo.ts` chiama `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), che **dimezza** il valore memorizzato di
`failureCount` (`Math.floor(failureCount / 2)`); quando raggiunge `0`, la voce del blocco viene eliminata interamente. Il corrispondente
`recordModelLockoutFailure()` incrementa il conteggio (e aumenta il cooldown) in caso di errori entro la finestra di escalation. Questo decadimento
dovuto al successo si aggiunge alla semplice scadenza del timer: uno dei due percorsi può riabilitare un modello.

**Stato:** i blocchi sono mantenuti **in memoria** (`Map` per processo) di
`ModelLockoutEntry`, indicizzati per `provider:connectionId:model`; i blocchi con ambito
esatto usano `provider:connectionId:exact:model`, e non vengono persistiti nel
DB — vengono persi al riavvio. Le _impostazioni_ vengono persistite; lo
_stato_ attivo dei blocchi è effimero.

---

## 4. Controllo della concorrenza delle quote di condivisione (v3.8.36)

Gli account di abbonamento (GLM, MiniMax, ecc.) spesso accettano solo ~ 1–3 richieste simultanee; il superamento di tale limite attiva 429 e tempi di recupero. Questo è acuto sotto** condivisione delle quote** (`qtSd/…`), in cui diverse chiavi API condividono un account upstream. Tre livelli impediscono che un account condiviso venga inondato.

### Limite di concorrenza per connessione (`max_concurrent`)

Ogni connessione del provider può dichiarare un tetto `max_concurrent` (`provider_connections.max_concurrent`, impostato nella connessione modale / API / DB). Lascialo vuoto per nessun limite. Questa è l'unica manopola che guida il livello di serializzazione sotto — impostandolo sulla concorrenza reale dell'account (ad esempio GLM ~ 1, MiniMax ~ 2).

### Limiti di concorrenza per modello (`modelConcurrency`)

Una connessione può inoltre dichiarare i limiti esatti di concorrenza per modello all'interno della sua mappa `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Impostalo nella connessione modale (** Il limite di velocità sostituisce → Limiti di concorrenza per modello** , uno `model=cap` per riga) o tramite `PATCH /api/providers/[id]` con la stessa forma JSON. Semantica chiave:

- **A livello di connessione e specifico del modello:** `maxConcurrent` rimane il soffitto condiviso a livello di connessione. Quando si applicano entrambi, entrambe le porte vengono acquisite atomicamente nella stessa porta composita (`global → provider → account → model`); il comportamento efficace è il limite applicabile più rigoroso.
- **Corrispondenza esatta modello-chiave:** la chiave è la stringa del modello passata all'esecutore dopo la risoluzione del routing — normalmente l'ID del modello upstream nudo (`glm-5`), non un alias `provider/model` lato client (`zai/glm-5` non corrisponde `glm-5`). I valori rappresentano i limiti massimi di richieste simultanee con numeri interi positivi.
- **Accodamento locale, nessuna scoperta:** le richieste in eccesso vengono accodate localmente con la semantica queue/timeout esistente (errori di ammissione `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` digitati). OmniRoute non scopre né deduce la politica a monte — applica i massimali esatti configurati dall'operatore. Un gate del modello saturo non disabilita mai il provider e non crea mai un blocco permanente del modello; il comportamento 429/cooldown/fallback a monte rimane il backstop dell'errore.
- **Ambito per connessione e per processo:** i limiti sono per connessione al database e mantenuti in memoria, quindi due connessioni che riutilizzano la stessa chiave API upstream non si coordinano tra loro.
- **Non configurato significa invariato:** omettere la mappa (o lasciare vuoto il campo del dashboard) non aggiunge alcun cancello al modello. Configurazione di esempio senza imporre alcun limite al provider universale:

```text
glm-5=1
glm-4.7=3
```

### Serializzazione delle richieste di quota-share

Quando un invio di quota-share prende di mira una connessione che dichiara un `max_concurrent` positivo, vengono inviate richieste simultanee** account** vengono serializzati tramite un semaforo per connessione (tasto `qsconn:<connectionId>`): richieste in eccesso** aspettare in coda** invece di inondare il conto. È** fail-open** — una coda saturata o un timeout procede senza uno slot anziché rifiutare mai una richiesta inviabile. Attiva** Impostazioni → Resilienza → Concorrenza di quota per connessione** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, attivo per impostazione predefinita). Senza `max_concurrent` cap il comportamento rimane invariato.

> Il gate di routing della quota-share (`selectQuotaShareTarget`, DRR + P2C) è esso stesso fail-open e _deprioritizza_ solo una connessione at-cap — con un pool a connessione singola che non può limitare in modo rigido, quindi questo semaforo è ciò che contiene effettivamente il flusso.

### Nuovo tentativo combinato con riconoscimento del tempo di recupero

Per ogni strategia combinata (se abilitata), una richiesta che cristallizzerebbe un 429 per un tempo di recupero temporaneo SHORT attende che finisca e rispedisce invece di restituire il 429 — questo copre le finestre TPM/RPM di classe Gemini (~ 60s retry-after) su combo multi-modello, ad esempio entrambi i target di una combo a 2 modelli che raggiungono un limite di velocità per modello. Delimitato da `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) in** Impostazioni → Resilienza** . Non attende mai i motivi `quota_exhausted` (bloccato fino a mezzanotte) o auth/not-found. Con `comboTimeoutMs` impostato non inizia un'attesa che non può terminare prima di quella scadenza (#18998): il combo risponde subito con la sua risposta da terminale invece che con uno `COMBO_TIMEOUT` 504.

Una combo può rinunciare con `config.comboCooldownWaitEnabled: false`. Solo `false` letterale disabilita queste attese combinate condivise (attese circuit-open/model-lock post-invio e pre-invio) e la relativa estensione del timeout del budget di attesa. Mancante o `true` preserva la politica globale; `true` non può abilitare l'attesa disabilitata a livello globale. Uno `targetTimeoutMs` esplicito vince comunque. Questa rinuncia non modifica l'attesa pre-invio separata del turn-pin del Codex nativo.

Lo stesso cancello copre il caso pre-dispatch (#16319): quando ogni bersaglio di una combo viene saltato prima che venga effettuato qualsiasi tentativo perché il suo modello si trova in un breve blocco transitorio, il percorso zero-tentativo attende il blocco sotto gli stessi limiti e riesegue, invece di rispondere a un `503 ALL_TARGETS_SKIPPED` senza suggerimento. Quando non è consentita alcuna attesa (tetto, tentativo o budget esauriti o funzionalità disattivata), la risposta del terminale viene aggiornata a `429 rate_limit_error` trasportando `retry_after` / `reset_at` dalla prima scadenza del blocco temporaneo; i blocchi quota, autenticazione e non trovato mantengono il 503 senza suggerimenti.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Controllo di ammissione della coda di richieste (v3.8.49 · issue #6593)

**Ambito**: la coda locale di rate-limit per provider+connessione (`open-sse/services/rateLimitManager.ts`,
supportata da Bottleneck), un livello al di sotto dei tre meccanismi precedenti.

**`maxWaitMs` delimita l'attesa in coda; `executionMaxWaitMs` delimita l'esecuzione.**
I due sono deliberatamente separati e nessuno dei due alimenta l'altro.

`resilienceSettings.requestQueue.maxWaitMs` è il **budget di attesa in coda**:
copre l'attesa di uno slot del provider e poi la permanenza nello stato QUEUED, e il suo timer viene
azzerato nel momento in cui il job lascia QUEUED e inizia l'esecuzione
(`rateLimitManager.ts`, `wrappedFn`). Una richiesta che lo supera non raggiunge mai
l'upstream. Valore predefinito 30000ms, fornito da `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
in `src/lib/resilience/settings.ts` e fissato da
`tests/unit/ratelimit-admission-control-6593.test.ts`, quindi una modifica a tale valore fa
diventare rosso quel test invece di lasciare silenziosamente obsoleto questo paragrafo.

`resilienceSettings.requestQueue.executionMaxWaitMs` è ciò che Bottleneck
riceve come `expiration` del job, il cui timer parte solo dopo il dispatch. È
una rete di sicurezza per gli executor privi di un proprio timeout upstream, e viene
portato al timeout di avvio del fetch dell'executor quando quest'ultimo è più lungo, in modo che
non possa interrompere una risposta in volo sana. Valore predefinito 600000ms (10 min).

Alimentare il budget della coda in `expiration` è ciò che in passato uccideva i gateway
non incrementali a metà del volo — che legittimamente restano in esecuzione per minuti prima dei primi byte —
ed è il motivo per cui un'expiration viene esposta come `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) mentre il budget della coda porta il
codice di timeout della coda. Si può sovrascrivere l'uno o l'altro tramite `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) o la dashboard
(**Impostazioni → Resilienza**). Entrambi sono limitati all'intervallo 1ms–24h durante la normalizzazione.

**Precedenza, per entrambi:** la variabile d'ambiente fornisce solo il _valore predefinito_. Un valore
persistito in `resilienceSettings.requestQueue` (dashboard / patch API, memorizzato
in `key_value`) ha la precedenza su di esso, e un
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` per connessione ha la precedenza su tutto. Impostare
la variabile d'ambiente su un deployment che ha già un valore persistito non cambia
quindi nulla — cancellare o aggiornare invece l'impostazione persistita.

La permanenza in coda è delimitata da `maxWaitMs`; il `maxQueueDepth` qui sotto delimita quanti
chiamanti possono essere in coda contemporaneamente.

**Retry dichiarati nel body: pacing vs lockout.** Un body 429 può indicare la propria attesa
(Gemini `RetryInfo.retryDelay`, testo "retry after Ns"), che
`updateFromResponseBody` legge. Un'attesa che rientra nel `maxWaitMs`
della connessione è pacing: il limiter svuota il suo reservoir per quel periodo e le chiamate in coda
vengono inviate quando si riempie. Un'attesa più lunga di `maxWaitMs` non è qualcosa che la
coda possa aspettare — Gemini risponde a una quota giornaliera esaurita con
`retryDelay: "86399s"`. Il `Retry-After` ritrasmesso sul 429 ricostruito (#16528)
fa già sì che il motore di fallback blocchi il modello per quella finestra, ma mettere in pausa
anche il limiter per essa bloccherebbe comunque qualsiasi chiamata che raggiunga la chiave in anticipo
(dopo un reset di resilienza, ad esempio) per l'intero `maxWaitMs`. Quando tale attesa proviene da un
dettaglio tipizzato di Google `RetryInfo`
(la provenienza `google_rpc_retry_info`) e il limiter della chiave è
già limitato al modello (vedi `getLimiterKey`), il 429 diventa invece un lockout del modello
su quella connessione (`lockModelForLongBodyRetry` in
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, limitato a 24h), e il
limiter viene lasciato non in pausa. La selezione dell'account salta in base a quel lock tramite
`isModelLocked()`, e lo stesso fa il gate pre-dispatch della combo per i target fissati
sulla connessione. Su antigravity, il cui limiter è per famiglia di quote, il lock è
sul modello esatto, come i suoi altri lock di quota. Anche il nome richiesto
dal cliente viene bloccato quando un alias lo ha risolto in quel modello, perché quei controlli usano
il nome richiesto; viene bloccato esattamente (`lockExactModel`), quindi un alias che
attraversa una famiglia di quote di antigravity o uno scope codex non blocca mai il proprio. Un
suggerimento in prosa, un `retryDelay` non tipizzato o un
limiter condiviso dall'intera connessione mantengono la pausa. Quando il limiter che il
percorso del 429 ha appena ricostruito va in pausa, un chiamante il cui tempo di coda rimanente termina
prima della pausa viene respinto immediatamente con il codice di timeout della coda
(`checkLimiterPause`) invece di attendere quel tempo; la fine registrata è
ancorata prima che il limiter venga costruito, dove Bottleneck avvia il suo orologio di
refresh, e qualsiasi modifica successiva al reservoir la dimentica. Coperto da
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` e
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — limite di ammissione opt-in (novità).** `resilienceSettings.requestQueue.maxQueueDepth`
delimita quante richieste possono restare in coda (non ancora inviate) per un singolo
provider+connessione alla volta. Quando la coda contiene già `maxQueueDepth`
richieste, una nuova richiesta viene respinta rapidamente con un errore tipizzato
`code: "RATE_LIMIT_QUEUE_FULL"` **prima** che raggiunga mai `limiter.schedule()`
— quindi il rifiuto è economico e avviene prima di qualsiasi lavoro a valle di
compressione del prompt / traduzione per quella richiesta. Valore predefinito `0` =
disabilitato, preservando il comportamento esistente di coda illimitata; limitato a 0–100000.
Sovrascrivibile tramite `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) o
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/patch API).

Il controllo di ammissione stesso è una funzione pura
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) così
è testabile a livello di unità senza un limiter Bottleneck reale.

> La RFC che ha aperto #6593 proponeva anche un flag
> `bypassCompressionOnRateLimit`. La pipeline `open-sse/services/compression/`
> di questo repository riguarda la compressione del prompt/contesto sulla
> richiesta LLM in uscita (`chatCore.ts`, intorno al blocco
> `resolveCompressionSettings`/`selectCompressionStrategy`), non la
> compressione della risposta HTTP sui corpi 429 sintetizzati — non esiste
> alcun percorso di codice corrispondente per un flag di bypass letterale.
> Inoltre, quel passaggio di compressione del prompt viene attualmente
> eseguito _prima_ di `withRateLimit()` nella pipeline delle richieste, quindi
> riordinarlo per saltarlo in caso di rifiuto per coda piena è una modifica
> separata e più ampia rispetto all'ambito di questo issue; è stata
> intenzionalmente **non** implementata qui ed è lasciata come follow-up nel
> caso in cui il risparmio di CPU valga il rischio del riordino.

### Rete di sicurezza per l'attivazione automatica del rate-limit e protezione della connessione (`rateLimitProtection`)

**Rete di sicurezza per l'attivazione automatica** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, default `true`):
Per impostazione predefinita, OmniRoute abilita automaticamente la protezione della coda di rate-limit per tutte le connessioni provider attive basate su chiave API (`getProviderCategory(provider) === "apikey"`). Ciò garantisce che le richieste in arrivo verso chiavi API upstream sensibili al rate-limit vengano accodate e limitate tramite Bottleneck anziché trasformarsi in raffiche di errori 429 upstream. La rete di sicurezza può essere sovrascritta tramite la variabile d'ambiente `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` la disattiva, `true`/`1`/`on` forza l'attivazione), che ha la precedenza sull'impostazione persistente della dashboard (**Impostazioni → Resilienza** / `PATCH /api/resilience`).

**Semantica del campo `rateLimitProtection` per connessione:**
La protezione rate-limit per connessione è tracciata tramite il campo booleano `rateLimitProtection` sulle connessioni provider (persistito come `rate_limit_protection` in SQLite):

- **Attivazione esplicita (`rateLimitProtection === true`)**: la protezione rate-limit è esplicitamente abilitata per questa connessione, indipendentemente dalla categoria del provider o dal fatto che la rete di sicurezza di attivazione automatica sia attiva.
- **Disattivazione esplicita (`rateLimitProtection === false`)**: disabilita la protezione esplicita, ma **non** esclude una connessione con chiave API attiva dalla rete di sicurezza globale di attivazione automatica. In `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` e `undefined` sono equivalenti: solo `rateLimitProtection === true` viene trattato come un override esplicito. Se `rateLimitProtection` è `false` (o non impostato), una connessione con chiave API attiva soddisfa comunque la condizione di attivazione automatica e rimane protetta dal rate-limit.
- **Nessuna esclusione per singola connessione**: un operatore non può attualmente esprimere "questa singola connessione con chiave API attiva deve funzionare senza la protezione della coda di rate-limit" mantenendo l'attivazione automatica attiva per le altre. Per eseguire le connessioni con chiave API completamente senza code di rate-limit, la rete di sicurezza deve essere disattivata globalmente (`RATE_LIMIT_AUTO_ENABLE=false` oppure `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Percorsi di scrittura supportati:**

- **`POST /api/rate-limits`**: il percorso di scrittura di gestione supportato per attivare/disattivare `rateLimitProtection` per una connessione (`{ connectionId: string, enabled: boolean }`). Chiamarlo con `enabled: true` attiva la protezione esplicita; chiamarlo con `enabled: false` rimuove la protezione esplicita (sebbene le connessioni con chiave API attive rimangano coperte dalla rete di sicurezza globale se l'attivazione automatica è attiva).
- **`PUT /api/providers/[id]`**: deliberatamente **non** accetta né modifica `rateLimitProtection` (#11278). L'aggiornamento dei metadati della connessione provider tramite `PUT /api/providers/[id]` non modificherà mai lo stato persistente della protezione rate-limit.

---

## 6. Watchdog del throughput del flusso lento (#9709)

La guardia `resilienceSettings.streamRecovery.throughputWatchdog` opzionale rileva un upstream che sta ancora inviando blocchi ma producendo un output dell'assistente inferiore alla velocità di output utile configurata. È deliberatamente distinto dal timeout di inattività: i battiti cardiaci e i metadati non ripristinano nessuno dei timer e non contano come progresso. È inoltre distinto dalla scadenza per i tentativi rigidi (#9153), che rimane un limite di sicurezza assoluto indipendentemente dalla qualità dell'output.

Il watchdog richiede un periodo di riscaldamento seguito da una finestra di scorrimento completa prima di poter interrompere. Conta i delta di testo provenienti dagli eventi di output API di completamenti e risposte della chat (un proxy di byte UTF-8 conservativo), ignora gli eventi di solo utilizzo e vuoti e sospende il giudizio mentre sono in corso gli eventi di chiamata allo strumento o di ragionamento. È disabilitato per impostazione predefinita e può essere abilitato con `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (quel valore env semina solo il — predefinito e vince il valore booleano `resilienceSettings.streamRecovery.throughputWatchdog.enabled` salvato; vedere la nota sulla precedenza env-vs-dashboard all'inizio di questa guida); la finestra, il riscaldamento, il tasso minimo e l’output minimo misurabile sono delimitati dal normale livello di normalizzazione delle impostazioni di resilienza.

Se abilitato, l'interruzione del watchdog viene applicata solo al tentativo upstream attivo. Prima di qualsiasi byte visibile al client, il percorso di ripristino anticipato dello stesso account esistente può riaprire il tentativo. Dopo il commit, lo streaming non viene mai riprodotto alla cieca; solo il contratto di continuazione sicuro a metà flusso esistente può cucire un suffisso. La finalizzazione rimane un'unica operazione, quindi la contabilità dell'utilizzo e il rilascio del semaforo non vengono duplicati.

---

## 7. Riformulazione dello stato upstream (errori di quota riportati erroneamente)

**Ambito:** un gateway upstream che segnala un esaurimento temporaneo della quota con lo stato HTTP errato.

**Scopo:** correggere uno stato fuorviante PRIMA della classificazione, in modo che i consumer downstream (motore di fallback, aggregazione combo, risposta destinata al client) rilevino la reale natura ritentabile del fallimento.

Alcuni gateway segnalano l'esaurimento TEMPORANEO della quota con uno
stato HTTP non ritentabile. `agentrouter.org` restituisce `403` (a volte `400`)
con un corpo cinese (`用户额度不足` / `额度不足`) invece del normale `429`. I client come Claude
Code considerano `403` permanente e interrompono la sessione; senza correzione,
il motore di fallback lo classificherebbe come `AUTH_ERROR` invece che come
evento di quota.

**Implementazione:**

- Registro + matcher: `open-sse/config/upstreamStatusRestatement.ts` — un
  elenco di regole per provider (`{id, fromStatuses, toStatus, textMarkers,
excludeMarkers, defaultRetryAfterMs}`), confrontate tramite `applyStatusRestatement()`.
- Punto di chiamata: il blocco `providerFailure:` in `open-sse/handlers/chatCore.ts`
  (intorno alla riga 3654), subito dopo che `parseUpstreamError()` analizza una
  risposta upstream con uno stato HTTP di errore (`!providerResponse.ok`) e prima
  dell'esecuzione di qualsiasi classificazione, così ogni consumer downstream
  vede lo stato corretto. Gli errori incorporati in uno stream SSE `200` seguono
  un percorso separato e successivo di analisi dello stream e oggi **non** sono
  coperti da questo hook — una limitazione nota, non ancora necessaria per il
  misstatus di agentrouter (che si manifesta come stato HTTP di errore).
- Idoneità al retry: `429` è incluso in `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), quindi un errore
  riformulato include una vera finestra di retry invece di manifestarsi come un
  `403` non recuperabile.
- Il `defaultRetryAfterMs` sintetico di `60s` (`upstreamStatusRestatement.ts`)
  indica esclusivamente ciò che la risposta riformulata comunica al **client**;
  non rappresenta la durata interna di cooldown/blocco della connessione —
  questa è regolata separatamente dal meccanismo che gestisce effettivamente
  l'errore riformulato (il backoff crescente di Connection Cooldown, §2, con
  valore base di `3s` per i provider con chiave API; oppure Model Lockout, §3,
  per i provider con quota per modello come agentrouter). Il router può diventare
  nuovamente idoneo al retry internamente prima della scadenza della finestra di
  60s annunciata al client — è un margine intenzionale, non un bug.

Gli errori permanenti (`无权访问模型` — nessun accesso a questo modello) di
agentrouter **NON** vengono MAI riformulati: `excludeMarkers` annulla la regola
anche quando `textMarkers` corrisponde, quindi l'errore conserva il proprio stato
originale e nulla lo ritenta all'infinito. La regola di classificazione del
provider corrispondente (`agentrouter-model-access-denied` in
`open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`,
`scope: "model"`, un cooldown di base dichiarato di `6h`) viene consultata da
`checkFallbackError` (`open-sse/services/accountFallback.ts`)
_prima_ del ritorno anticipato generico `FORBIDDEN` della categoria apikey,
subordinatamente a `honorsRuleLockScope(provider)` (#10334 — attualmente
esclusivo di agentrouter tramite l'allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` in `providerErrorRules.ts`). Il cooldown
dichiarato di 6h della regola passa attraverso `fallbackResult.baseCooldownMs`,
ma alimenta comunque il percorso di blocco per modello esistente
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, invariato rispetto a #10334 salvo per la fonte
del cooldown): viene ridotto al valore di `mlSettings.maxCooldownMs`
dell'operatore (predefinito `1_800_000ms` / 30min), come ogni altro blocco per
modello, e il _motivo del blocco persistito_ rimane il valore hardcoded
`"forbidden"` preesistente, non il `"auth_error"` della regola — solo la
durata del cooldown viene rispettata end-to-end, non la stringa del motivo. La
connessione rimane attiva; i modelli associati sulla stessa connessione non
vengono influenzati.

Gli errori di quota riformulati (`额度不足`) raggiungono in produzione una regola
del provider (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`,
`scope: "connection"`, senza un cooldown dichiarato proprio — viene applicato il
backoff scalato predefinito del livello di persistenza). A partire da #10334,
`scope` in `ProviderErrorRuleMatch` viene consumato end-to-end, ma **solo** per
i provider inclusi nell'allowlist `HONORS_RULE_LOCK_SCOPE_PROVIDERS`
(`providerErrorRules.ts` — oggi solo `"agentrouter"`, tramite
`honorsRuleLockScope()`). Per ogni altro provider `scope` rimane informativo,
esattamente come prima di #10334.
`checkFallbackError` espone l'ambito della regola corrispondente come
`fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) è il controllo condiviso che conferma che un
`ruleScope` sia effettivamente sicuro da applicare come segnale a livello di
connessione, con autoripristino (scope `"connection"`, motivo
`quota_exhausted`, mai `permanent`, mai `creditsExhausted` — una protezione
contro un futuro abbinamento tra scope `"connection"` e uno stato permanente
dell'account). Lo chiamano due consumer:

- **Persistenza** (`markAccountUnavailable()`, `src/sse/services/auth.ts`):
  invece di entrare nel ramo di blocco **per modello** del provider passthrough
  (agentrouter ha `passthroughModels: true` → `hasPerModelQuota()`
  restituisce `true`), applica un **cooldown temporaneo della connessione** —
  `testStatus: "unavailable"` + `rateLimitedUntil`, mai uno stato terminale
  (`credits_exhausted`/`banned`/`expired`) — così la connessione si ripristina
  automaticamente una volta scaduto il cooldown, senza richiedere un reset
  manuale delle credenziali.
  Saltato per le connessioni con `disableCooling: true` (#2997): questa
  esclusione fa invece ricadere nel blocco per modello (un compromesso
  documentato — vedere il commento nel codice sopra il ramo).
- **Routing combinato nella stessa richiesta** (`applyComboTargetExhaustion()`,
  `open-sse/services/combo/targetExhaustion.ts`): lo stesso controllo inserisce
  la connessione nel set in memoria `exhaustedConnections`, indicizzato da
  `${provider}:${connectionId}`. Questo salta soltanto un target rimanente
  della STESSA RICHIESTA che _contiene già autonomamente quell'esatto
  `connectionId`_ nel proprio oggetto target
  (`getExhaustedTargetSkipReason()`,
  `open-sse/services/combo/comboPredicates.ts`, `if (provider &&
connectionId)` prima della ricerca in `exhaustedConnections`) — una combinazione
  composta da un semplice elenco di modelli, in cui i target omologhi non
  contengono un `connectionId` associato proprio e una connessione viene risolta
  soltanto per dispatch dall'header `X-OmniRoute-Selected-Connection-Id` della
  risposta, non raggiunge mai questa corrispondenza della chiave. In questo caso
  comune, la protezione effettiva contro il riutilizzo dell'account appena
  esaurito da parte di un ramo rimanente NON è questo Set — è il livello di
  persistenza sopra descritto (il `rateLimitedUntil` della connessione è ora nel
  futuro), combinato con lo stesso controllo che sopprime
  `transientRateLimitedProviders` per l'errore (vedere "Progettazione a due
  stadi" e il commento nel codice sul ramo
  `isAgentrouterConnectionQuotaScope` in `targetExhaustion.ts`): lasciando il Set
  non contrassegnato, il force-allow `allowRateLimitedConnection` di
  `combo.ts` (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NON si
  attiva per i rami rimanenti del provider, quindi il filtro
  `rateLimitedUntil` della selezione delle credenziali
  (`src/sse/services/auth.ts:1238`) viene rispettato normalmente e un ramo
  rimanente seleziona un'altra connessione agentrouter ancora idonea oppure
  fallisce senza credenziali disponibili — non forza il ritorno sulla
  connessione che questo ramo ha appena messo in cooldown.

### Progettazione a due stadi: riformulazione dello stato, poi classificazione

La riformulazione dello stato (`upstreamStatusRestatement.ts`) e le regole di
classificazione del provider (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) sono registri distinti che usano entrambi l'id del
provider e i marcatori testuali come chiavi, ma vengono eseguiti in punti
diversi e hanno scopi diversi: la riformulazione riscrive anticipatamente lo
stato HTTP in `chatCore.ts`; le regole di classificazione scelgono il
`reason` di fallback e bloccano l'ambito `scope`
(`model` / `provider` / `connection`) all'interno di `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Le regole di classificazione vedono il **testo** completo dell'errore
(necessario per trovare marcatori nel body come `额度不足`) solo per i provider
elencati nell'elenco consentito `FULL_TEXT_RULE_PROVIDERS` in
`providerErrorRules.ts` — attualmente soltanto `"agentrouter"`. Per ogni altro
provider del **catalogo integrato**, `checkFallbackError` passa a
`getProviderErrorRuleMatch` soltanto l'errore strutturato (`{code, type}`),
sufficiente per le regole basate su header/stato/codice, ma incapace di rilevare
i marcatori nel testo del body. L'helper `resolveRuleMatchBody()` esegue questa
selezione: il testo completo dell'errore per i provider autorizzati, altrimenti
l'errore strutturato. L'aggiunta di un provider **integrato** a
`FULL_TEXT_RULE_PROVIDERS` è un'abilitazione esplicita per provider — esiste
affinché il percorso predefinito di ogni provider non presente nell'elenco
rimanga invariato byte per byte.

Lo `scope` di una regola (`model` / `provider` / `connection`) è un'abilitazione
separata da `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` lo espone soltanto
come `fallbackResult.ruleScope`, e i consumer a valle lo considerano qualcosa
di diverso da un'etichetta informativa soltanto per i provider presenti
nell'elenco consentito `HONORS_RULE_LOCK_SCOPE_PROVIDERS` nello stesso file
(controllato tramite `honorsRuleLockScope()` — oggi soltanto
`"agentrouter"`). Vedere sopra "Errori di quota riformulati" per sapere cosa
comporta effettivamente una corrispondenza con `scope: "connection"` una volta
che un provider è presente in tale elenco.

**#11104 — le regole dichiarate dall'operatore ignorano entrambi gli elenchi consentiti.** Un operatore può dichiarare una regola per provider in fase di
esecuzione tramite `settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) senza
modificare questo file. Applicare a una regola dell'operatore i vincoli di
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — elenchi
consentiti pensati per proteggere il comportamento **predefinito** delle regole
del catalogo integrato — renderebbe inerte il meccanismo delle impostazioni per
ogni provider tranne quelli già elencati, poiché dichiarare la regola è già
l'abilitazione esplicita dell'operatore. Sia `resolveRuleMatchBody()` sia
`honorsRuleLockScope()` controllano prima `hasOperatorRuleForProvider()`:
un provider con una regola dell'operatore riceve il testo grezzo dell'errore e
il suo `scope` dichiarato viene rispettato, indipendentemente dalla sua
presenza in uno dei due elenchi consentiti.

**Regole dichiarate dall'operatore** (`OperatorProviderErrorRule`): ogni regola
ha uno `status` facoltativo e un `match` facoltativo (una semplice sottostringa
senza distinzione tra maiuscole e minuscole del testo dell'errore, mai una
RegExp, quindi non può causare ReDoS) e deve impostare almeno uno dei due.
Quando sono impostati entrambi, vengono combinati con AND; un campo omesso
corrisponde a qualsiasi valore, quindi `{match: "insufficient_quota"}` trova
corrispondenza con qualsiasi stato che contenga quel codice. Vince la prima
regola corrispondente. `cooldownMs` accetta un massimo di 30 giorni; sono
consentite al massimo 50 regole in totale.

**Predefiniti catch-all** (`settings.providerErrorDefaults`, opt-in, impostati tramite
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
con `cooldownMs` da 1 minuto a 30 giorni. Un valore predefinito si applica solo quando
non è stata trovata alcuna regola dell'operatore né alcuna regola del catalogo integrato,
e solo agli errori 402, 403, 408, 429 e 5xx. Gli errori relativi alla forma della
richiesta (400, 404, 409, 413, 422) e i semplici 401 mantengono la propria gestione.
Senza un `reason` esplicito, il motivo deriva dallo status, allo stesso modo di
`classifyError`. La dichiarazione di un valore predefinito conta come regola
dell'operatore per `hasOperatorRuleForProvider()`, quindi il suo `scope` (predefinito
`"connection"`) viene rispettato. Il cooldown effettivo di un valore predefinito è il
più lungo tra il suo `cooldownMs` e l'indicazione di retry del provider
(`Retry-After`, `x-ratelimit-reset` o un'indicazione di reset nel body, la stessa
indicazione che il motore rispetta quando è attiva l'impostazione del connection-cooldown
"use upstream retry hints"), quindi un valore predefinito può estendere una breve
indicazione upstream, ma non può mai abbreviare un reset effettivo. Una regola
dell'operatore esplicita mantiene il proprio `cooldownMs` esatto. Né una regola né un
valore predefinito aggirano le protezioni del connection-cooldown in
`markAccountUnavailable`: un cooldown attivo e più lungo non viene mai abbreviato e
uno status terminale non viene mai sovrascritto. I rilevatori di testo integrati eseguiti
prima in `checkFallbackError` (crediti esauriti, quota giornaliera, account disattivato)
continuano ad avere la precedenza per le rispettive frasi.

**Lacuna nota — `providerRuleRegistry` non viene mai consultato per HTTP 400.**
Il ramo `BAD_REQUEST` di `checkFallbackError` classifica lo status 400 interamente
tramite i propri array di pattern (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS`, ecc. in `accountFallback.ts`) e restituisce il risultato
prima che venga raggiunto il ramo `configuredRule`/`getProviderErrorRuleMatch` sopra
di esso. Una regola del catalogo integrato (o una regola dell'operatore) con
`status: 400` è sintatticamente valida, ma non verrà mai applicata. Attualmente nessuna
regola esistente ha come target 400, quindi nulla in produzione ne risente — tuttavia,
una futura regola per 400 richiede prima di intervenire su questo ramo, con una modifica
più ampia rispetto all'aggiunta di una regola (riclassificherebbe il 400 per ogni provider
che già dipende dal comportamento degli array di pattern), ed è fuori ambito per
l'aggiunta di una regola a un singolo provider.

### Aggiunta di un nuovo gateway che dichiara erroneamente la quota

1. Registra un array di regole in `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Mantieni `textMarkers`
   specifici del provider; non riutilizzare mai frasi inglesi generiche che entrano in
   conflitto con `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Facoltativamente, registra regole di classificazione in
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) per scegliere
   l'ambito di blocco corretto (`connection` per la quota a livello di account,
   `model` per gli errori relativi a un singolo modello). Questo passaggio ha effetto
   in produzione solo per i provider le cui regole richiedono il testo completo
   dell'errore (marcatori nel body): aggiungi l'id del provider a
   `FULL_TEXT_RULE_PROVIDERS` nello stesso file — altrimenti
   `checkFallbackError` passa alla regola solo l'errore strutturato
   `{code, type}` e una regola basata sul testo del body non troverà mai corrispondenze
   nel traffico reale. Le regole che fanno corrispondere esclusivamente
   `status`/`headers` (come quelle di Opencode o Minimax) non richiedono questo opt-in.
   Separatamente, se la regola dichiara `scope: "connection"` e l'intento è ottenere
   un vero cooldown a livello di connessione più il salto della combinazione nella
   stessa richiesta (non solo un'etichetta informativa), aggiungi l'id del provider a
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS` nello stesso file — questo è ciò che abilita il
   consumo in stile `isAgentrouterConnectionQuotaScope()` in
   `markAccountUnavailable()` (`src/sse/services/auth.ts`) e
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`); senza di esso, `scope`
   continua a passare attraverso `fallbackResult.ruleScope`, ma nulla lo utilizza.
3. Aggiungi test unitari che rispecchino
   `tests/unit/upstream-status-restatement.test.ts`
   e `tests/unit/agentrouter-error-rules.test.ts` (includendo le protezioni
   not-permanent / not-creditsExhausted e — se il provider richiede la allowlist —
   un test che verifichi che `resolveRuleMatchBody()` restituisca il testo completo
   solo per quel provider).

Non sono necessarie modifiche a `chatCore.ts`, `classifyError` o combo.

#### Blocco suddiviso per bucket di egress (#10880)

I provider in `EGRESS_BUCKETED_LOCK_PROVIDERS` (famiglia opencode) vengono trattati
come upstream suddivisi per IP (il livello gratuito di opencode è suddiviso per IP,
non per account — vedere #9611): uno status-429 classificato come
`quota_exhausted` **o** `rate_limit_exceeded` applica il cooldown a ogni connessione
della famiglia allowlistata il cui ultimo IP di egress noto corrisponde a quello della
connessione che ha generato l'errore, prima che la rotazione possa provarle
— evitando N-1 chiamate upstream destinate a fallire (stessa struttura di
#10460/#10525). `rate_limit_exceeded` è incluso deliberatamente: nel percorso
`markAccountUnavailable` le regole specifiche di opencode non trovano mai
corrispondenza (nessun header/body viene passato a `checkFallbackError`, opencode non
è incluso in `FULL_TEXT_RULE_PROVIDERS`), quindi un 429 il cui body contiene il testo
relativo alla quota dell'abbonamento ("monthly usage limit reached") viene classificato
come `quota_exhausted` dal fallback del testo della quota
(`buildSubscriptionQuotaFallback`, `accountFallback.ts`; cooldown di 1 ora) prima
che venga mai raggiunta la regola `status_429` — mentre un 429 privo del testo della
quota (semplice limitazione della frequenza) viene classificato tramite la regola
`status_429` come `rate_limit_exceeded` e applica comunque il cooldown alla famiglia
IP. Per un provider allowlistato, una limitazione della frequenza suddivisa per IP
costituisce lo stesso segnale di una quota esaurita. Limiti effettivi:

- **Miglior sforzo**: il blocco risolve l'ultimo `egress_ip` noto della connessione
  da `proxy_logs` (finestra di 24 ore, sincrono, senza cache). Cache fredda
  (l'IP di uscita non è mai stato sottoposto a probing) o nessuna riga → la
  connessione in errore viene comunque messa in cooldown dal ramo (registrata
  come oggi), solo che nessun elemento associato viene bloccato.
- **Mai terminale**: il cooldown è una finestra di quota rinnovabile
  (`testStatus: "unavailable"`); uno stato permanente non viene mai dedotto da
  un segnale a livello di IP. Le connessioni `disableCooling` saltano
  completamente il ramo.
- **La granularità del blocco cambia per la famiglia consentita**: si tratta di
  un cambiamento di ambito, non solo di un'ottimizzazione per gli elementi
  associati. opencode è un provider `passthroughModels`, quindi prima di questo
  ramo un 429 produceva un blocco per MODELLO; ora produce un cooldown della
  connessione — anche per un operatore che esegue una singola connessione senza
  alcun elemento associato. Questa è la granularità che la tabella delle regole
  di opencode dichiara già corretta (`scope: "connection"`,
  `providerErrorRules.ts`), mai applicata finora perché opencode non è incluso
  in `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Il ramo scrive direttamente il cooldown
  e il `backoffLevel` della connessione in errore, replicando il ramo
  agentrouter con ambito a livello di connessione, quindi restituisce il
  controllo — il blocco per modello e il percorso generico sottostante non
  vengono mai raggiunti.
- **Combo inclusa**: come nel ramo agentrouter, l'ambito ignora deliberatamente
  il downgrade `persistUnavailableState`/`isCombo` applicato da un chiamante
  combo a un 429. Un blocco per modello non è una forma più debole di questo
  ambito, è l'unità sbagliata: non dice nulla sull'IP esaurito, quindi la
  rotazione combo continuerebbe a consumare una chiamata sicuramente destinata
  a fallire per ogni elemento associato.
- **Sicurezza degli elementi associati**: un elemento associato già terminale
  (banned/credits_exhausted) o già in un cooldown più lungo non viene mai
  sovrascritto.
- **Allowlist esclusiva**: l'ampliamento di `EGRESS_BUCKETED_LOCK_PROVIDERS` è
  una decisione esplicita del responsabile; nessun collegamento generico
  (pattern #10334/#10419). La query degli elementi associati usa la stessa
  allowlist invece di ripeterla come literal SQL, quindi ampliarla rimane una
  modifica di una sola riga.
- **Rotazione dell'IP di uscita, in entrambe le direzioni**: la finestra di
  ricerca (24 ore) è molto più ampia del TTL della cache dell'IP di uscita (5
  minuti), quindi l'"ultimo IP noto" rappresenta la cronologia, non lo stato
  corrente. Se il proxy di una connessione è ruotato all'interno della finestra,
  il blocco potrebbe **non rilevare** un IP realmente condiviso (l'IP registrato
  è quello nuovo, non esaurito) — e, simmetricamente, potrebbe **mettere in
  cooldown un elemento associato che nel frattempo ha ruotato allontanandosi**
  dall'IP esaurito. Il secondo caso costa a quell'elemento associato una
  finestra di cooldown; entrambi sono limiti best-effort accettati di una
  ricerca basata sulla cronologia.
- **Costo**: due scansioni limitate di `proxy_logs` (filtrate per finestra
  tramite `idx_pl_timestamp`), solo alla frequenza dei 429. Nessun nuovo indice
  (migrazione 134 YAGNI). Misurato su una copia di un database con traffico
  reale e dimensioni moderate; un'istanza ad alto throughput contiene
  proporzionalmente più righe nella stessa finestra.

## Altre caratteristiche di resilienza

- **22 strategie di routing** (priorità, ponderato, round-robin, context-relay, fill-first, p2c, casuale, meno utilizzato, ottimizzato per i costi, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, automatico, lkgp, ottimizzato per il contesto, ottimizzato per la cache, fusion, pipeline, jev) — vedere [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Routing sensibile al ripristino** (v3.8.0) — assegna la priorità alle connessioni in base al tempo di reimpostazione della quota.
- **Degrado della modalità in background** — Risposte API `background: true` degradate per la sincronizzazione con avviso.
- **Rilevamento dinamico dei limiti dell'utensile** — ritira i fornitori quando vengono raggiunti i limiti del conteggio degli strumenti.
- **Ripiego di emergenza** — controllato da `OMNIROUTE_EMERGENCY_FALLBACK`; gli operatori possono sovrascriverlo dalla pagina Flag funzionalità senza riavviare.

---

## Quando OmniRoute stessa è irraggiungibile

L'interruttore automatico del provider, il raffreddamento della connessione e il blocco del modello vengono eseguiti tutti all'interno del gateway. Se il client non riesce a raggiungere il gateway, riceve un errore di connessione. OmniRoute non può intercettare quel fallimento. Il client decide se riprovare e quale messaggio mostrare.

OmniRoute attualmente non fornisce alcun fallback lato client e non definisce alcuna policy al riguardo. Configura qualsiasi percorso alternativo nel client o davanti al gateway.

- `GET /api/health` controlla l'attività senza autenticazione.
- `GET /api/health/ping` verifica la disponibilità, incluso se il database risponde.
- `GET /api/monitoring/health` offre ai chiamanti autenticati una panoramica più approfondita sullo stato di salute.
- `omniroute launch <tool>` analizza `/api/monitoring/health` prima di avviare il client. Può avviare automaticamente un gateway locale. Con `--no-start`, un gateway irraggiungibile risulta in `GatewayUnreachable` e nel codice di uscita `69`.

Per disconnettere un client da OmniRoute, seguire [Ripristina configurazione client](../guides/UNINSTALL.md#revert-client-configuration).

---

## Debug

- La combo weighted risponde con `503 all_targets_cooling_down` (`Retry-After` impostato, `diagnostics.excluded` elenca ogni target con `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → il pool è configurato e connesso, ogni target è semplicemente escluso da un timer di resilienza; l'avviso `[COMBO] Weighted selection: every target excluded before dispatch — …` indica le ragioni e i secondi rimanenti. Un `404 no_executable_targets` dalla stessa combo significa che nessun timer di resilienza era coinvolto (nulla da eseguire, oppure ogni account ha fallito il probe di disponibilità). Costruito in `open-sse/services/combo/pinRecovery.ts` dalle esclusioni raccolte in `targetResolution.ts`.
- Tutte le chiavi di un provider saltate → controlla sia lo stato del circuit breaker SIA il `rateLimitedUntil`/`testStatus` di ogni connessione.
- Provider escluso permanentemente dopo la finestra di reset → codice che legge lo `state` grezzo invece di `getStatus()`/`canExecute()`.
- Una chiave fallisce, le altre dovrebbero funzionare → preferisci il cooldown della connessione rispetto al circuit breaker.
- Fallisce un solo modello → preferisci il model lockout rispetto al cooldown della connessione.
- Lo stato dovrebbe auto-ripristinarsi ma non lo fa → verifica la presenza di un timestamp futuro + un percorso di lettura che aggiorni lo stato scaduto. Gli stati permanenti richiedono modifiche manuali.

---

## Indisponibilità del modello confermata

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` è disattivato per impostazione predefinita e può essere abilitato senza riavviare. Si applica alle connessioni OpenAI persistenti a chiave singola e alle connessioni compatibili con completamenti di chat upstream verificabili o endpoint di risposta. Uno HTTP 404 esplicito deve identificare l'esatto modello inviato a monte. Due richieste indipendenti entro 24 ore confermano l'assenza per quella connessione, revisione, endpoint e modello. La conferma scade 30 giorni dopo la seconda osservazione. Una risposta positiva accettata per lo stesso ambito lo cancella e le modifiche alle credenziali o all'endpoint forniscono una nuova revisione alla connessione aggiornata. Le sonde possono ancora controllare il modello e i loro fallimenti non contribuiscono alla conferma.

Il routing salta le destinazioni confermate e può comunque selezionare un'altra connessione o destinazione combinata. Se nessun target rimane idoneo a causa dell'assenza confermata, la chat diretta restituisce `404 model_not_found`. La scadenza non fornisce mai un `Retry-After` rivolto al cliente. La visibilità del catalogo e i tempi di recupero ordinari sono gestiti separatamente.

## Riferimento rapido dell'agente — dello stato di runtime

> Spostato testualmente da `AGENTS.md` → "Resilience Runtime State" (PR #12743) in modo che la guida dell'agente rimanga sotto il budget del contesto di 40k. È la vista condensata, rivolta all'agente, delle sezioni precedenti; le sezioni numerate rimangono il riferimento completo.

OmniRoute ha tre meccanismi di guasto temporaneo correlati ma distinti. Mantieni il loro ambito separato durante il debug del comportamento del routing. Consulta il [diagramma di resilienza a 3 livelli](../diagrams/exported/resilience-3layers.svg) (fonte: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) per una mappa a colpo d'occhio.

### Interruttore automatico del fornitore

**Ambito** : intero provider, ad esempio `glm`, `openai`, `anthropic`.

**Scopo** : interrompe l'invio di traffico a un provider che fallisce ripetutamente a livello upstream/service, in modo che un provider non integro non rallenti ogni richiesta.

**Attuazione** :

- Classe principale: `src/shared/utils/circuitBreaker.ts`
- Chatta cablaggio gate/execution : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Stato di esecuzione API: `src/app/api/monitoring/health/route.ts`
- Wrapper condivisi: `open-sse/services/accountFallback.ts`
- Tabella degli stati persistenti: `domain_circuit_breakers`

**Stati** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: è consentita la circolazione normale.
- `DEGRADED`: i guasti della banda di allarme rapido — hanno superato la soglia di degrado ma non ancora la soglia dell'interruttore; il traffico scorre ancora, i dashboard mostrano l'avviso. Un test di connessione valido o una finestra silenziosa senza nuovi errori lo restituisce a `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` ha la finestra).
- `OPEN`: il provider è temporaneamente bloccato; i chiamanti ricevono una risposta con circuito aperto dal provider o il routing combinato passa a un'altra destinazione.
- `HALF_OPEN`: il timeout di ripristino è scaduto; consentire una richiesta di sonda. Il successo chiude l’interruttore, il fallimento lo riapre.

**Predefiniti** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumato tramite `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). L'interruttore dell'intero provider viene eseguito su `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profilo | degrada a | apre alle (`circuitBreakerThreshold`) | resettare (`circuitBreakerReset`) |
| ------- | --------: | ------------------------------------: | --------------------------------: |
| OAuth   |       `5` |                                   `8` |                             `60s` |
| API     |       `7` |                                  `12` |                             `30s` |

Esiste anche un profilo `local` (`2` Failures / `15s`) in `PROVIDER_PROFILES`, ma non è collegato all'interruttore: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) accetta solo `oauth` o `apikey` e `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) restituisce uno di questi due (i provider non registrati ottengono `apikey`).

`PROVIDER_PROFILES` definisce anche `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) e `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, dove i valori locali sono inerti per lo stesso motivo di cui sopra: questi alimentano il** finestra del periodo di raffreddamento del provider globale opt-in** (`PROVIDER_COOLDOWN_ENABLED`, disattivato per impostazione predefinita) — una voce a livello di provider in `open-sse/services/providerCooldownTracker.ts` conta come raffreddamento solo dopo errori `providerFailureThreshold` all'interno `providerFailureWindowMs` e quindi si raffredda per `providerCooldownMs`. Sono NOT le soglie dell'interruttore live — non regolarle aspettandosi il comportamento dell'interruttore. Ogni impostazione predefinita è sovrascrivibile tramite le variabili `OMNIROUTE_PROVIDER_BREAKER_*` e `OMNIROUTE_CIRCUIT_BREAKER_*` env; la tabella di riferimento accurata in fase di esecuzione risiede in `docs/architecture/RESILIENCE_GUIDE.md`.

Solo gli stati di errore a livello di provider dovrebbero far scattare l'interruttore del provider:

```ts
(408, 500, 502, 503, 504);
```

Non attivare l'interruttore dell'intero provider per normali errori account/key/model come la maggior parte dei casi `401`, `403` o `429`. Questi di solito appartengono al raffreddamento della connessione o al blocco del modello. Un fornitore di chiavi API generico `403` dovrebbe essere recuperabile a meno che non sia classificato come errore provider/account terminale.

L'interruttore utilizza il ripristino lento, non un timer in background. Quando `OPEN` scade, letture come `getStatus()`, `canExecute()` e `getRetryAfterMs()` aggiornano lo stato in `HALF_OPEN`, in modo che dashboard e generatori di candidati combinati non continuino a escludere per sempre un provider scaduto.

### Recupero della connessione

**Ambito** : un fornitore connection/account/key.

**Scopo** : salta temporaneamente uno key/account errato consentendo allo stesso tempo ad altre connessioni per lo stesso provider di continuare a servire le richieste.

**Attuazione** :

- percorso Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Conto selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Calcolo del tempo di recupero: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Impostazioni: `src/lib/resilience/settings.ts`

Campi importanti sulle connessioni del provider:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Durante la selezione dell'account, la connessione viene saltata mentre:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Anche i tempi di recupero sono pigri: quando `rateLimitedUntil` è nel passato, la connessione diventa nuovamente idonea. Se utilizzato correttamente, `clearAccountError()` cancella `testStatus`, `rateLimitedUntil`, i campi di errore e `backoffLevel`.

Comportamento predefinito del raffreddamento della connessione:

- Tempo di recupero base OAuth : `5s`.
- Tempo di recupero della base della chiave API: `3s`.
- La chiave API `429` dovrebbe preferire i suggerimenti per i nuovi tentativi upstream (`Retry-After`, intestazioni di ripristino o testo di ripristino analizzabile) quando disponibili.
- Gli errori reversibili ripetuti utilizzano il backoff esponenziale:

```ts
baseCooldownMs * 2 ** failureIndex;
```

La protezione anti-tuono impedisce che guasti simultanei sulla stessa connessione estendano ripetutamente il tempo di recupero o aumentino due volte `backoffLevel`.

Gli stati terminali non sono tempi di recupero. `banned`, `expired` (che diventa terminale solo dopo N tentativi limitati tramite `EXPIRED_RETRY_MAX`) e `credits_exhausted` sono destinati a rimanere non disponibili finché credentials/settings non cambia o un operatore non li reimposta. Non sovrascrivere gli stati terminali con uno stato di raffreddamento temporaneo.

### Blocco del modello

**Ambito** : modello + di connessione + del provider.

**Scopo** : evita di disabilitare un'intera connessione quando un solo modello non è disponibile o ha una quota limitata per quella connessione.

Esempi:

- Fornitori di quote per modello che restituiscono `429`.
- Fornitori locali che restituiscono `404` per un modello mancante.
- Errori di autorizzazione mode/model specifici del provider come le modalità Grok selezionate.

Il blocco del modello risiede in `open-sse/services/accountFallback.ts` e consente alla stessa connessione di continuare a servire altri modelli.

### Guida al debug

- Se tutte le chiavi di un provider vengono ignorate, controlla sia lo stato dell'interruttore del provider sia `rateLimitedUntil`/`testStatus` di ciascuna connessione.
- Se un provider appare permanentemente escluso dopo la finestra di ripristino, controlla se il codice sta leggendo `state` non elaborato invece di utilizzare `getStatus()`/`canExecute()`.
- Se una chiave del provider fallisce ma altre dovrebbero funzionare, preferisci il raffreddamento della connessione rispetto all'interruzione del provider.
- Se solo un modello fallisce, preferisci il blocco del modello al tempo di recupero della connessione.
- Se uno stato dovesse ripristinarsi automaticamente, dovrebbe avere un timeout timestamp/reset futuro e un percorso di lettura che aggiorna lo stato scaduto. Gli stati permanenti richiedono credenziali manuali o modifiche alla configurazione.

---

## Fingerprinting TLS e Stealth

Le tecniche stealth specifiche per provider (JA3/JA4, CCH, offuscamento) sono documentate separatamente — vedi `docs/security/STEALTH_GUIDE.md` (git; non compilato in `/docs`).

---

## Test di resilienza (Fase 8 · Blocco C)

Oltre agli unit test per la logica di resilienza, tre test esercitano il runtime in
condizioni reali di stress/guasto (tutti integration/nightly — nessuno blocca le PR):

| Test        | Cosa                                                                                                                                                                                       | Esecuzione                               |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| Chaos       | Il nodo fake-upstream inietta latenza/reset/timeout/503 reali; convalida che il circuit breaker si apra/recuperi e che `checkFallbackError` classifichi il 503 come fallback recuperabile. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 stream per `createSSEStream` con `--expose-gc`; fallisce se l'heap cresce oltre il limite massimo (guardia OOM #3069).                                                                | `npm run test:heap`                      |
| k6 soak     | Carico sostenuto su `/api/monitoring/health`; soglie p95/errori.                                                                                                                           | `k6 run tests/load/k6-soak.js` (nightly) |

Orchestrato da `.github/workflows/nightly-resilience.yml` (cron + dispatch). Nel
`test:integration` predefinito, chaos e heap si auto-saltano (senza `RUN_CHAOS_INT`/`--expose-gc`).

---

## Vedi anche

- [Guida all'architettura](./ARCHITECTURE.md) — Architettura del sistema e componenti interni
- [Guida utente](../guides/USER_GUIDE.md) — Provider, combo, integrazione CLI
- [Motore Auto-Combo](../routing/AUTO-COMBO.md) — Punteggio a 16 fattori, pacchetti di modalità
