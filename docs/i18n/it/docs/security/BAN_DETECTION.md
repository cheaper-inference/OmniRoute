# Account-Ban / Banned-Keyword Detection (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute analizza le risposte di errore upstream alla ricerca di segnali che indicano un provider** l'account è definitivamente morto** (sospeso / disattivato / vietato da ToS) e, una volta abbinato, sposta la connessione in a** stato `banned` terminale** quindi non è più selezionato per le richieste. Questo è ciò che** Impostazioni → Resilienza → Parole chiave vietate** configura la scheda delle impostazioni ("Parole chiave aggiuntive che attivano il rilevamento dell'esclusione permanente dell'account. Le parole chiave integrate si applicano sempre.").

Questa pagina documenta l'elenco integrato, il flusso di rilevamento, il suo ambito, come aggiungere parole chiave personalizzate in modo sicuro e come ripristinare una connessione contrassegnata. Lo stesso stato terminale fa parte del modello di resilienza — vedi [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Stati terminali").

**Fonte della verità:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), più `open-sse/services/errorClassifier.ts` per la classe di verifica non terminale (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) e per il ramo 403 che la consuma.

## Parole chiave integrate

Queste 7 sottostringhe si applicano sempre (senza distinzione tra maiuscole e minuscole), indipendentemente da qualsiasi elenco personalizzato:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Questo elenco si evolve man mano che i fornitori modificano la formulazione del divieto. La copia autorevole è `ACCOUNT_DEACTIVATED_SIGNALS` in `open-sse/services/accountFallback.ts`; tratta il blocco sopra come un'istantanea.

### Non un divieto: richieste di verifica utilizzabili dall'operatore

`verify your account to continue`** usato per essere** nell'elenco sopra. Non è un segnale di divieto e ora risiede in `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, che lo classifica come `PROJECT_ROUTE_ERROR` recuperabile anziché terminalizzare la connessione.

Google Cloud Code / Antigravity lo restituisce come `403 VALIDATION_REQUIRED`. È** transitorio e si attiva su account sani e completamente quotati** — misurato su una distribuzione live (2026-09-25, `proxy_logs`): una connessione Antigravity ha restituito 33 di questi 403 in 10 minuti ed è rimasta `active`, mentre una connessione gemella che deteneva il 100% della sua quota su tutte le 17 finestre è stata permanentemente bandita da un** separare** uno. L'unica differenza era quale tentativo veniva servito.

La distinzione è importante perché una corrispondenza del terminale è `permanent: true` (ricarica di 1 anno, mai ripristino automatico), mentre l'operatore cancella una richiesta di verifica in un browser. Mantenere la frase nell'elenco dei divieti ha inoltre reso irraggiungibile il ramo recuperabile del codice cloud 403 in `classifyProviderError` per questa formulazione, poiché `accountDeactivated` viene valutato prima — quindi il ripristino del percorso del progetto aggiunto per Gemini Code Assist in [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) e [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) non potrebbe mai essere eseguito.

