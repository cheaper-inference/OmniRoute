# Webhooks (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Sursa adevărului:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute poate declanșa webhook-uri HTTP la evenimentele platformei. Folosiți-le pentru a vă integra cu Slack, PagerDuty, Datadog, servicii interne de alertă sau orice receptor HTTP.

Dispecerul semnează fiecare livrare cu HMAC-SHA256, reîncearcă eșecurile tranzitorii, urmărește starea livrării per webhook și dezactivează automat punctele finale care continuă să eșueze.

## Evenimente acceptate

Tipul `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definește evenimentele acceptate:

| Eveniment                 | Incendii când                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `request.completed`       | O solicitare proxy s-a finalizat cu succes                                                                               |
| `request.failed`          | O solicitare proxy nu reușește după toate retries/fallback                                                               |
| `quota.exceeded`          | O cheie API depășește un prag budget/quota                                                                               |
| `proxy.set_aside`         | Un membru al grupului de proxy este pus deoparte după refuzuri repetate (doar tranziție)                                 |
| `proxy.pool.exhausted`    | Fiecare membru al unui grup de proxy este pus deoparte                                                                   |
| `provider.reset_redeemed` | Aplicarea automată a resetărilor bancare a valorificat un credit de resetare sau resetarea săptămânală a sesiunii Claude |
| `provider.exhausted`      | Fiecare cont al unui furnizor se răcește (cel mult o dată pentru fiecare furnizor la fiecare 10 minute)                  |
| `connection.auth_failed`  | Un cont nu a reușit autentificarea sau necesită re-autentificare (este necesar un abonament explicit)                    |
| `token.refresh_failed`    | O reîmprospătare a simbolului OAuth nu reușește pentru o conexiune la furnizor (este necesar un abonament explicit)      |
| `test.ping`               | Eveniment sintetic utilizat de punctul final al testului                                                                 |

Abonamentele acceptă `"*"` pentru evenimente standard. Adăugați `"token.refresh_failed"` în mod explicit pentru a primi alerte de reîmprospătare OAuth, inclusiv atunci când vă abonați cu `"*"`. Alertele de reîmprospătare poartă furnizorul, conexiunea ID și clasificarea `refresh_failed` fixă. Acreditările și detaliile erorilor din amonte sunt excluse.

> Notă: dispecerul API este conectat, dar site-urile de apel de producție pentru unele dintre evenimentele non-`test.ping` sunt încă în curs de aterizare. Verificați `grep dispatchEvent` pentru a vedea ce căi invocă în prezent dispecerul în versiunea dvs.

### `connection.auth_failed`

Denumește un singur cont (conexiune) al unui pool de furnizori care a eșuat autentificarea, astfel încât un operator să învețe despre o autentificare revocată în timp ce routerul continuă să servească clienții din celelalte conturi. Două surse îl trimit:

- `stage: "request"`: o solicitare live a primit un verdict de autentificare 401/403 pentru acest cont și routerul a continuat. Cel mult o dată pe cont la fiecare 10 minute. O solicitare al cărei simbol a fost reîmprospătat la timp și a cărei reîncercare a reușit nu trimite nimic.
- `needsReauth: true`: starea contului a fost mutată în `expired` (un simbol de reîmprospătare respins, un simbol de reîmprospătare lipsă, o autentificare revocată). Trimis o dată pe episod, niciodată deducat; `stage` este `"request"` atunci când o solicitare live a parcat contul și `"refresh"` pentru reîmprospătarea fundalului și verificările de sănătate. Un furnizor pensionar nu este raportat.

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

`account` este numele afișat al conexiunii sau e-mailul mascat al acesteia. `code` este un cod scurt de mașină (un cod de eroare în amonte sau clasa de eroare a lui OmniRoute); textul liber este abandonat. Sarcina utilă nu transportă niciodată jetoane, jetoane de reîmprospătare sau corpuri de răspuns în amonte.

La fel ca `token.refresh_failed`, acest eveniment nu este acoperit de un abonament `*` : un webhook îl primește numai atunci când lista de evenimente numește `connection.auth_failed`.

## Arhitectură

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Lucrătorul începe cu serverul Node.js și reia livrările în așteptare după repornire. Fiecare livrare în coadă poartă același `X-Webhook-Id` la toate încercările. O repornire după ce receptorul acceptă cererea și înainte ca SQLite să înregistreze rezultatul poate provoca o duplicare. Receptorii pot folosi ID pentru a deduplica.

## Semnarea HMAC

Când un webhook are un `secret`, OmniRoute semnează corpul JSON și trimite:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Numele anteturilor folosesc prefixul `X-Webhook-*` (nu `X-OmniRoute-*`). Valoarea semnăturii
> este `sha256=<hex>` — verificați prefixul complet.

Dacă `createWebhook` este apelată fără un secret, modulul DB generează unul
(`whsec_<48 hex>`), astfel încât toate webhook-urile sunt semnate în mod implicit.

### Verificarea la receptor

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Verificați întotdeauna folosind corpul **brut** al solicitării, înainte de orice parsare JSON.

## Politica de reîncercare și eșec

Livrările în coadă utilizează următoarea politică:

- Timeout de 10 secunde per încercare (`AbortController`).
- HTTP 2xx contează drept succes.
- HTTP 4xx și destinațiile blocate eșuează fără reîncercare. Redirecționările sunt verificate de gardianul URL de ieșire la fiecare hop.
- HTTP 5xx și erorile de rețea sunt reîncercate cu backoff exponențial: `2^attempt * 1000 ms` (1s, 2s, 4s).
- După patru încercări, livrarea este înregistrată ca eșuată.
- Fiecare livrare actualizează `last_triggered_at`, `last_status` și fie resetează, fie crește `failure_count`.
- Un webhook cu `failure_count >= 10` este dezactivat automat.

## Baza de date

Tabel `webhooks` (migrare `011_webhooks.sql`):

| Coloană             | Tip     | Note                                           |
| ------------------- | ------- | ---------------------------------------------- |
| `id`                | TEXT PK | UUID                                           |
| `url`               | TEXT    | Destinația URL                                 |
| `events`            | TEXT    | matrice JSON ; `["*"]` implicit                |
| `secret`            | TEXT    | HMAC secret (generat automat dacă nu este dat) |
| `enabled`           | INT     | 0/1; implicit la 1                             |
| `description`       | TEXT    | Etichetă umană opțională                       |
| `created_at`        | TEXT    | `datetime('now')`                              |
| `last_triggered_at` | TEXT    | Actualizat la fiecare încercare de livrare     |
| `last_status`       | INT     | starea HTTP a ultimei încercări (0 rețea = )   |
| `failure_count`     | INT     | Resetează la 0 la succes, + 1 la eșec          |

Istoricul livrărilor este persistat în tabelul `webhook_deliveries` dedicat (migrare `069_webhook_deliveries.sql`) atunci când o livrare ajunge la un rezultat final, în plus față de contoarele agregate de pe rândul `webhooks`. Tabelul `webhook_delivery_queue` stochează încărcături utile în așteptare, numărătoare de încercări și programări de reîncercări până la finalizare. Metadatele tip (Slack / Discord / Telegram / transformatoare de sarcină utilă personalizate) au fost adăugate de `070_webhooks_kind_metadata.sql`.

## REST API

Toate punctele finale necesită autentificare de gestionare (`requireManagementAuth`).

| Punct final                     | Metodă | Descriere                                      |
| ------------------------------- | ------ | ---------------------------------------------- |
| `/api/webhooks`                 | GET    | Listează webhook-uri (secrete mascate)         |
| `/api/webhooks`                 | POST   | Creați webhook                                 |
| `/api/webhooks/[id]`            | GET    | Detaliu webhook (secret complet)               |
| `/api/webhooks/[id]`            | PUT    | Actualizați câmpurile                          |
| `/api/webhooks/[id]`            | DELETE | Elimina                                        |
| `/api/webhooks/[id]/test`       | POST   | Lansați un `test.ping` (fără reîncercări)      |
| `/api/webhooks/[id]/deliveries` | GET    | Încercări recente de livrare pentru un webhook |
| `/api/webhooks/validate-url`    | POST   | Validare URL înainte de zbor (SSRF guard)      |

`GET /api/webhooks` maschează secretul `<first 10 chars>...` pentru a evita scurgerile pe paginile de listare. Utilizați `[id]` GET atunci când aveți nevoie de secret.

### Creați webhook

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

Dacă `secret` este omis, serverul generează un secret `whsec_<hex>` și îl returnează în răspuns.

### Testați webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Returnează `{ delivered, status, error }`. Nu se încearcă reîncercări — utilă pentru validarea rapidă a faptului că receptorul acceptă sarcina utilă și semnătura.

## Tablou de bord

Pagina tabloului de bord de la `/dashboard/webhooks` (consultați
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) oferă:

- Crearea/editarea webhook-urilor cu un selector de evenimente
- Indicator de stare (activ / inactiv / cu eroare) bazat pe `enabled`,
  `failure_count` și `last_status`
- Livrare de test cu un singur clic
- Comutare manuală între activat/dezactivat

## Exemple de payload-uri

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
    "message": "Livrare webhook de test de la OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Structurile câmpurilor pentru evenimentele diferite de `test.ping` sunt definite de locurile din cod care le emit; considerați obiectul `data` ca fiind compatibil cu versiuni viitoare (adăugați câmpuri, nu vă bazați pe absența lor).

## Bune practici

- **Verificați semnătura la fiecare livrare** folosind corpul brut — acest lucru previne
  solicitările POST falsificate din partea oricui ghicește URL-ul webhook-ului.
- **Răspundeți cu 2xx în aproximativ 5 secunde** — dispecerul expiră după 10 s. Receptorii
  lenți vor consuma reîncercările și vor crește `failure_count`.
- **Creați gestionari idempotenți** — reîncercările și semantica livrării cel puțin o dată
  înseamnă că pot apărea duplicate.
- **Abonați-vă minimal** — enumerați doar evenimentele pe care le consumați efectiv; `"*"` va
  adăuga costuri pentru receptorii pe care nu îi controlați.
- **Monitorizați `failure_count`** — punctele finale sunt dezactivate automat după 10
  eșecuri consecutive; reactivați-le apelând `PUT /api/webhooks/[id]` cu `enabled: true`
  după remedierea receptorului.
- **Rotiți periodic secretele** — trimiteți prin `PUT` un nou `secret`, implementați noua valoare
  pe receptor și confirmați folosind punctul final de testare.

## Consultați și

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — suprafața completă a API-ului de administrare
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantica mecanismului circuit breaker / perioadei de așteptare
  din spatele erorilor furnizorilor expuse prin `request.failed`
- Sursă: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
