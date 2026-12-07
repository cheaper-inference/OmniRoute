# Radar Free-Model Catalog (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Fonte di verità:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Limite delle evidenze del servizio ospitato:** le regole lato server descritte qui sono state verificate il
> 2026-09-01 sul server Radar intenzionalmente privato, alla revisione esatta
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Questa implementazione non è distribuita in
> questo repository OSS; la disponibilità del servizio ospitato rimane uno stato operativo separato.

Radar è un **componente aggiuntivo opzionale** che sovrappone un catalogo firmato e aggiornato di recente dei modelli gratuiti alla baseline della release (`FREE_MODEL_BUDGETS` in
`open-sse/config/freeModelCatalog.data.ts`). Esiste perché lo scenario del livello gratuito cambia
più rapidamente della cadenza delle release: i provider aggiungono, riducono o interrompono le quote
gratuite tra una release e l’altra, mentre il catalogo di base può essere aggiornato solo quando viene
pubblicata una nuova versione.

Il catalogo della release è disponibile senza una stella su GitHub. Radar aggiorna limiti e
stato al momento della lettura e può aggiungere modelli scoperti di recente tra una release e l’altra. Gli operatori
possono nascondere e ripristinare i modelli localmente. Vedi [Regole di unione della sovrapposizione al momento della lettura](#read-time-overlay-merge-rules).

---

## Stato della distribuzione

| Area             | Comportamento del client                                                                                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catalogo firmato | `RADAR_ENABLED` espone Radar. L'attivazione avvia i download lato server con verifica Ed25519, caching locale e override del modello in fase di lettura.             |
| Link di referral | Un feed firmato separatamente fornisce link fissi e campagne secondo una propria pianificazione di aggiornamento.                                                    |
| Promozioni       | Un feed firmato fornisce la pagina delle promozioni. Le schede mostrano l'importo, le condizioni, le date e lo stato della verifica.                                 |
| Intel            | Un feed firmato separato fornisce classifiche, aggiornamento del catalogo e variazioni del catalogo. La pagina Radar rimanda a Intel quando è disponibile una cache. |
| CLI              | I comandi `omniroute radar status` e `omniroute radar sync` utilizzano l'API locale.                                                                                 |

---

## Lettore degli annunci pubblici

Il lettore generico degli annunci è separato dal flag della funzionalità Radar. La Home del dashboard e
il visualizzatore del Changelog recuperano il file pubblico `news.json` del repository tramite una semplice
`GET` a `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Non inviano alcuna impostazione di Radar,
richiesta, configurazione del provider, record di utilizzo o stato locale di chiusura.

`news.json` utilizza lo schema v2 chiuso implementato da `parseNewsPayload()`:

- `schemaVersion: 2` e una raccolta `items[]` con limiti;
- valori `id` degli annunci stabili e univoci;
- campi espliciti `active` e `publishedAt` in formato ISO;
- testo in inglese obbligatorio, con testo localizzato opzionale;
- link HTTPS opzionali privi di credenziali e un'icona inclusa nell'elenco consentito;
- selezione dal più recente attivo al meno recente, fallback della lingua all'inglese e chiusura locale per ogni ID.

Il parser accetta temporaneamente la precedente forma singolare `{ active, title, message, ... }`, in modo
che i fork meno recenti possano effettuare la migrazione senza interrompere la visualizzazione del
Changelog. I feed non validi sono inattivi. La voce di lancio di Radar viene distribuita con
`active: false`; cambiarla in `true` è un'azione di rilascio separata, successiva al merge e al deploy,
e non modifica `RADAR_ENABLED` né l'opt-in indipendente alla sincronizzazione del feed.

### Gravità e scadenza (v3, opt-in)

Con il flag della funzionalità `ANNOUNCEMENT_SEVERITY_ENABLED` attivo (disattivato per impostazione
predefinita), il lettore comprende anche una rappresentazione v3 dello stesso canale, pubblicata in
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` in `src/shared/utils/releaseNotes.ts`). Con il flag
disattivato il dashboard legge solo `news.json`, esattamente come sopra, e non richiede mai il file v3.

`parseSeverityNewsPayload()` convalida lo schema v3 chiuso:

- `schemaVersion: 3`, gli stessi campi degli elementi v2, più una `severity` obbligatoria di `info`, `warning`
  o `critical` e una `expiresAt` opzionale (data e ora ISO successive a `publishedAt`);
- una voce `critical` deve contenere `expiresAt`; non è presente alcuna modale bloccante, una voce
  critica è un banner evidenziato e chiudibile;
- gli stessi limiti della v2: ID univoci, link HTTPS privi di credenziali, un'icona inclusa nell'elenco
  consentito e testo in inglese obbligatorio.

Regole di lettura (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- la richiesta v3 è una `GET` priva di credenziali, con un limite di byte (64 KiB) e un limite di tempo
  (5 s);
- un feed v3 valido è autorevole, anche quando è vuoto, quindi una revoca pubblicata in v3 non fa
  riapparire una voce v2; un file v3 non disponibile, troppo grande o non valido usa come fallback
  `news.json`;
- la v2 e la precedente forma singolare mantengono il loro comportamento e vengono lette come `info`;
- una voce è visibile quando `publishedAt <= now < expiresAt`; il dashboard rivaluta la situazione al
  successivo istante di pubblicazione o scadenza (`nextNewsTransitionMs()`), quindi un annuncio con
  durata limitata scompare da una pagina aperta senza ricaricamento o senza una nuova richiesta;
- la Home mostra un solo annuncio, ordinato per gravità e poi per data, saltando gli ID chiusi
  (la chiusura resta associata all'ID); la scheda news del Changelog mantiene l'ordine cronologico e
  indica la gravità di ogni voce.

Il file v3 deve mantenere gli stessi ID e lo stesso stato di attivazione di `news.json` (le voci di
Radar restano `active: false`); `tests/unit/news-feed-contract.test.ts` lo verifica.

---

<a id="flag-radar_enabled-default-off"></a>

## Flag: `RADAR_ENABLED` (schermate abilitate per impostazione predefinita; sincronizzazione su consenso esplicito)

Il flag di funzionalità `RADAR_ENABLED` mostra le schermate Radar per impostazione predefinita
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, categoria `policies`,
`defaultValue: "true"`). I download dei feed richiedono un consenso separato.

**Quando il flag è esplicitamente disabilitato:**

- Le letture e le scritture dell'API Radar restituiscono `404` prima dell'autenticazione, inclusi
  gli endpoint locali dello stato del modello.
- Le pagine del catalogo Radar, delle combinazioni, delle offerte e di Intel eseguono il rendering di
  `notFound()`. La configurazione guidata mostra un messaggio che indica che il flag è disabilitato quando prova a caricare un provider.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) restituisce la baseline invariata —
  stesso numero di voci, stessi valori, ogni voce contrassegnata con `origin: "baseline"` — e non
  legge mai la cache del feed.
- Ogni modulo di sincronizzazione restituisce `{ status: "disabled" }` prima di contattare il servizio del feed.

---

## La sincronizzazione dei dati è un'opzione separata — l'impegno per la privacy