Tre adiacenti,** separato** le tabelle dei segnali _non_ fanno parte del rilevamento delle parole chiave vietate:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota esaurito (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminale `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** non terminale** ; un aggiornamento del token può ripristinare.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** non terminale** ; l'operatore deve verificare nuovamente l'account a monte. Vive a `open-sse/services/errorClassifier.ts` (gli altri due vivono a `accountFallback.ts`). Vedere la sezione sopra.

Nota: frasi transitorie comuni come**`rate limit`** / `429` sono gestiti dal percorso rate-limit/connection-cooldown e sono** non** segnali di divieto.

## Flusso di rilevamento

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- La partita è a** sottostringa senza distinzione tra maiuscole e minuscole** cercare nella risposta** corpo** (`isAccountDeactivated`, `accountFallback.ts`).
- UN** integrato** la parola chiave conta solo con le parole del fornitore. Una pagina HTML proviene da un proxy o da uno CDN davanti al provider, quindi non è un verdetto. Nemmeno una parola chiave che l'errore ripete solo tra virgolette (`Unknown value: '...'`) non lo è.** Costume** le parole chiave non hanno alcuna eccezione.
- La terminalizzazione `banned` permanente si attiva su un corpo del segnale vietato in qualsiasi stato HTTP** tranne 408, 429 e 5xx** (uno stato transitorio che cita solo una frase di divieto non è un divieto), tramite `markAccountUnavailable` → `checkFallbackError`. Il più stretto**`deactivated`** l'etichetta è scritta dal percorso `chatCore.ts` in linea su**HTTP 401 / 403** (classificato tramite `classifyProviderError` → `ACCOUNT_DEACTIVATED`) quando la connessione non ha chiavi API di riserva e l'impostazione sopra la disattiva. Con l'impostazione disattivata, o al di fuori del suo ambito, quel percorso scrive `banned` e lascia `isActive` così com'è. Nota che il percorso `markAccountUnavailable()` scrive uno stato terminale _diverso_ —**`expired`** — per lo stesso segnale `ACCOUNT_DEACTIVATED` (tramite `resolveTerminalConnectionStatus`), quindi lo stesso divieto può emergere come `deactivated` o `expired` a seconda del percorso che ha gestito la risposta. (Il commento del codice più vecchio dice "quando un corpo 401 contiene queste stringhe" — che minimizza il comportamento attuale.)
- Una connessione `banned` è esclusa dalla selezione ovunque gli stati dei terminali siano filtrati (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Ambito — quali fornitori vengono scansionati

**Tutti i fornitori.** Il controllo viene eseguito nella pipeline di gestione degli errori generica secondo la quale ogni richiesta upstream non riuscita passa attraverso —** non** recintato ai raschiatori OAuth/subscription. Lo stato terminale risultante è per** connessione** , non per fornitore.

Detto questo, le _stringhe_ integrate sono orientate verso fornitori subscription/OAuth con rischio di divieto reale (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Un fornitore di chiavi API farà scattare il rilevatore solo se il corpo dell'errore contiene letteralmente una delle sottostringhe.

`autoDisableBannedScope` (`all` | `subscription`, default `all`) controlla se una corrispondenza inverte anche `isActive=false`. `subscription` significa posti in stile login (abbonamenti a pagamento e account gratuiti, comprese le sessioni di cookie web). Registra comunque `testStatus=banned` per le chiavi API prepagate ma le lascia nel pool di routing. La progettazione duratura è una sostituzione per fornitore e per account; l'enumerazione globale è il primo taglio.

Con `autoDisableBannedAccounts` disattivato (impostazione predefinita) o fuori dall'ambito, un account rifiutato mantiene `isActive=true`. Non riceve ancora traffico, perché il solo stato `banned` lo esclude dalla selezione, e il test periodico di integrità delle credenziali lo salta: un test delle credenziali superato non dimostra che l'upstream abbia revocato il rifiuto. Anche i processi in background che richiamano autonomamente l'upstream (sincronizzazione del modello, controllo dello stato del modello, ping e risvegli di quota, reimpostazione dei crediti, check-in giornaliero) saltano un account `banned`. Un aggiornamento del token, un test di connessione fallito o un nuovo cooldown non sostituiscono lo stato `banned` di un account rimasto attivo.

## Parole chiave vietate personalizzate

Aggiungi o rimuovi parole chiave in** Impostazioni → Resilienza → Parole chiave vietate** (persistito come impostazione `customBannedSignals` globale tramite `PATCH /api/settings`). Sono** aggiunto a** l'elenco integrato — non sostituisce mai — e si ricarica a caldo al salvataggio (e all'avvio) tramite `setCustomBannedSignals()`. Ogni parola chiave ha un limite di 200 caratteri; non esiste alcun limite di lunghezza dell'array.

**⚠ Rischio di falsi positivi — scegliere frasi specifiche.** Il rilevamento è una corrispondenza di sottostringa grezza sull'intero corpo della risposta e una corrispondenza lo è** permanente** (tempo di recupero di 1 anno, ripristino manuale). Una parola chiave generica può vietare una connessione perfettamente sana:

- **Cattivo:** `quota`, `limit`, `error`, `denied` — compaiono in molti errori temporanei.
- **Bene:** frasi di divieto complete, ad esempio `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Preferisci la frase più lunga e inequivocabile che il fornitore restituisce in caso di divieto reale. In caso di dubbi, guarda prima la `lastError` della connessione, quindi aggiungi la dicitura esatta.

## Ripristino di una connessione contrassegnata

Stati terminali `banned` / `deactivated`** mai il ripristino automatico** (sono esclusi dal segno di spunta del ripristino proattivo — solo i tempi di recupero `unavailable` si ripristinano da soli). Un operatore deve cancellarli esplicitamente:

1. **Testare nuovamente la connessione** — il cruscotto** Test** azione (`POST /api/providers/{id}/test`); un'analisi riuscita reimposta `testStatus` su `active` e cancella i campi di errore.
2. **Riautenticare/modificare le credenziali** — per i fornitori OAuth, accedi nuovamente; per i fornitori di chiavi API, salva una nuova chiave. Le rotte create/import del provider impostano `isActive = true`. Il solo aggiornamento del token non cancella un account rimasto attivo.
3. **Riattivare la connessione** — se si disabilita automaticamente impostato `isActive = false` (ambito `all` o `subscription` per una connessione OAuth/cookie/session ), riattivarlo dopo aver corretto l'account. Se l'account è stato lasciato attivo, disattivalo e riattivalo. In ogni caso, il successivo test periodico delle credenziali potrebbe cancellare lo stato, tranne che per gli account Kimi Coding, i cui rifiuti non vengono cancellati da nessun test di connessione.

Non esiste un pulsante separato "cancella flag di divieto" Il ripristino — è un nuovo test, una nuova autenticazione o una riattivazione, corrispondente alla regola generale dello stato terminale in [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolamento delle verifiche (test di tutti i modelli)

Un **errore originato da una verifica** (operazioni di test di tutti i modelli / controllo dello stato eseguite
all'interno di `runAsProbe`) non rimuove mai una connessione dal pool (#9817): viene
**registrato per garantirne la visibilità** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), ma ignora **ogni** modifica del routing — periodi di sospensione, stato
terminale (`banned` / `deactivated` / `credits_exhausted`), blocchi per modello,
circuit breaker del provider, cache della quota di 5 minuti, aggiornamento del token OAuth
e disattivazione automatica. Solo un errore nel percorso di una richiesta reale causa la disattivazione. L'errore
registrato rende visibile nella dashboard un account contrassegnato, mentre questo continua
a gestire il traffico.

L'unico punto decisionale è `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), consultato da **ogni** punto che potrebbe
modificare lo stato del routing in seguito a un errore originato da una verifica:

- `markAccountUnavailable` (`auth.ts`) — sola registrazione (testo non elaborato in `lastError`,
  `lastErrorType`, `errorCode`, `lastErrorAt`; deliberatamente **senza**
  `backoffLevel`, che attiverebbe la riduzione automatica al momento della selezione e cancellerebbe
  il record)
- `maybeAutoDisableBannedAccount` — nessuna disattivazione automatica
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (sola registrazione,
  nessuno stato terminale `credits_exhausted`), GEO_BLOCKED (nessuna esclusione di 24 ore),
  MODEL_NOT_FOUND (nessun `lockModel`), failover con rotazione dell'account in caso di errore codex 429
  (nessun `markCodexScopeRateLimited`, nessun `rate_limited_until` persistito, nessuna
  cancellazione dell'affinità di sessione), `persistCodexQuotaState` (nessuna scrittura dello stato della quota,
  nessuna invalidazione della cache), `recordKeyHealthStatus` (rotatore dello stato delle chiavi
  invariato)
- Aggiornamento OAuth — sia l'aggiornamento proattivo nella base dell'executor
  (`base.ts` `execute()`, senza consumare la rotazione del token di aggiornamento), sia il
  percorso reattivo 401/403 in `chatCore` (nessuna disattivazione `expired`)
- `chat.ts` — il circuit breaker del provider e la cache della quota di 5 minuti
  (`markAccountExhaustedFrom429`) non vengono mai degradati

L'errore registrato rende visibile nella dashboard un account contrassegnato,
mentre questo continua a gestire il traffico. Nota: il record della verifica memorizza il testo dell'errore **non elaborato**
(non troncato), a differenza del troncamento `slice(0,100)` applicato nel percorso reale.

Gli operatori che utilizzano il test di tutti i modelli come strumento di manutenzione possono ripristinare il comportamento
storico (la verifica viene considerata una generazione reale) in uno dei seguenti modi:

- tramite l'impostazione `probeCanDisable` (`POST /api/settings` con
  `{"probeCanDisable": true}`, oppure modificando direttamente `key_value` nel DB), o
- tramite il feature flag **`PROBE_CAN_DISABLE=true`** (variabile di ambiente o override del DB; ha la precedenza
  sull'impostazione).

Meccanismo fail-safe: se la ricerca del flag o delle impostazioni genera un errore, l'isolamento rimane ATTIVO.

## File sorgente

| Ambito                                                   | File                                                                                                          |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tabelle dei segnali + corrispondenza                     | `open-sse/services/accountFallback.ts`                                                                        |
| Terminazione / persistenza                               | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Ambito della disabilitazione automatica                  | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Classificazione inline                                   | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Esclusione dal ripristino dello stato terminale          | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Caricamento a runtime delle parole chiave personalizzate | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Interfaccia delle impostazioni                           | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
