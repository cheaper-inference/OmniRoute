# Webhooks (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Πηγή αλήθειας:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute μπορεί να ενεργοποιήσει HTTP webhooks σε εκδηλώσεις πλατφόρμας. Χρησιμοποιήστε τα για ενσωμάτωση με Slack, PagerDuty, Datadog, εσωτερικές υπηρεσίες ειδοποίησης ή οποιονδήποτε δέκτη HTTP.

Ο διεκπεραιωτής υπογράφει κάθε παράδοση με HMAC-SHA256, επαναλαμβάνει τις παροδικές αποτυχίες, παρακολουθεί την υγεία παράδοσης ανά webhook και απενεργοποιεί αυτόματα τα τελικά σημεία που αποτυγχάνουν συνεχώς.

## Υποστηριζόμενες εκδηλώσεις

Ο τύπος `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) ορίζει τα υποστηριζόμενα συμβάντα:

| Συμβάν                    | Φωτιές όταν                                                                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Ένα αίτημα με πληρεξούσιο ολοκληρώνεται με επιτυχία                                                                                               |
| `request.failed`          | Ένα αίτημα μεσολάβησης αποτυγχάνει μετά από όλα retries/fallback                                                                                  |
| `quota.exceeded`          | Ένα κλειδί API διασχίζει ένα όριο budget/quota                                                                                                    |
| `proxy.set_aside`         | Ένα μέλος της ομάδας μεσολάβησης παραμερίζεται μετά από επανειλημμένες αρνήσεις (μόνο μετάβαση)                                                   |
| `proxy.pool.exhausted`    | Κάθε μέλος του πεδίου συγκέντρωσης μεσολάβησης έχει παραμεριστεί                                                                                  |
| `provider.reset_redeemed` | Η αυτόματη εφαρμογή επαναφορών τραπεζικού λογαριασμού εξαργύρωσε μια επαναφορά πίστωσης ή την επαναφορά της εβδομαδιαίας περιόδου σύνδεσης Claude |
| `provider.exhausted`      | Κάθε λογαριασμός ενός παρόχου κρυώνει (το πολύ μία φορά ανά πάροχο κάθε 10 λεπτά)                                                                 |
| `connection.auth_failed`  | Ο έλεγχος ταυτότητας ενός λογαριασμού απέτυχε ή χρειάζεται εκ νέου έλεγχος ταυτότητας (απαιτείται ρητή συνδρομή)                                  |
| `token.refresh_failed`    | Μια ανανέωση διακριτικού OAuth αποτυγχάνει για σύνδεση παρόχου (απαιτείται ρητή συνδρομή)                                                         |
| `test.ping`               | Συνθετικό συμβάν που χρησιμοποιείται από το τελικό σημείο δοκιμής                                                                                 |

Οι συνδρομές δέχονται `"*"` για τυπικές εκδηλώσεις. Προσθέστε ρητά `"token.refresh_failed"` για να λαμβάνετε ειδοποιήσεις ανανέωσης OAuth, ακόμη και όταν εγγράφεστε με `"*"`. Οι ειδοποιήσεις ανανέωσης φέρουν τον πάροχο, τη σύνδεση ID και τη σταθερή ταξινόμηση `refresh_failed`. Εξαιρούνται τα διαπιστευτήρια και τα στοιχεία σφάλματος ανάντη.

> Σημείωση: ο αποστολέας API είναι ενσύρματο, αλλά οι ιστότοποι κλήσης παραγωγής για ορισμένα από τα συμβάντα που δεν ανήκουν `test.ping` εξακολουθούν να προσγειώνονται. Ελέγξτε `grep dispatchEvent` για να δείτε ποιες διαδρομές καλούν αυτήν τη στιγμή τον διεκπεραιωτή στην κυκλοφορία σας.

### `connection.auth_failed`

Ονομάζει τον έναν λογαριασμό (σύνδεση) μιας ομάδας παρόχου που απέτυχε στον έλεγχο ταυτότητας, έτσι ένας χειριστής μαθαίνει για μια ανακληθείσα σύνδεση ενώ ο δρομολογητής συνεχίζει να εξυπηρετεί πελάτες από τους άλλους λογαριασμούς. Δύο πηγές το στέλνουν:

- `stage: "request"`: ένα ζωντανό αίτημα έλαβε μια ετυμηγορία εξουσιοδότησης 401/403 για αυτόν τον λογαριασμό και ο δρομολογητής προχώρησε. Το πολύ μία φορά ανά λογαριασμό κάθε 10 λεπτά. Ένα αίτημα του οποίου το διακριτικό ανανεώθηκε εγκαίρως και του οποίου η επανάληψη πέτυχε δεν στέλνει τίποτα.
- `needsReauth: true`: η κατάσταση του λογαριασμού μεταφέρθηκε στο `expired` (ένα διακριτικό ανανέωσης που απορρίφθηκε, ένα διακριτικό ανανέωσης που λείπει, μια ανακληθείσα σύνδεση). Στάλθηκε μία φορά ανά επεισόδιο, δεν παραπλανήθηκε ποτέ. `stage` είναι `"request"` όταν ένα ζωντανό αίτημα παρκάρει τον λογαριασμό και `"refresh"` για ανανεώσεις φόντου και ελέγχους υγείας. Συνταξιούχος πάροχος δεν αναφέρεται.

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

`account` είναι το εμφανιζόμενο όνομα της σύνδεσης ή το κρυμμένο email της. `code` είναι ένας σύντομος κωδικός μηχανής (ένας κωδικός σφάλματος ανάντη ή κλάση σφάλματος του OmniRoute). Το ελεύθερο κείμενο απορρίπτεται. Το ωφέλιμο φορτίο δεν μεταφέρει ποτέ μάρκες, κουπόνια ανανέωσης ή σώματα απόκρισης ανάντη.

Όπως και `token.refresh_failed`, αυτό το συμβάν δεν καλύπτεται από συνδρομή `*` : ένα webhook το λαμβάνει μόνο όταν η λίστα συμβάντων του φέρει το όνομα `connection.auth_failed`.

## Αρχιτεκτονική

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Ο εργαζόμενος ξεκινά με τον διακομιστή Node.js και συνεχίζει τις εκκρεμείς παραδόσεις μετά την επανεκκίνηση. Κάθε παράδοση στην ουρά φέρει το ίδιο `X-Webhook-Id` σε όλες τις προσπάθειες. Η επανεκκίνηση μετά την αποδοχή του αιτήματος από τον παραλήπτη και πριν την εγγραφή SQLite, το αποτέλεσμα μπορεί να προκαλέσει διπλότυπο. Οι δέκτες μπορούν να χρησιμοποιήσουν το ID για να αφαιρέσουν το αντίγραφο.

## Υπογραφή HMAC

Όταν ένα webhook διαθέτει `secret`, το OmniRoute υπογράφει το σώμα JSON και αποστέλλει:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Τα ονόματα των headers χρησιμοποιούν το πρόθεμα `X-Webhook-*` (όχι `X-OmniRoute-*`). Η τιμή της υπογραφής
> είναι `sha256=<hex>` — επαληθεύστε ολόκληρο το πρόθεμα.

Εάν η `createWebhook` κληθεί χωρίς secret, το module της βάσης δεδομένων δημιουργεί ένα
(`whsec_<48 hex>`), επομένως όλα τα webhooks υπογράφονται από προεπιλογή.

### Επαλήθευση στον δέκτη

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Να επαληθεύετε πάντα με βάση το **ακατέργαστο** σώμα του αιτήματος, πριν από οποιαδήποτε ανάλυση JSON.

## Πολιτική επανάληψης προσπάθειας και αποτυχίας

Οι παραδόσεις σε ουρά χρησιμοποιούν την ακόλουθη πολιτική:

- 10 δευτερόλεπτα τάιμ άουτ ανά προσπάθεια (`AbortController`).
- HTTP 2xx μετράει ως επιτυχία.
- HTTP 4xx και οι αποκλεισμένοι προορισμοί αποτυγχάνουν χωρίς επανάληψη. Οι ανακατευθύνσεις ελέγχονται από τον εξερχόμενο φύλακα URL σε κάθε άλμα.
- Τα σφάλματα HTTP 5xx και δικτύου δοκιμάζονται ξανά με εκθετική υποχώρηση: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Μετά από τέσσερις προσπάθειες, η παράδοση καταγράφεται ως αποτυχημένη.
- Κάθε παράδοση ενημερώνει `last_triggered_at`, `last_status` και είτε επαναφέρει είτε αυξάνει `failure_count`.
- Ένα webhook με `failure_count >= 10` απενεργοποιείται αυτόματα.

## Βάση δεδομένων

Πίνακας `webhooks` (migration `011_webhooks.sql`):

| Στήλη               | Τύπος   | Σημειώσεις                                                            |
| ------------------- | ------- | --------------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                                  |
| `url`               | TEXT    | Προορισμός URL                                                        |
| `events`            | TEXT    | συστοιχία JSON ? προεπιλογή `["*"]`                                   |
| `secret`            | TEXT    | μυστικό HMAC (δημιουργείται αυτόματα αν δεν δοθεί)                    |
| `enabled`           | INT     | 0/1; προεπιλογή σε 1                                                  |
| `description`       | TEXT    | Προαιρετική ανθρώπινη ετικέτα                                         |
| `created_at`        | TEXT    | `datetime('now')`                                                     |
| `last_triggered_at` | TEXT    | Ενημερώνεται σε κάθε προσπάθεια παράδοσης                             |
| `last_status`       | INT     | κατάσταση HTTP της τελευταίας προσπάθειας (0 δίκτυο = )               |
| `failure_count`     | INT     | Επαναφέρεται στο 0 σε περίπτωση επιτυχίας, + 1 σε περίπτωση αποτυχίας |

Το ιστορικό παράδοσης διατηρείται στον αποκλειστικό πίνακα `webhook_deliveries` (μετεγκατάσταση `069_webhook_deliveries.sql`) όταν μια παράδοση φτάσει στο τελικό αποτέλεσμα, επιπλέον των συγκεντρωτικών μετρητών στη σειρά `webhooks`. Ο πίνακας `webhook_delivery_queue` αποθηκεύει ωφέλιμα φορτία σε εκκρεμότητα, μετρήσεις προσπαθειών και επαναληπτικά προγράμματα μέχρι την ολοκλήρωση. Τα είδη μεταδεδομένων (Slack / Discord / Telegram / προσαρμοσμένοι μετασχηματιστές ωφέλιμου φορτίου) προστέθηκαν από το `070_webhooks_kind_metadata.sql`.

## REST API

Όλα τα τελικά σημεία απαιτούν έλεγχο ταυτότητας διαχείρισης (`requireManagementAuth`).

| Τελικό σημείο                   | Μέθοδος | Περιγραφή                                       |
| ------------------------------- | ------- | ----------------------------------------------- |
| `/api/webhooks`                 | GET     | Παράθεση webhooks (με καλυμμένα μυστικά)        |
| `/api/webhooks`                 | POST    | Δημιουργία webhook                              |
| `/api/webhooks/[id]`            | GET     | Λεπτομέρειες webhook (πλήρες μυστικό)           |
| `/api/webhooks/[id]`            | PUT     | Ενημέρωση πεδίων                                |
| `/api/webhooks/[id]`            | DELETE  | Αφαίρεση                                        |
| `/api/webhooks/[id]/test`       | POST    | Αποστολή ενός `test.ping` (χωρίς επαναλήψεις)   |
| `/api/webhooks/[id]/deliveries` | GET     | Πρόσφατες προσπάθειες παράδοσης για ένα webhook |
| `/api/webhooks/validate-url`    | POST    | Προκαταρκτική επικύρωση URL (προστασία SSRF)    |

Το `GET /api/webhooks` καλύπτει το μυστικό ως `<first 10 chars>...` για την αποφυγή διαρροής
στις σελίδες παράθεσης. Χρησιμοποιήστε το GET του `[id]` όταν χρειάζεστε πραγματικά το μυστικό.

### Δημιουργία webhook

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

Αν το `secret` παραλειφθεί, ο διακομιστής δημιουργεί ένα μυστικό `whsec_<hex>` και το επιστρέφει
στην απόκριση.

### Δοκιμή webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Επιστρέφει `{ delivered, status, error }`. Δεν εκτελούνται επαναλήψεις — χρήσιμο για
τη γρήγορη επαλήθευση ότι ο παραλήπτης αποδέχεται το ωφέλιμο φορτίο και την υπογραφή.

## Πίνακας ελέγχου

Η σελίδα του πίνακα ελέγχου στη διαδρομή `/dashboard/webhooks` (βλ.
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) παρέχει:

- Δημιουργία/επεξεργασία webhooks με επιλογέα συμβάντων
- Ένδειξη κατάστασης (ενεργό / ανενεργό / με σφάλμα) βάσει των `enabled`,
  `failure_count` και `last_status`
- Δοκιμαστική παράδοση με ένα κλικ
- Χειροκίνητη εναλλαγή ενεργοποίησης/απενεργοποίησης

## Παραδείγματα ωφέλιμου φορτίου

### αίτημα.ολοκληρώθηκε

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

### δοκιμή.πινγκ

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Τα σχήματα πεδίων για συμβάντα που δεν είναι `test.ping` ορίζονται από τις τοποθεσίες κλήσης που τις εκπέμπουν. Αντιμετωπίστε το αντικείμενο `data` ως συμβατό προς τα εμπρός (προσθέστε πεδία, μην εξαρτάτε από την απουσία).

## Βέλτιστες πρακτικές

- **Επαληθεύετε την υπογραφή σε κάθε παράδοση** έναντι του ανεπεξέργαστου σώματος — αποτρέπει πλαστογραφημένα POST από οποιονδήποτε μαντέψει το URL του webhook σας.
- **Απαντάτε με 2xx εντός ~5 δευτερολέπτων** — ο μηχανισμός αποστολής λήγει μετά από 10 s. Οι αργοί παραλήπτες θα εξαντλούν τις επαναλήψεις και θα αυξάνουν το `failure_count`.
- **Κάντε τους χειριστές ταυτοδύναμους** — οι επαναλήψεις και η σημασιολογία παράδοσης τουλάχιστον μία φορά σημαίνουν ότι ενδέχεται να προκύψουν διπλότυπα.
- **Εγγράφεστε μόνο στα απαραίτητα συμβάντα** — παραθέστε μόνο τα συμβάντα που πράγματι καταναλώνετε· το `"*"` θα προσθέσει κόστος σε παραλήπτες που δεν ελέγχετε.
- **Παρακολουθείτε το `failure_count`** — τα τελικά σημεία απενεργοποιούνται αυτόματα μετά από 10 διαδοχικές αποτυχίες· επαναφέρετέ τα καλώντας `PUT /api/webhooks/[id]` με `enabled: true` αφού διορθώσετε τον παραλήπτη.
- **Εναλλάσσετε τα μυστικά περιοδικά** — εκτελέστε `PUT` με ένα νέο `secret`, αναπτύξτε τη νέα τιμή στον παραλήπτη και επιβεβαιώστε μέσω του δοκιμαστικού τελικού σημείου.

## Δείτε επίσης

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — πλήρης επιφάνεια του API διαχείρισης
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — σημασιολογία διακόπτη κυκλώματος / περιόδου αναμονής
  πίσω από τις αποτυχίες παρόχων που εμφανίζονται μέσω του `request.failed`
- Πηγαίος κώδικας: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