L'opzione di sincronizzazione è memorizzata in `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migrazione `136_radar_cache_settings.sql`). `syncRadar()` controlla il flag e il consenso prima di contattare il servizio dei feed:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Prima dell'attivazione, lo scheduler rimane inattivo, il catalogo fornisce la baseline di rilascio e i lettori dei feed non rendono disponibili i dati e i metadati memorizzati nella cache.

Quando il flag e l'opzione sono attivi, la sincronizzazione lato server scarica i feed Radar pubblicati tramite HTTPS. La richiesta del catalogo usa `x-omniroute-radar-schema: 2`. I self-hoster possono pubblicare un artefatto v1 firmato separatamente per i client che omettono l'header dello schema.

Il servizio dei feed vede l'indirizzo IP di origine. Se autorizzi lo [sblocco con stella](#star-unlock), OmniRoute invia il token GitHub a Radar esclusivamente per verificare la stella. Invia il pass memorizzato, che contiene il tuo ID utente e il login GitHub, con ogni sincronizzazione del catalogo, delle promozioni, delle offerte o di Intel. Le richieste di stato e dei referral non trasportano alcun pass.

La sincronizzazione Radar non invia prompt, risposte, conversazioni, credenziali dei provider, traffico dei modelli, disponibilità, latenza o configurazione locale dei provider. OmniRoute verifica ogni risposta dei feed prima di memorizzarne il payload nella cache. Consulta il [modello di sicurezza](#security-model).

Lo scheduler controlla il catalogo, le offerte legacy e Intel circa una volta al giorno. Per questi feed, una versione corrispondente può rinnovare `fetchedAt` senza sostituire il payload memorizzato nella cache. Referral e promozioni hanno finestre di validità di sei ore. I referral possono anche essere aggiornati durante la lettura. Disattivare la sincronizzazione cancella le cache dei feed firmati, il pass della stella e il token GitHub. Le sostituzioni locali dei modelli vengono conservate.

---

## Regole di accesso e sicurezza mostrate prima dell’adesione

Il dashboard inattivo mostra le regole di accesso alla sincronizzazione e di privacy prima del
pulsante di adesione. Vedi [Sblocco tramite stella](#star-unlock) per le regole di accesso del server del feed.
Le promozioni con una data di fine scadono all’ora indicata nel feed.

---

## Attivazione end-to-end e configurazione guidata

1. Apri `/dashboard/radar` e seleziona **Mantieni aggiornato il catalogo**, oppure accetta
   gli aggiornamenti in tempo reale su `/dashboard/free-tiers`. Entrambe le azioni salvano il consenso con
   `POST /api/radar/settings` e `{ optIn: true }`.
2. Lascia che la pagina sincronizzi il catalogo oppure seleziona **Sincronizza ora**, quindi conferma
   la versione visualizzata e l'ora di recupero. Un `GET /api/radar/status` autenticato mostra l'opt-in
   e lo stato della cache per ogni feed. `POST /api/radar/sync-all` può aggiornare tutti i feed.
3. Apri `/dashboard/radar/setup?provider=<provider>` e segui la guida alla configurazione del provider. Salva la connessione tramite il dashboard Provider, torna a Radar e seleziona **Testa connessione**.
4. Apri `/dashboard/radar/combos` quando le connessioni ai provider compatibili sono attive.
   Esamina la famiglia suggerita e crea una combinazione.
5. Ricarica Radar e la pagina di configurazione per confermare che l'opt-in, il catalogo memorizzato nella cache e la connessione al provider persistano.

## Link al pannello di amministrazione privato

`RADAR_ADMIN_URL` aggiunge facoltativamente **Amministrazione Radar ↗** subito dopo l'elemento
Radar visibile all'utente nella sezione Costi della barra laterale. Non ha deliberatamente alcun
valore predefinito: quando la variabile non è impostata o non è valida, la barra laterale statica,
la tavolozza dei comandi e la schermata di personalizzazione della barra laterale non contengono
alcun elemento di amministrazione né alcun URL privato.

Il valore viene risolto lato server e trasmesso tramite la risposta autenticata alla gestione
`GET /api/settings` solo a una sessione del dashboard autenticata oppure al proprietario
attendibile tramite loopback durante un bootstrap locale senza accesso. L'autenticazione CLI,
dei servizi interni e tramite chiavi API con ambito di gestione non lo ricevono. Il browser valida
nuovamente la risposta prima di materializzare il link esterno, che viene aperto con
`noopener noreferrer`.

Utilizzare un URL di tunnel HTTPS o tailnet che non richieda credenziali. HTTP semplice è
accettato solo per un inoltro SSH tramite loopback, come `http://127.0.0.1:9351`; altri schemi,
credenziali incorporate, URL malformati e destinazioni HTTP remote vengono rifiutati
automaticamente, lasciando inattiva la navigazione.

---

## Modello di sicurezza

### Firma Ed25519 su byte esatti

Il payload del feed è firmato con Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) verifica la firma sul file** byte di risposta esatta** ricevuto via cavo — il carico utile non viene mai riserializzato prima della verifica, quindi una ricodifica byte per byte non può invalidare o ignorare silenziosamente il controllo della firma. L'errore di verifica (`invalid_signature`) interrompe la sincronizzazione prima che il payload venga analizzato o memorizzato nella cache.

### Rotazione + della chiave pubblica bloccata

Le chiavi pubbliche di verifica sono bloccate in `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). La chiave che firma oggi viene per prima e dopo di essa è già fissata una chiave di riserva offline, quindi una rotazione non attende il rilascio del client. Un feed verifica quando una chiave bloccata accetta la propria firma. Durante la rotazione, la nuova chiave di firma si sposta in primo piano e quella vecchia rimane finché tutti i feed memorizzati nella cache non vengono firmati nuovamente. `RADAR_FEED_PUBKEY` sostituisce l'intero array, quindi un fork non eredita la chiave di riserva.

### Sostituzioni env compatibili con fork

Due variabili di ambiente consentono a fork e self-hoster di indirizzare il client al proprio feed anziché al servizio OmniRoute predefinito. — vedere [Come ospitare autonomamente un feed](#how-to-self-host-a-feed) di seguito:

| Var                 | Scopo                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Sostituisce la base del feed URL (impostazione predefinita `https://radar.omniroute.online`).                             |
| `RADAR_FEED_PUBKEY` | Sostituisce la chiave pubblica bloccata (base64-DER SPKI o PEM), sostituendo l'array integrato con questa chiave singola. |

### Versione da pavimento

`syncRadar()` confronta lo `version` firmato di un catalogo scaricato con la versione memorizzata nella cache. `compareVersions()` legge `YYYY.MM.DD.n` un componente numerico alla volta. Una versione superiore sostituisce la cache. Una versione precedente o uguale restituisce `{ status: "stale" }` e il payload memorizzato nella cache rimane. Ciò impedisce a un endpoint del feed compromesso o configurato in modo errato di riportare un client a un payload precedente. Una versione uguale servita con lo stesso livello rinnova comunque `fetchedAt`.

Due casi di compatibilità sostituiscono la cache al floor o al di sotto:

- Un catalogo servito come `community` sostituisce un catalogo `live` memorizzato nella cache, anche quando la sua versione è precedente.
- Un catalogo dello schema v2 sostituisce un catalogo dello schema v1 memorizzato nella cache con la stessa versione e livello servito.

### Due date e perché vengono mantenute entrambe

Un feed memorizzato nella cache contiene due date distinte e confonderle è il punto centrale di mantenerle entrambe:

| Campo         | Viene da                           | Risposte                                                     |
| ------------- | ---------------------------------- | ------------------------------------------------------------ |
| `generatedAt` | il corpo del mangime firmato       | quanti anni ha** dati** È                                    |
| `fetchedAt`   | l'orologio di questa installazione | quando l'installazione ha confermato l'ultima volta la cache |

Un feed recuperato pochi minuti fa può contenere dati vecchi di settimane, quindi `fetchedAt` da solo non può dire a un operatore se la sovrapposizione è più recente della linea di base su cui si trova. Entrambi sono persistenti in `radar_feed_cache`, restituiti da `getRadarCatalog().meta` e riportati separatamente da `GET /api/radar/status`. Una riga memorizzata nella cache prima che esistesse la colonna `generated_at` (migrazione 163) viene letta come `null` — sconosciuto rimane sconosciuto anziché prendere in prestito il tempo di recupero. `radar_referrals_cache` ha mantenuto il proprio `generated_at` dalla migrazione 142.

La versione del piano sopra confronta `version`, nessuna delle due date.

La dashboard mostra `Last fetched`. Le offerte e le cache Intel memorizzano solo `fetchedAt`, quindi le loro voci in `GET /api/radar/status` omettono `generatedAt`.

### Convalida dello schema

I byte scaricati vengono analizzati e convalidati rispetto `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, uno schema Zod )** Dopo** verifica della firma. Una mancata corrispondenza dello schema restituisce `{ status: "invalid_schema" }` e la cache rimane intatta. Il payload memorizzato nella cache viene nuovamente convalidato in modo difensivo a ogni lettura (`getRadarCatalog()`) — una riga della cache danneggiata o modificata manualmente ritorna alla linea di base anziché essere servita.

### Limite dimensione risposta (10 MB)

`syncRadar()` impone a** Tappo rigido da 10 MB** sul corpo della risposta del feed — il feed firmato è un documento JSON su scala KB, quindi qualsiasi cosa oltre questo punta a uno `RADAR_FEED_URL` configurato in modo errato o ostile (o un servizio upstream spazzatura), non a un catalogo legittimo. L'applicazione avviene su due livelli:

1. Un controllo preliminare `Content-Length` salta completamente la lettura del corpo quando l'intestazione dichiara già un valore oltre il limite.
2. Un controllo totale parziale durante la lettura del corpo applica il limite anche quando `Content-Length` è assente o sottovaluta la dimensione reale — l'intestazione non è mai attendibile da sola. La concatenazione dei blocchi accumulati preserva i byte esatti necessari per il successivo controllo della firma Ed25519.

Il superamento del limite restituisce `{ status: "too_large" }` e lascia intatta la cache, seguendo lo stesso modello non distruttivo di ogni altro errore di sincronizzazione (`invalid_signature`, `invalid_schema`, `stale`).

---

## Contratto di hosting e feed

L'host Radar ufficiale è un sito statico. Pubblica file JSON firmati e non prende decisioni su richiesta sul loro contenuto. OmniRoute verifica la firma Ed25519 sugli esatti byte di risposta prima di analizzare o memorizzare nella cache un feed. Vedi [Modello di sicurezza](#security-model).

Un host di feed risponde a queste richieste. È richiesto solo il catalogo.

| Richiesta                   | Cosa OmniRoute                                                               |
| --------------------------- | ---------------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Il catalogo dei modelli gratuiti firmati.                                    |
| `GET /v1/referrals/latest`  | Il feed dei link di riferimento firmati.                                     |
| `GET /v1/promotions/latest` | Il feed delle promozioni firmate.                                            |
| `GET /v1/offers/latest`     | L'eredità firmata offre feed.                                                |
| `GET /v1/intel/latest`      | Il feed Intel firmato.                                                       |
| `GET /health`               | Lo stato del cancello stellare in `starGate`. Questa risposta non è firmata. |

Il contratto utilizza tre intestazioni.

| Intestazione                 | Direzione          | Contrarre                                                                                          |
| ---------------------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Risposta           | Firma Base64 Ed25519 dei byte esatti del corpo, su ogni feed firmato.                              |
| `x-omniroute-feed-tier`      | Risposta           | Etichetta di compatibilità. Vedi [Livelli](#tiers-community-and-live).                             |
| `x-omniroute-radar-schema`   | Richiesta catalogo | OmniRoute invia `2`. L'host ufficiale fornisce lo stesso file dello schema v2 con o senza di esso. |

### Versioni e cadenza di pubblicazione

L'editore ufficiale ricava il catalogo `version` dal verbale di pubblicazione UTC. Il formato è `YYYY.MM.DD.n`, dove `n` è 100 più i minuti trascorsi dalla mezzanotte UTC. Un minuto successivo fornisce una versione superiore, quindi ogni pubblicazione supera il [piano di versione](#version-floor) anche quando i dati del catalogo non sono cambiati. L'host ufficiale pubblica almeno una volta al giorno.

Dopo l'attivazione, OmniRoute controlla l'età delle sue cache ogni ora. Scarica nuovamente il catalogo, le offerte legacy e Intel dopo 24 ore. I referral e le promozioni hanno una finestra di sei ore.

### Campi del catalogo additivi

`totals.rowSum`, `totals.socialGatedTokensPerMonth` e `priceReference` sono aggiunte opzionali al catalogo. Se uno di essi fallisce la convalida, il client lo considera assente e accetta comunque il feed. `priceReference` è un oggetto con due numeri positivi, `yearlyUsd` e `lifetimeUsd` e una data `checkedAt` in formato `YYYY-MM-DD`.

### File con cancelli

L'editore ufficiale fornisce una riga del catalogo che elenca `gates` a `budget.kind` di `rate_only`, che non prevede alcuna assegnazione mensile. Quando la quota delimitata è nota, la riga la trasporta separatamente in `gatedTokensPerMonth`, con `gatedPoolId` facoltativo. OmniRoute utilizza tale importo solo quando la riga ha un gate diverso da `new-accounts-only`.

---

## Livelli: `community` e `live`

L'host statico pubblica un file firmato per feed. Ogni client in grado di recuperare un feed riceve lo stesso contenuto. Il livello è un'etichetta di compatibilità. L'host invia `community` con il catalogo e i referral e `live` con promozioni, offerte legacy e Intel. Lo schema del catalogo accetta comunque entrambi i valori.

Con l'applicazione delle stelle attiva, una richiesta a un feed contrassegnato da stelle richiede un passaggio valido. Se il servizio rifiuta la richiesta per mancanza di un pass valido, la sincronizzazione può restituire `star_required` e mantenere la cache esistente.

### Come OmniRoute legge il livello servito

Il livello servito proviene dall'intestazione della risposta `x-omniroute-feed-tier`. Nell'host ufficiale, il corpo del catalogo firmato dice `live` e l'intestazione dice `community`. OmniRoute si fida dell'intestazione.

Per il catalogo e i riferimenti, `parseServedTierHeader()` accetta `community` o `live`. Se l'intestazione manca o non è valida, il lettore del catalogo utilizza il campo `tier` del corpo firmato e il lettore dei riferimenti utilizza `community`. OmniRoute memorizza nella cache il valore risolto e lo mostra nella dashboard.

Le promozioni richiedono `live` nell'intestazione e restituiscono `wrong_tier` per qualsiasi altro valore. Le offerte legacy e Intel non leggono l'intestazione. Memorizzano `live` una volta accettato il feed firmato.

---

## Sblocco tramite stella

Il feed di `GET /health` restituisce `starGate` con `mode` (`off` o `enforce`) e
`enforceAfter` (un timestamp o `null`). Il gate è attualmente `off`. L'accesso
cambia solo quando il server del feed imposta `mode` su `enforce` e viene raggiunto
l'eventuale timestamp `enforceAfter`. Se `enforceAfter` è impostato su `null`,
l'applicazione viene attivata immediatamente.

Quando l'applicazione viene attivata, gli aggiornamenti del catalogo live, le
promozioni, le offerte e Intel richiedono una stella sul [repository GitHub di
OmniRoute](https://github.com/cheaper-inference/OmniRoute). Le pagine pubbliche,
i totali e la metodologia del catalogo, i referral e lo stato del feed sono
accessibili senza stella. Anche il catalogo delle release rimane disponibile.
Il routing, `/v1/models` e `auto` utilizzano il catalogo delle release.

### Autorizzazione e verifica

1. Seleziona **Sblocca con GitHub** nella dashboard Radar o Free Tiers quando
   viene visualizzata la scheda di sblocco. In un terminale, esegui
   `omniroute radar star`.
2. Inserisci il codice visualizzato in [github.com/login/device](https://github.com/login/device)
   e autorizza il dispositivo. Il flusso del dispositivo GitHub non richiede
   alcun ambito OAuth.
3. OmniRoute invia il token al server del feed Radar. Radar verifica la tua
   stella e restituisce un pass firmato. La dashboard ritenta la sincronizzazione
   quando la verifica ha esito positivo e la sincronizzazione è abilitata. Se
   Radar non trova la stella, aggiungi una stella al repository e seleziona
   **Controlla di nuovo**, oppure usa `--recheck` per riutilizzare il token
   memorizzato.

OmniRoute chiama `POST https://github.com/login/device/code` per richiedere il
codice e `POST https://github.com/login/oauth/access_token` per eseguire il
polling del token. Radar gestisce la verifica della stella del repository sul
proprio server del feed. Durante la sincronizzazione, OmniRoute tenta di
rinnovare un pass quando la scadenza è vicina o dopo che il feed segnala che è
scaduto.

### Archiviazione e rimozione

OmniRoute memorizza il pass, il token GitHub, il login e la scadenza del pass
nella tabella SQLite locale `radar_settings`. Cifra il pass e il token a riposo
quando è configurato `STORAGE_ENCRYPTION_KEY`. Senza quella chiave, li memorizza
in testo non cifrato. Il server del feed non rende persistenti il token o il
pass.

Per rimuovere l'autorizzazione, esegui `omniroute radar star --forget`, oppure
invia una richiesta autenticata `DELETE /api/radar/star` alla dashboard. Entrambe
le operazioni eliminano il pass e il token memorizzati, insieme al login e alla
scadenza del pass. Anche la disattivazione della sincronizzazione Radar li
elimina.

### Opzioni CLI

| Opzione     | Comportamento                                                                      |
| ----------- | ---------------------------------------------------------------------------------- |
| `--status`  | Mostra lo stato attuale dello sblocco.                                             |
| `--forget`  | Elimina l'autorizzazione locale.                                                   |
| `--recheck` | Verifica nuovamente la stella con il token memorizzato.                            |
| `--json`    | Scrive il risultato in formato JSON. Invia la richiesta del dispositivo su stderr. |

Usa una tra `--status`, `--forget` o `--recheck` per ogni esecuzione.
`--json` può essere combinato con una qualsiasi di queste opzioni.

### Route della dashboard locale

Queste route richiedono l'autenticazione e un flag `RADAR_ENABLED` abilitato.

| Metodo   | Route                     | Comportamento                                                          |
| -------- | ------------------------- | ---------------------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Avvia l'autorizzazione del dispositivo e restituisce il codice utente. |
| `POST`   | `/api/radar/star/poll`    | Esegue il polling dell'autorizzazione e verifica la stella.            |
| `POST`   | `/api/radar/star/recheck` | Verifica la stella usando il token salvato.                            |
| `DELETE` | `/api/radar/star`         | Elimina l'autorizzazione salvata.                                      |

## Regole di unione dell'overlay in fase di lettura

`applyFeed()` (`src/lib/radar/applyFeed.ts`) unisce il feed memorizzato nella cache **sopra** la baseline
statica **in fase di lettura**, all'interno di `getRadarCatalog()`. L'array baseline
(`FREE_MODEL_BUDGETS`) non viene mai modificato: un `MergedEntry[]` viene calcolato da zero a ogni chiamata.

Quattro regole, in ordine di precedenza:

1. **Il feed non sovrascrive mai un override locale.** Per campo: se l'operatore ha
   personalizzato un campo di una voce (mappa `localOverrides`, indicizzata da `provider:modelId`),
   il valore del feed per quel campo specifico viene ignorato: prevale il valore dell'operatore.
2. **`enabled: false` disabilita la voce, con relativa provenienza.** Una voce del feed che disattiva
   una voce imposta `enabled: false` e `disabledBy: "radar"` nel risultato unito,
   così l'interfaccia può spiegare _perché_ una voce è passata da disponibile a disabilitata.
3. **Una voce aggiunta dall'utente non presente nel feed rimane disponibile.** Le voci che esistono
   solo nella baseline (o che sono state aggiunte localmente) e non hanno una voce corrispondente nel feed
   passano senza modifiche.
4. **Una voce sottoposta a tombstone non viene mai ripristinata.** Se l'operatore ha eliminato
   esplicitamente una voce (insieme `tombstones`), il feed che aggiunge nuovamente quel `provider:modelId`
   in una versione successiva non la riporta.

I campi modificabili e i tombstone vengono persistiti in
`radar_local_model_state` (migrazione `153_radar_local_model_state.sql`). L'adapter DB pubblico
(`src/lib/db/radar.ts`) converte queste righe nella mappa `localOverrides` e nell'insieme `tombstones`
utilizzati da `applyFeed()`; in produzione `getRadarCatalog()` carica questo stato dopo il superamento
dei gate relativi a flag, cache e schema. Solo `displayName` ed `enabled` sono modificabili dall'operatore.
L'identità del provider/modello, la provenienza del feed, la quota, le funzionalità, i ToS
e i dati di configurazione non possono essere scritti tramite questa superficie.

La dashboard espone quattro azioni locali:

- **Modifica** cambia il nome visualizzato locale e lo stato enabled.
- **Reimposta modifiche locali** cancella entrambi i campi modificabili senza modificare un tombstone.
- **Nascondi** crea un tombstone, impedendo agli aggiornamenti successivi del feed di ricreare la riga.
- **Ripristina** rimuove il tombstone; qualsiasi override salvato separatamente rimane attivo.

Un feed `enabled: false` resta l'eccezione di sicurezza: prevale su un valore locale
`enabled: true` obsoleto, mantiene disabilitata la voce unita e registra `disabledBy: "radar"`.

Le pubblicazioni del catalogo utilizzano `schemaVersion: 2`. `contextWindow` e ciascuno tra `tools`, `vision` e
`thinking` sono indipendentemente `number | null` / `boolean | null`: `null` significa sconosciuto, mentre
`false` significa che una fonte ufficiale del provider, confermata da D16, indica esplicitamente che la funzionalità è assente.
I flag interni del registro/modello di OmniRoute non vengono mai promossi direttamente a fatti del feed. Il client
accetta ancora gli snapshot v1; poiché il builder precedente usava `false` come segnaposto per l'assenza, `false` nella v1 viene
normalizzato come sconosciuto, mentre `true` nella v1 rimane un dato fattuale. Le versioni dello schema sconosciute
producono un fallimento sicuro e l'ultima cache valida rimane disponibile. Ogni modello v2 con un context/capability non nullo
deve contenere un `metadataEvidenceUrls[]` HTTPS privo di credenziali; in caso contrario la validazione dello schema fallisce
e la cache non viene sostituita. La tabella del catalogo visualizza tutti e tre gli stati come `✓`, `✕` e `?`.

### Combinazioni guidate e accesso MCP

I valori `familyId` confermati sopravvivono all'overlay in fase di lettura e alimentano il modulo puro
`buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Una famiglia viene suggerita
solo quando almeno due provider distinti dispongono di connessioni attive ed espongono l'ID modello curato esatto.
I modelli disabilitati, i provider inattivi, gli ID modello mancanti, le famiglie singole e le corrispondenze
ambigue di alias/prefisso producono un fallimento sicuro. I suggerimenti utilizzano la strategia `priority`
esistente, ordinando prima il budget mensile ricorrente più elevato; l'interfaccia li crea solo tramite
`POST /api/combos`.

L'interfaccia guidata si trova in `/dashboard/radar/combos`. Legge esclusivamente gli endpoint locali
`GET /api/radar/catalog` e `GET /api/combos/builder/options`. Non attiva mai la sincronizzazione Radar,
non legge le credenziali dei provider e non scrive direttamente nel database delle combinazioni.

I client MCP possono leggere la stessa proiezione locale con `omniroute_radar_catalog` (`read:radar`). I
filtri opzionali `provider`, `familyId` ed `enabledOnly` vengono valutati dopo una singola lettura locale di
`GET /api/radar/catalog`. Il suo output chiuso include i metadati del catalogo, oltre a provider/modello,
nome visualizzato, `familyId`, quota, funzionalità, stato enabled, origine e `disabledBy`; URL e passaggi di configurazione,
connessioni, indirizzi e-mail, chiavi e dati di referral non vengono mai restituiti. Questo strumento è
di sola lettura e non invoca mai `/api/radar/sync`.
Quando il feed memorizzato nella cache è precedente al catalogo installato, `meta.olderThanRelease` è `true` e
lo strumento restituisce i modelli del catalogo installato con gli override locali e i tombstone applicati.

### Indicatori di provenienza

Ogni voce unita contiene un campo `origin` che l'interfaccia visualizza come badge:

- `"baseline"` — invariato dal catalogo statico della release.
- `"radar"` — uno o più campi sono stati aggiornati dal feed.
- `"local"` — l'operatore ha almeno un override locale su questa voce (gli
  override locali prevalgono sempre sul feed secondo la regola 1, indipendentemente da ciò che indica il feed).

---

## Superfici locali — mai un proxy dei feed

Le famiglie di route Radar locali riportate di seguito alimentano l'interfaccia utente in `src/app/api/radar/`:

| Route                                 | Metodo | Scopo                                                                                                                                  |
| ------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Restituisce il catalogo unito (`getRadarCatalog()`) dalla cache locale.                                                                |
| `/api/radar/sync`                     | POST   | Attiva `syncRadar()` lato server; restituisce lo stato risultante.                                                                     |
| `/api/radar/settings`                 | GET    | Restituisce `{ optIn }`.                                                                                                               |
| `/api/radar/settings`                 | POST   | Imposta l'opt-in da `{ optIn: boolean }`.                                                                                              |
| `/api/radar/referrals`                | GET    | Restituisce `{ fixed, campaigns, tier }` dalla cache locale — vedi [Link di referral](#referral-links-free-credits) di seguito.        |
| `/api/radar/promotions`               | GET    | Restituisce `{ promotions, meta }` dalla cache locale delle promozioni.                                                                |
| `/api/radar/promotions/sync`          | POST   | Esegue `syncRadarPromotions()` lato server quando l'opt-in è attivo.                                                                   |
| `/api/radar/promotions/{id}/feedback` | POST   | Invia un voto anonimo `works` o `ended` quando l'opt-in alla sincronizzazione Radar è attivo.                                          |
| `/api/radar/offers`                   | GET    | Restituisce le voci attive dalla cache legacy delle offerte.                                                                           |
| `/api/radar/offers/sync`              | POST   | Esegue `syncRadarOffers()` lato server quando l'opt-in è attivo.                                                                       |
| `/api/radar/intel`                    | GET    | Restituisce gli Intel locali verificati e i relativi metadati della cache.                                                             |
| `/api/radar/intel/sync`               | POST   | Attiva `syncRadarIntel()` lato server quando l'opt-in è attivo.                                                                        |
| `/api/radar/status`                   | GET    | Restituisce lo stato locale di sola lettura delle impostazioni e della cache per catalogo, referral, offerte e Intel, senza segreti.   |
| `/api/radar/sync-all`                 | POST   | Esegue lato server la sincronizzazione di catalogo, referral, offerte legacy, promozioni e Intel. Restituisce uno stato per ogni feed. |
| `/api/radar/local-model-state`        | GET    | Elenca le sostituzioni persistite e i tombstone per i controlli di modifica/ripristino.                                                |
| `/api/radar/local-model-state`        | PATCH  | Imposta o cancella i campi di sostituzione convalidati `displayName`/`enabled`.                                                        |
| `/api/radar/local-model-state`        | PUT    | Crea o rimuove un tombstone con `{ provider, modelId, tombstoned }`.                                                                   |
| `/api/radar/local-model-state`        | DELETE | Cancella i campi di sostituzione modificabili preservando eventuali tombstone.                                                         |

Il browser comunica con il server OmniRoute locale. I download dei feed vengono eseguiti lato server in
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` e
`intelSync.ts`.

Tutti gli endpoint Radar restituiscono `404` quando `RADAR_ENABLED` è disattivato (vedi
[Flag](#flag-radar_enabled-default-off) sopra) e instradano le risposte di errore tramite
`buildErrorBody()`/`sanitizeErrorMessage()` secondo la regola di sanificazione degli errori
valida per l'intero repository
(`docs/security/ERROR_SANITIZATION.md`).

### Autenticazione

Tutti gli endpoint Radar richiedono l'autenticazione tramite `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — un cookie di sessione della dashboard o una
chiave API con ambito di gestione, lo stesso controllo che protegge il resto di `/api/settings/*`.
Il controllo `404` per il flag disattivato viene sempre eseguito **prima** del controllo di autenticazione, quindi un'installazione con `RADAR_ENABLED`
disattivato rimane byte-identica (nessuna richiesta di autenticazione solo per scoprire che la superficie non esiste);
quando il flag è attivo, una richiesta non autenticata riceve `401` prima di qualsiasi lettura o
scrittura nel database.

`GET /api/free-tier/summary` fornisce il catalogo del piano gratuito utilizzato dalla dashboard.
Un overlay Radar aggiornato è disponibile per ogni chiamante. Il catalogo della release viene utilizzato come
fallback quando non è disponibile un overlay aggiornato.
I totali esistenti e `perModel` rispettano `?excludeTosAvoid=1`. L'utilizzo dell'istanza
e i token rimanenti sono disponibili solo con autenticazione.

- `source` fornisce il `kind` (`release` o `radar`), `version`,
  `generatedAt` e `servedAt` del catalogo in UTC. Per una release, `version` è `null` e
  `generatedAt` è la data di elaborazione del catalogo della release.
- `realTokens` conta i token ricorrenti idonei, contando una sola volta ogni quota condivisa,
  ed escludendo le voci ToS-`avoid`. `socialGatedTokens` indica il totale separato
  soggetto a gate sociali. Entrambi usano il catalogo distribuito e applicano le regole
  pubbliche per i dati principali indipendentemente dal filtro della query.
- `rowSum` contiene il metodo `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` e `retiredShare`. Somma le quote ricorrenti riga per riga, comprese le
  offerte idonee terminate. `rowSumSource` identifica il feed o il calcolo della release.
  Un metodo del feed mancante o non supportato usa il calcolo della release. I client
  dovrebbero visualizzare la somma delle righe accanto a `realTokens` solo quando
  `rowSumSource` corrisponde a `source.kind`.
- `priceReference` è `{ yearlyUsd, lifetimeUsd, checkedAt }` quando il feed Radar
  distribuito include un riferimento valido. Altrimenti è `null`. `checkedAt` usa
  `YYYY-MM-DD`.
- Ogni riga `perModel` include `inRelease` per indicare l'appartenenza al catalogo
  distribuito dei modelli gratuiti e `routable` per indicare l'appartenenza del provider
  al registro locale.
- `activePromotions` restituisce `{ tokens, count, nextExpiry, asOf }` dalla cache
  locale delle promozioni. È `null` quando Radar è disabilitato o la cache non è
  disponibile. Le regole di idoneità sono elencate in [Promozioni](#promotions).

### Come inviare una segnalazione di promozione

Usa il [modulo GitHub per le segnalazioni di promozioni Radar](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
per segnalarci un'offerta di un provider. Inserisci il nome del provider, il link all'offerta sul
suo sito e ciò che include l'offerta. Se il provider non ha una pagina dedicata all'offerta,
inserisci il link alla sua homepage e spiega nei dettagli dove hai visto l'offerta.

Aggiungi la data di fine, se la conosci, indica dove hai visto l'offerta e aggiungi un link
a una fonte separata, se ne hai uno. Completa entrambe le conferme. La casella relativa alla
ricompensa è facoltativa.
I campi relativi al link di referral e ai termini del programma di referral sono entrambi
facoltativi e pubblici.

Una persona verifica ogni segnalazione prima che qualsiasi offerta venga pubblicata.

### Politica del club delle offerte

1. Un post è una segnalazione, non una prova. Verifichiamo ogni offerta prima di inserirla nell'elenco. Se la troviamo sul sito ufficiale del provider, le assegniamo il badge "Verificata" e la data in cui l'abbiamo verificata. Se non riusciamo a trovarla lì, può comunque essere inserita nell'elenco, contrassegnata come non verificata.
2. Cosa viene accettato: crediti di registrazione, crediti ricorrenti, promozioni a tempo limitato, modelli gratuiti per un periodo limitato, bonus del programma di referral ufficiale di un provider e offerte che abbiamo negoziato direttamente.
3. Cosa non viene mai accettato: codici di terze parti, chiavi condivise, link abbreviati, link al di fuori del dominio del provider, trucchi per usare più account, scappatoie per la fatturazione, offerte che richiedono di "connettere il proprio wallet" e qualsiasi cosa che richieda software di terze parti. Solo offerte reali. Nessun trucco.
4. Alcuni link sono link di referral. La maggior parte sono nostri. Se suggerisci un'offerta che approviamo e invii il tuo link di referral insieme a essa, mostriamo il tuo link su quell'offerta per 7 giorni, purché i termini del programma consentano la pubblicazione pubblica. Dopodiché, l'offerta torna al nostro link o alla pagina ufficiale. Ogni link di referral riporta la dicitura "Link di referral" accanto al pulsante, con il link ufficiale al suo fianco. Inseriamo nell'elenco solo i programmi di referral i cui termini consentono la pubblicazione pubblica.
5. Le promozioni non modificano i nostri numeri relativi ai token gratuiti. Mentre una promozione è attiva, viene mostrata come elemento aggiuntivo etichettato oltre al numero ufficiale e scompare al termine della promozione. Nel conteggio dell'elemento aggiuntivo rientrano solo le promozioni espresse dal provider in token. I crediti in dollari restano espressi in dollari.
6. I bot trovano soltanto le offerte. Una persona approva ciascuna offerta, una alla volta. Un bot rimuove un'offerta solo quando scade o quando la pagina verificata risulta irraggiungibile due volte consecutive.
7. Per impostazione predefinita non conserviamo il nome, l'handle o il testo di chi ha inviato una segnalazione. Vuoi una ricompensa? Seleziona la casella nel modulo di segnalazione, aggiungi il tuo link di referral o fai entrambe le cose. La prima persona a inviare un'offerta che si rivela valida riceve una ricompensa quando l'offerta diventa attiva. Un link di referral che invii resta sull'offerta per 7 giorni (vedi il punto 4) e tutto ciò che il programma paga per le registrazioni effettuate tramite quel link spetta a te. Entrambi i campi relativi al referral sono pubblici, come il resto della segnalazione.
8. Chiunque può contrassegnare un'offerta come "Funziona" o "Terminata". I conteggi vengono visualizzati sulla scheda e ripartono da zero ogni volta che verifichiamo nuovamente l'offerta. Tre o più voti "Terminata", in numero superiore a quelli "Funziona", portano l'offerta in cima alle nostre verifiche e aggiungono una nota "Stiamo verificando". I voti non rimuovono mai un'offerta. Non memorizziamo chi ha votato. Un voto conserva solo un ID offuscato e il limite anti-abuso conserva una forma offuscata del tuo indirizzo IP per 10 minuti.

---

## Promozioni

Apri **Promozioni** in Radar per visualizzare le offerte del feed firmato `GET /v1/promotions/latest`.
La pagina del dashboard è `/dashboard/radar/offers`. Nasconde le voci al loro orario di
fine e mostra le date di inizio e fine quando il feed le fornisce.

Ogni scheda elenca le condizioni, inclusi i requisiti come una carta o un numero di telefono
obbligatori. Le offerte disponibili solo all'interno dello strumento di un provider riportano
il badge **Solo all'interno dello strumento**. Le schede mostrano **Verificata sulla pagina del provider**
oppure **Non verificata** in base a `verified`.
La data della verifica viene visualizzata separatamente dopo **Verificata sulla pagina del provider il**
oppure **Verificata manualmente il**, a seconda del metodo di verifica.
I crediti indicati in dollari vengono visualizzati in dollari.
Quando una scheda contiene un link referral, **Link referral** appare accanto a **Registrati**.
Il link **Pagina ufficiale (nessun referral)** si trova accanto ad esso.

Il browser legge `GET /api/radar/promotions` per caricare la cache locale. Può richiedere un
aggiornamento tramite `POST /api/radar/promotions/sync`. `syncRadarPromotions()` scarica il
feed dopo l'opt-in e verifica la firma prima di analizzare e memorizzare nella cache il payload.
Lo scheduler orario aggiorna la cache delle promozioni quando ha almeno sei ore.
Una versione del feed uguale aggiorna l'ora di recupero. Un aggiornamento non riuscito lascia
disponibile la cache.

`GET /api/free-tier/summary` conta separatamente le promozioni attive in `activePromotions`.
Un'offerta è idonea se è iniziata, ha una data di fine futura, fornisce token API e non ha
requisiti. La somma considera gli importi di token giornalieri, mensili e una tantum.
Gli importi giornalieri utilizzano 30 giorni. Per ogni provider, la somma prende l'importo
idoneo più elevato. Entrambi gli stati di verifica possono essere idonei. Il valore ricorrente,
`rowSum` e `socialGatedTokens` vengono calcolati dal catalogo dei piani gratuiti.

## Radar Intel, badge sostenitore e CLI

Intel è un artefatto firmato disponibile presso `GET /v1/intel/latest`. Il `RadarIntelFeedSchema` chiuso accetta
solo classifiche ELO di proprietà di Radar, derivate dal curatore privato a partire da confronti confermati, e differenze
fattuali di età/conteggio del catalogo derivate da snapshot firmati del catalogo. La metodologia è fissata con una
valutazione iniziale di 1000 e K=32. Una classifica vuota è valida quando non è stato confermato alcun confronto; il client
non ne sintetizza mai una.

`syncRadarIntel()` scarica il feed pubblico dopo l'opt-in e verifica i byte esatti della risposta con Ed25519 prima della
validazione dello schema. Una versione più recente sostituisce lo snapshot locale, mentre una versione uguale aggiorna
solo l'ora di recupero. Un `404` upstream restituisce `{ status: "unpublished" }` e cancella la cache Intel. Gli altri errori
HTTP mantengono la cache. La pagina principale di Radar mostra il link Intel quando lo stato locale segnala la disponibilità
di una cache. L'apertura diretta di `/dashboard/radar/intel` mostra lo stato vuoto quando non è disponibile alcuno snapshot.

Il badge `radar-supporter` riconosce i primi sostenitori di Radar. I riconoscimenti esistenti restano registrati. La
sincronizzazione di Radar non assegna più il badge.

La CLI espone `omniroute radar status` e `omniroute radar sync`. Entrambi comunicano con l'API OmniRoute locale. `status`
legge `GET /api/radar/status`. `sync` invia una sola `POST /api/radar/sync-all` e stampa il risultato per ogni feed.

---

## Link di referral (crediti gratuiti)

Radar sincronizza i link di referral dal feed autonomo `GET /v1/referrals/latest` secondo
una propria pianificazione. Il feed è aperto senza una stella su GitHub.

```ts
// Corpo della risposta GET /v1/referrals/latest (firmato con Ed25519, stessa chiave
// fissata del feed del catalogo):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministico: max(updatedAt) tra i link di referral
                                  // perciò due richieste identiche producono esattamente gli
                                  // stessi byte/la stessa firma
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure estende RadarReferral con campi di divulgazione facoltativi.
```

Il corpo non contiene alcun campo `tier`. L'header di risposta
`x-omniroute-feed-tier` è l'origine del tier fornito
(`referralsSync.ts::syncRadarReferrals`); un header assente/non riconosciuto degrada a
`"community"`, l'ipotesi con il minor numero di privilegi. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) valida l'intero corpo. Entrambi gli elenchi usano
`RadarReferralWithDisclosureSchema`, che estende `RadarReferralSchema` con i campi
facoltativi `officialUrl`, `userBenefit`, `projectBenefit` e `termsUrl`. Il parser ignora
un campo facoltativo malformato e conserva il resto della voce. Ogni URL di referral deve
usare HTTPS.

Il campo `referrals` INCORPORATO NEL VECCHIO catalogo su `RadarFeedSchema`
(`feedSchema.ts`) viene mantenuto per la compatibilità all'indietro con i feed del catalogo
già memorizzati nella cache, ma `getRadarReferrals()` non lo legge più — consulta
[Accessor](#accessor) di seguito.

### Sincronizzazione

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) è l'UNICO modulo che
accede alla rete per i referral e rispecchia esattamente il contratto di `syncRadar()`: flag
disattivato → `disabled`; opt-in false → `opt_out`; scarica
`${RADAR_FEED_URL}/v1/referrals/latest`
(stesse sostituzioni fork di `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` del catalogo), verifica la
firma Ed25519 sugli esatti byte della risposta (`verifyFeedBytes`), valida rispetto a
`RadarReferralsFeedSchema` e memorizza nella tabella
`radar_referrals_cache` (migrazione `142_radar_referrals_cache.sql`) — una tabella
completamente separata da `radar_feed_cache` del catalogo. Un limite di 10 MB sulla risposta
e un limite inferiore `generatedAt` rifiutano un feed in arrivo più vecchio di quello in
cache, proteggendo dalla riproduzione di un artefatto firmato precedente. Un timestamp
uguale viene accettato: il server assegna intenzionalmente alle varianti di referral
community e live lo stesso `generatedAt` deterministico, quindi il payload firmato e il tier
fornito possono cambiare senza che cambi l'insieme di link sottostante. Non genera mai
eccezioni — restituisce sempre un oggetto di stato; gli errori non contengono mai uno stack
trace in `reason`.

Due trigger mantengono aggiornata la cache dei referral, entrambi indipendenti dalla
cadenza di 24 ore del catalogo:

- **Sincronizzazione alla lettura** — dopo l'opt-in, `GET /api/radar/referrals` chiama
  `syncRadarReferrals()` inline ogni volta che la cache manca o ha almeno
  `REFERRALS_STALE_MS` di anzianità (6 ore, `shouldSyncReferralsOnRead()`), prima di
  fornire la risposta. Questo rende i link fissi "sempre aggiornati" già al caricamento
  successivo della dashboard, senza attendere alcun timer in background.
- **Sincronizzazione secondaria dello scheduler** — `radarSchedulerTick()`
  (`scheduler.ts`) valuta indipendentemente la scadenza dei referral allo stesso tick
  orario usato per il catalogo, chiamando `syncRadarReferrals()` quando necessario. Viene
  eseguita indipendentemente dal fatto che il catalogo sia a sua volta in scadenza durante
  quel tick e non modifica mai la forma di `RadarTickResult` (solo un effetto collaterale
  best-effort, ignorato in caso di errore).

### Accessor

`src/lib/radar/index.ts` esporta due accessor di sola lettura. Restituiscono risultati vuoti
quando il flag è disattivato, la sincronizzazione non ha il consenso oppure la cache manca
o non è valida.

- `getRadarReferrals()` legge i link fissi e le campagne da `radar_referrals_cache` e li
  valida con `RadarReferralsFeedSchema`. `filterLiveCampaigns()` conserva le campagne
  senza una data di fine e quelle il cui `validUntil` è nel futuro. Una campagna scompare
  dalla risposta al momento della sua scadenza.
- `getDefaultReferralFor(provider)` → il referral `fixed` con `isDefault: true` per
  quel provider, oppure `null`. Considera solo `fixed` — una campagna non viene mai usata
  come link "predefinito" di un provider.

La regola effettiva che stabilisce "quale referral è predefinito per un provider" risiede in
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), una piccola funzione pura **senza
import DB** — è sicuro importarla in un componente `"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (in `index.ts`) caricano `@/lib/db/radar` e pertanto rimangono
solo lato server; la dashboard dei provider importa direttamente `referrals.ts` invece di
`index.ts` (vedi sotto) per evitare di includere `better-sqlite3` nel browser.

### `GET /api/radar/referrals`

Segue lo stesso identico ordine dei gate di ogni altra route Radar: `RADAR_ENABLED` disattivato →
`404` (controllato per primo, inerzia identica a livello di byte); non autenticato → `401`;
altrimenti attiva una sincronizzazione alla lettura (vedi sopra) quando obsoleta, quindi
restituisce `200` con `{ fixed, campaigns, tier }` — `tier` proviene direttamente dalla
riga della cache (eventualmente appena aggiornata) ed è puramente informativo. Non
fa mai da proxy diretto al server del feed — il codice sorgente della route non contiene
alcuna chiamata `fetch(`; la rete viene utilizzata esclusivamente all'interno di
`syncRadarReferrals()`, secondo lo stesso principio di utilizzo della sola cache locale di
`/api/radar/catalog`.

### Interfaccia della dashboard — scheda "Crediti gratuiti" su `/dashboard/radar`

Riutilizza la pagina Radar esistente (`src/app/(dashboard)/dashboard/radar/page.tsx`) come
seconda scheda invece di una nuova route — una superficie di routing/i18n più ridotta per
una funzionalità che è una variazione dei dati già recuperati dalla pagina. Dopo aver
effettuato l'opt-in, la barra delle schede offre **Catalogo** (tabella esistente) e
**Crediti gratuiti**:

- Le schede il cui `requiredAction` inizia con `Referral link · Prefer no referral?` mostrano
  **Link referral** accanto a **Iscriviti**, con **Pagina ufficiale (senza referral)** accanto.
  Il link ufficiale è l'azione principale quando `userBenefit` è assente o `null`. I termini
  del programma hanno un proprio link quando disponibile.
- Le schede la cui azione inizia con `No referral ·` mostrano solo il link ufficiale. Le
  schede legacy mostrano le istruzioni esistenti e un link **Riscatta crediti**.
- Le campagne mostrano la data di fine quando presente. I link si aprono in una nuova scheda con `noopener noreferrer`.

### Intestazione del provider

Il nome del provider rimanda al sito web ufficiale. Quando è disponibile un referral,
`ReferralDisclosure` mostra **Link referral** accanto a **Iscriviti**. La pagina ufficiale
è l'azione principale. I termini del programma hanno un proprio link quando disponibile.

`ProviderDetailPageClient` legge l'elenco fisso da `GET /api/radar/referrals`.
Una voce Radar fornisce i link dell'intestazione quando il suo tipo è `fixo`, `isDefault` è true,
`referralDisclosureOf(requiredAction)` restituisce `"referral"` e `officialUrl` è
presente. Il relativo URL ufficiale e il referral hanno la precedenza sui link del catalogo.

Se nessuna voce Radar è idonea, `resolveProviderHeaderLinks()` usa il
`website` del catalogo e il `referral` facoltativo. Questo copre un Radar disabilitato, una
sincronizzazione senza consenso, una cache vuota e un provider senza referral predefinito.
I link degli sponsor legacy usano l'URL del catalogo.

`ProviderSchema` convalida il campo facoltativo `referral` nelle costanti dei provider:

- `url` è l'URL HTTPS del referral.
- `userBenefitKey` è una chiave nei messaggi dell'interfaccia utente in inglese oppure `null`.
- `termsUrl` è l'URL HTTPS obbligatorio per i termini del programma.

## Come ospitare autonomamente un feed

Un fork o un self-hoster che desidera il pieno controllo sul catalogo può pubblicare il proprio feed senza toccare il codice cliente. Qualsiasi host statico che imposta le intestazioni di risposta per percorso può servirlo.

1. Costruisci un catalogo JSON che soddisfi `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) con `schemaVersion: 2`. Assegna a ogni nuova istantanea uno `version` più alto di quello precedente. Vedi [Versione da pavimento](#version-floor).
2. Firma i byte esatti del file con una coppia di chiavi Ed25519. Servi il file su `GET /v1/catalog/latest` con la firma base64 nell'intestazione della risposta `x-omniroute-feed-signature`. Pubblica insieme il file e la sua firma, perché OmniRoute rifiuta un corpo che non corrisponde alla sua firma. Imposta anche `x-omniroute-feed-tier` su `community`. Senza quell'intestazione, OmniRoute utilizza il campo `tier` del corpo firmato. OmniRoute invia `x-omniroute-radar-schema: 2` con la richiesta di catalogo e un host statico può ignorarlo.
3. Imposta `RADAR_FEED_URL` sulla nuova base URL e `RADAR_FEED_PUBKEY` sulla chiave pubblica corrispondente (base64-DER SPKI o PEM) — vedi il [riferimento env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Con le schermate Radar abilitate, accedi tramite `POST /api/radar/settings` (`{ optIn: true }`).

Non sono necessarie altre modifiche al codice — `verifyFeedBytes()` rileva automaticamente l'override (`getFeedPublicKeys()` in `src/lib/radar/pinnedKeys.ts`) e il confronto delle versioni, la convalida dello schema e le regole di unione si applicano in modo identico a un feed self-hosted.

I link di riferimento (vedi [Link di riferimento (crediti gratuiti)](#referral-links-free-credits) sopra) sono un artefatto separato e opzionale: un fork che serve solo `/v1/catalog/latest` funziona ancora completamente — `syncRadarReferrals()` degrada a `{ status: "error" }` su uno `404` da `/v1/referrals/latest` e la cache rimane semplicemente vuota, quindi `GET /api/radar/referrals` continua a restituire `{ fixed: [], campaigns: [], tier: null }` invece di fallire il resto della pagina. Per offrire anche collegamenti di riferimento, servire `GET /v1/referrals/latest` soddisfacente `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) e firmarlo con la stessa coppia di chiavi Ed25519 del feed del catalogo.

Le promozioni utilizzano l'artefatto `GET /v1/promotions/latest` opzionale. Servire la forma accettata da `parseRadarPromotionsFeed()` in `src/lib/radar/promotionsSchema.ts`. Imposta l'intestazione della risposta `x-omniroute-feed-tier` su `live` e firma i byte esatti con la stessa chiave.

Intel è opzionale allo stesso modo. Un self-hoster può servire `GET /v1/intel/latest` utilizzando `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) e firmare i byte esatti con la chiave Ed25519 condivisa. Un `404` da questo endpoint cancella la cache Intel locale.

---

## Documentazione correlata

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — il modello di risposta agli errori seguito dalle route `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) — riferimento per `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.
