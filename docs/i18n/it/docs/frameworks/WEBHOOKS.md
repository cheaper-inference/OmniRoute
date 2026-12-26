# Webhooks (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Fonte della verità:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute può attivare webhook HTTP sugli eventi della piattaforma. Usali per l'integrazione con Slack, PagerDuty, Datadog, servizi di avviso interni o qualsiasi ricevitore HTTP.

Il dispatcher firma ogni consegna con HMAC-SHA256, riprova in caso di errori temporanei, tiene traccia dello stato della consegna per webhook e disabilita automaticamente gli endpoint che continuano a fallire.

## Eventi supportati

Il tipo `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definisce gli eventi supportati:

| Evento                    | Spara quando                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | Una richiesta proxy viene completata correttamente                                                                                         |
| `request.failed`          | Dopotutto una richiesta proxy fallisce retries/fallback                                                                                    |
| `quota.exceeded`          | Una chiave API attraversa una soglia budget/quota                                                                                          |
| `proxy.set_aside`         | Un membro del pool di delega viene messo da parte dopo ripetuti rifiuti (solo transizione)                                                 |
| `proxy.pool.exhausted`    | Ogni membro dell'ambito di un pool di proxy viene messo da parte                                                                           |
| `provider.reset_redeemed` | I ripristini bancari applicati automaticamente hanno riscattato un credito di ripristino o il ripristino della sessione settimanale Claude |
| `provider.exhausted`      | Ogni account di un fornitore è in fase di raffreddamento (al massimo una volta per fornitore ogni 10 minuti)                               |
| `connection.auth_failed`  | Un account non è riuscito ad autenticarsi o necessita di una nuova autenticazione (è richiesto un abbonamento esplicito)                   |
| `token.refresh_failed`    | Un aggiornamento del token OAuth non riesce per una connessione al provider (è richiesto un abbonamento esplicito)                         |
| `test.ping`               | Evento sintetico utilizzato dall'endpoint del test                                                                                         |

Gli abbonamenti accettano `"*"` per eventi standard. Aggiungi `"token.refresh_failed"` esplicitamente per ricevere avvisi di aggiornamento OAuth, anche quando ti iscrivi con `"*"`. Gli avvisi di aggiornamento riportano il provider, la connessione ID e la classificazione `refresh_failed` fissa. Sono escluse le credenziali e i dettagli dell'errore upstream.

> Nota: il dispatcher API è cablato, ma i siti di chiamata di produzione per alcuni degli eventi non `test.ping` sono ancora in fase di atterraggio. Controlla `grep dispatchEvent` per vedere quali percorsi attualmente invocano il dispatcher nella tua versione.

### `connection.auth_failed`

Denomina l'account (connessione) di un pool di provider che non ha superato l'autenticazione, in modo che un operatore venga a conoscenza di un accesso revocato mentre il router continua a servire i client dagli altri account. Due fonti lo inviano:

- `stage: "request"`: una richiesta live ha ottenuto un verdetto di autenticazione 401/403 per questo account e il router è andato avanti. Al massimo una volta per account ogni 10 minuti. Una richiesta il cui token è stato aggiornato in tempo e il cui tentativo ha avuto esito positivo non invia nulla.
- `needsReauth: true`: lo stato dell'account è stato spostato in `expired` (un token di aggiornamento rifiutato, un token di aggiornamento mancante, un accesso revocato). Inviato una volta per episodio, mai deduplicato; `stage` è `"request"` quando una richiesta live parcheggia l'account e `"refresh"` per aggiornamenti in background e controlli di integrità. Un fornitore in pensione non viene segnalato.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` è il nome visualizzato della connessione o la sua email mascherata. `code` è un codice macchina breve (un codice di errore upstream o la classe di errore di OmniRoute); il testo libero viene eliminato. Il carico utile non trasporta mai token, token di aggiornamento o corpi di risposta upstream.

Come `token.refresh_failed`, questo evento non è coperto da un abbonamento `*` : un webhook lo riceve solo quando il suo elenco di eventi nomina `connection.auth_failed`.

## Architettura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Il lavoratore inizia con il server Node.js e riprende le consegne in sospeso dopo il riavvio. Ogni consegna in coda trasporta lo stesso `X-Webhook-Id` a tutti i tentativi. Un riavvio dopo che il ricevitore ha accettato la richiesta e prima che SQLite registri il risultato può causare un duplicato. I ricevitori possono utilizzare ID per deduplicare.

## Firma HMAC

Quando un webhook ha un `secret`, OmniRoute firma il corpo JSON e invia:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <evento>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<HMAC-SHA256 esadecimale(secret, corpo)>
```

> I nomi delle intestazioni utilizzano il prefisso `X-Webhook-*` (non `X-OmniRoute-*`). Il valore
> della firma è `sha256=<hex>` — verifica il prefisso completo.

Se `createWebhook` viene chiamato senza un secret, il modulo DB ne genera uno
(`whsec_<48 hex>`), quindi tutti i webhook sono firmati per impostazione predefinita.

### Verifica sul destinatario

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Verifica sempre rispetto al corpo **raw** della richiesta, prima di qualsiasi parsing JSON.

## Politica di tentativi e fallimenti

Le consegne in coda utilizzano la seguente policy:

- Timeout di 10 secondi per tentativo (`AbortController`).
- HTTP 2xx conta come successo.
- HTTP 4xx e le destinazioni bloccate falliscono senza riprovare. I reindirizzamenti vengono controllati dalla guardia URL in uscita ad ogni hop.
- HTTP 5xx e gli errori di rete vengono ritentati con backoff esponenziale: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Dopo quattro tentativi la consegna viene registrata come fallita.
- Ogni consegna aggiorna `last_triggered_at`, `last_status` e reimposta o incrementa `failure_count`.
- Un webhook con `failure_count >= 10` viene automaticamente disabilitato.

## Banca dati

Tabella `webhooks` (migrazione `011_webhooks.sql`):

| Colonna             | Tipo    | Note                                                          |
| ------------------- | ------- | ------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                          |
| `url`               | TEXT    | Destinazione URL                                              |
| `events`            | TEXT    | matrice JSON ; `["*"]` predefinito                            |
| `secret`            | TEXT    | segreto HMAC (generato automaticamente se non fornito)        |
| `enabled`           | INT     | 0/1; il valore predefinito è 1                                |
| `description`       | TEXT    | Etichetta umana opzionale                                     |
| `created_at`        | TEXT    | `datetime('now')`                                             |
| `last_triggered_at` | TEXT    | Aggiornato ad ogni tentativo di consegna                      |
| `last_status`       | INT     | stato HTTP dell'ultimo tentativo (0 rete = )                  |
| `failure_count`     | INT     | Reimposta su 0 in caso di successo, + 1 in caso di fallimento |

La cronologia delle consegne viene mantenuta nella tabella `webhook_deliveries` dedicata (migrazione `069_webhook_deliveries.sql`) quando una consegna raggiunge un risultato finale, oltre ai contatori aggregati sulla riga `webhooks`. La tabella `webhook_delivery_queue` memorizza i payload in sospeso, i conteggi dei tentativi e le pianificazioni dei tentativi fino al completamento. I metadati del tipo (Slack / Discord / Telegram /trasformatori di carico utile personalizzati) sono stati aggiunti da `070_webhooks_kind_metadata.sql`.

## REST API

Tutti gli endpoint richiedono l'autenticazione di gestione (`requireManagementAuth`).

| Punto finale                    | Metodo | Descrizione                                  |
| ------------------------------- | ------ | -------------------------------------------- |
| `/api/webhooks`                 | GET    | Elenca webhook (segreti mascherati)          |
| `/api/webhooks`                 | POST   | Crea webhook                                 |
| `/api/webhooks/[id]`            | GET    | Dettagli del webhook (tutto segreto)         |
| `/api/webhooks/[id]`            | PUT    | Aggiorna campi                               |
| `/api/webhooks/[id]`            | DELETE | Rimuovere                                    |
| `/api/webhooks/[id]/test`       | POST   | Lancia uno `test.ping` (nessun tentativo)    |
| `/api/webhooks/[id]/deliveries` | GET    | Tentativi di consegna recenti per un webhook |
| `/api/webhooks/validate-url`    | POST   | Convalida URL pre-volo (guardia SSRF )       |

`GET /api/webhooks` maschera il segreto di `<first 10 chars>...` per evitare perdite nelle pagine degli elenchi. Usa `[id]` GET quando hai effettivamente bisogno del segreto.

### Crea webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

Se `secret` viene omesso, il server genera un segreto `whsec_<hex>` e lo restituisce nella risposta.

### Prova il webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Restituisce `{ delivered, status, error }`. Non vengono tentati tentativi — utili per verificare rapidamente che il destinatario accetti il payload e la firma.

## Dashboard

La pagina della dashboard all'indirizzo `/dashboard/webhooks` (vedere
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) consente di:

- Creare/modificare webhook con un selettore di eventi
- Visualizzare l'indicatore di stato (attivo / inattivo / in errore) in base a `enabled`,
  `failure_count` e `last_status`
- Eseguire una consegna di test con un clic
- Attivare/disattivare manualmente i webhook

## Esempi di payload

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Consegna webhook di test da OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

La struttura dei campi per gli eventi diversi da `test.ping` è definita dai punti di chiamata che li emettono; considerare l'oggetto `data` compatibile con evoluzioni future (accettare campi aggiuntivi, senza fare affidamento sulla loro assenza).

## Procedure consigliate

- **Verificare la firma a ogni consegna** rispetto al corpo non elaborato — impedisce
  POST contraffatti da parte di chiunque riesca a indovinare l'URL del webhook.
- **Rispondere con 2xx entro ~5 secondi** — il dispatcher scade dopo 10 s. I
  destinatari lenti consumeranno i tentativi e faranno aumentare `failure_count`.
- **Rendere i gestori idempotenti** — i nuovi tentativi e la semantica di consegna
  almeno una volta implicano la possibilità di duplicati.
- **Sottoscrivere solo gli eventi necessari** — elencare solo gli eventi effettivamente utilizzati; `"*"`
  aumenterà il carico sui destinatari non controllati direttamente.
- **Monitorare `failure_count`** — gli endpoint vengono disabilitati automaticamente dopo 10
  errori consecutivi; reimpostarli chiamando `PUT /api/webhooks/[id]` con `enabled: true`
  dopo aver corretto il destinatario.
- **Ruotare periodicamente i segreti** — inviare tramite `PUT` un nuovo `secret`, distribuire il nuovo valore
  al destinatario e verificarlo tramite l'endpoint di test.

## Vedere anche

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — superficie completa dell'API di gestione
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantica di circuit breaker / cooldown
  relativa agli errori dei provider esposti tramite `request.failed`
- Sorgente: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
