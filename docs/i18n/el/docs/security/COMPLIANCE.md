# Compliance & Audit (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../security/COMPLIANCE.md) · 🇪🇹 [am](../../../am/docs/security/COMPLIANCE.md) · 🇸🇦 [ar](../../../ar/docs/security/COMPLIANCE.md) · 🇦🇿 [az](../../../az/docs/security/COMPLIANCE.md) · 🇧🇬 [bg](../../../bg/docs/security/COMPLIANCE.md) · 🇧🇩 [bn](../../../bn/docs/security/COMPLIANCE.md) · 🇧🇦 [bs](../../../bs/docs/security/COMPLIANCE.md) · 🇨🇿 [cs](../../../cs/docs/security/COMPLIANCE.md) · 🇩🇰 [da](../../../da/docs/security/COMPLIANCE.md) · 🇩🇪 [de](../../../de/docs/security/COMPLIANCE.md) · 🇪🇸 [es](../../../es/docs/security/COMPLIANCE.md) · 🇪🇪 [et](../../../et/docs/security/COMPLIANCE.md) · 🇮🇷 [fa](../../../fa/docs/security/COMPLIANCE.md) · 🇫🇮 [fi](../../../fi/docs/security/COMPLIANCE.md) · 🇫🇷 [fr](../../../fr/docs/security/COMPLIANCE.md) · 🇮🇪 [ga](../../../ga/docs/security/COMPLIANCE.md) · 🇮🇳 [gu](../../../gu/docs/security/COMPLIANCE.md) · 🇳🇬 [ha](../../../ha/docs/security/COMPLIANCE.md) · 🇮🇱 [he](../../../he/docs/security/COMPLIANCE.md) · 🇮🇳 [hi](../../../hi/docs/security/COMPLIANCE.md) · 🇭🇷 [hr](../../../hr/docs/security/COMPLIANCE.md) · 🇭🇺 [hu](../../../hu/docs/security/COMPLIANCE.md) · 🇦🇲 [hy](../../../hy/docs/security/COMPLIANCE.md) · 🇮🇩 [id](../../../id/docs/security/COMPLIANCE.md) · 🇳🇬 [ig](../../../ig/docs/security/COMPLIANCE.md) · 🇮🇹 [it](../../../it/docs/security/COMPLIANCE.md) · 🇯🇵 [ja](../../../ja/docs/security/COMPLIANCE.md) · 🇬🇪 [ka](../../../ka/docs/security/COMPLIANCE.md) · 🇰🇭 [km](../../../km/docs/security/COMPLIANCE.md) · 🇮🇳 [kn](../../../kn/docs/security/COMPLIANCE.md) · 🇰🇷 [ko](../../../ko/docs/security/COMPLIANCE.md) · 🇱🇹 [lt](../../../lt/docs/security/COMPLIANCE.md) · 🇱🇻 [lv](../../../lv/docs/security/COMPLIANCE.md) · 🇮🇳 [ml](../../../ml/docs/security/COMPLIANCE.md) · 🇮🇳 [mr](../../../mr/docs/security/COMPLIANCE.md) · 🇲🇾 [ms](../../../ms/docs/security/COMPLIANCE.md) · 🇲🇹 [mt](../../../mt/docs/security/COMPLIANCE.md) · 🇲🇲 [my](../../../my/docs/security/COMPLIANCE.md) · 🇳🇵 [ne](../../../ne/docs/security/COMPLIANCE.md) · 🇳🇱 [nl](../../../nl/docs/security/COMPLIANCE.md) · 🇳🇴 [no](../../../no/docs/security/COMPLIANCE.md) · 🇮🇳 [or](../../../or/docs/security/COMPLIANCE.md) · 🇮🇳 [pa](../../../pa/docs/security/COMPLIANCE.md) · 🇵🇭 [phi](../../../phi/docs/security/COMPLIANCE.md) · 🇵🇱 [pl](../../../pl/docs/security/COMPLIANCE.md) · 🇵🇹 [pt](../../../pt/docs/security/COMPLIANCE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/COMPLIANCE.md) · 🇷🇴 [ro](../../../ro/docs/security/COMPLIANCE.md) · 🇷🇺 [ru](../../../ru/docs/security/COMPLIANCE.md) · 🇱🇰 [si](../../../si/docs/security/COMPLIANCE.md) · 🇸🇰 [sk](../../../sk/docs/security/COMPLIANCE.md) · 🇸🇮 [sl](../../../sl/docs/security/COMPLIANCE.md) · 🇷🇸 [sr](../../../sr/docs/security/COMPLIANCE.md) · 🇸🇪 [sv](../../../sv/docs/security/COMPLIANCE.md) · 🇰🇪 [sw](../../../sw/docs/security/COMPLIANCE.md) · 🇮🇳 [ta](../../../ta/docs/security/COMPLIANCE.md) · 🇮🇳 [te](../../../te/docs/security/COMPLIANCE.md) · 🇹🇭 [th](../../../th/docs/security/COMPLIANCE.md) · 🇹🇷 [tr](../../../tr/docs/security/COMPLIANCE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/COMPLIANCE.md) · 🇵🇰 [ur](../../../ur/docs/security/COMPLIANCE.md) · 🇺🇿 [uz](../../../uz/docs/security/COMPLIANCE.md) · 🇻🇳 [vi](../../../vi/docs/security/COMPLIANCE.md) · 🇳🇬 [yo](../../../yo/docs/security/COMPLIANCE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/COMPLIANCE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/COMPLIANCE.md)

---

> **Πηγή αλήθειας:** `src/lib/compliance/`, `src/app/api/compliance/`

OmniRoute καταγράφει διαχειριστικές ενέργειες, συμβάντα ελέγχου ταυτότητας, αλλαγές κύκλου ζωής διαπιστευτηρίων παρόχου και κλήσεις εργαλείου MCP σε πίνακες ελέγχου που υποστηρίζονται από SQLite. Αυτή η σελίδα καλύπτει τι καταγράφεται, πού ζει, πόσο καιρό διατηρείται, πώς μπορούν να εξαιρεθούν τα κλειδιά API και πώς να υποβάλετε ερωτήματα στα δεδομένα.

Η υλοποίηση βρίσκεται σε `src/lib/compliance/index.ts` (T-43 — "Έλεγχοι συμμόρφωσης") και `src/lib/compliance/providerAudit.ts`. Οι εγγραφές ελέγχου δεν ρίχνουν ποτέ: σε οποιαδήποτε αποτυχία η κλήση καταπίνεται σιωπηλά, επομένως η καταγραφή ελέγχου δεν μπορεί να διακόψει τη ροή κύριας αιτήματος.

## Τι καταγράφεται

### Εκδηλώσεις διοικητικού ελέγχου (`audit_log`)

Κάθε κλήση στο `logAuditEvent({ action, actor, target, details, ... })` παράγει μία σειρά. Οι συμβολοσειρές ενεργειών ακολουθούν ένα μοτίβο `domain.verb` (ή `domain.verb.outcome`). Οι επιβεβαιωμένοι τύποι ενεργειών εντός δέντρου περιλαμβάνουν:

| Δράση                                | Πηγή                                                                |
| ------------------------------------ | ------------------------------------------------------------------- |
| `auth.login.success`                 | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.failed`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.locked`                  | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.error`                   | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.misconfigured`           | `src/app/api/auth/login/route.ts`                                   |
| `auth.login.setup_required`          | `src/app/api/auth/login/route.ts`                                   |
| `auth.logout.success`                | `src/app/api/auth/logout/route.ts`                                  |
| `auth.oidc.session_ended`            | `src/lib/auth/oidcSessionRevalidation.ts`, `src/lib/db/settings.ts` |
| `provider.credentials.created`       | `src/app/api/providers/route.ts`                                    |
| `provider.credentials.updated`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.revoked`       | `src/app/api/providers/[id]/route.ts`                               |
| `provider.credentials.batch_revoked` | `src/app/api/providers/route.ts`                                    |
| `sync.token.created`                 | `src/app/api/sync/tokens/route.ts`                                  |
| `sync.token.revoked`                 | `src/app/api/sync/tokens/[id]/route.ts`                             |
| `compliance.cleanup`                 | `src/lib/compliance/index.ts`                                       |
| `api_key.auth.touch`                 | `src/server/authz/policies/clientApi.ts`                            |

Κάθε καταχώριση καταγράφει `action`, `actor` (προεπιλογή σε `"system"`), `target`, `details`/`metadata` (JSON), `ip_address`, `resource_type`, `status`, `request_id` και `timestamp`. Τα ευαίσθητα πλήκτρα (`apiKey`, `accessToken`, `refreshToken`, `password`, οτιδήποτε ταιριάζει με `*token`/`*secret`/`*apikey`, κ.λπ.) μεταφέρονται αναδρομικά σε `"[redacted]"` πριν γραφτεί η σειρά.

Οι σειρές `api_key.auth.touch` καταγράφουν επιτυχημένα μεταδεδομένα κλειδιού API και αναγνώσεις ανακάλυψης (GET/HEAD) που δεν φτάνουν ποτέ στο αρχείο καταγραφής αιτημάτων: ποιο κλειδί, πότε και η κανονικοποιημένη διαδρομή συνενώθηκαν και περιορίστηκαν σε 1.000 σειρές. Τα πλήκτρα με `noLog` και το κλειδί περιβάλλοντος παραλείπονται. Η διεύθυνση IP του καλούντος και ο παράγοντας χρήστη προστίθενται μόνο όταν η σημαία χαρακτηριστικών `API_KEY_AUDIT_CLIENT_DETAILS_ENABLED` είναι ενεργοποιημένη (απενεργοποίηση από προεπιλογή).

### κλήσεις εργαλείου MCP (`mcp_tool_audit`)

Κάθε επίκληση εργαλείου MCP γράφει μια σειρά μέσω του `open-sse/mcp-server/audit.ts`. Σχήμα (από `src/lib/db/migrations/002_mcp_a2a_tables.sql`):

| Στήλη            | Σημειώσεις                                          |
| ---------------- | --------------------------------------------------- |
| `id`             | αυτοαύξηση                                          |
| `tool_name`      | Αναγνωριστικό εργαλείου MCP                         |
| `input_hash`     | sha256 εισόδου (δεν αποθηκεύεται ωφέλιμο φορτίο)    |
| `output_summary` | σύντομη, περικομμένη περίληψη                       |
| `duration_ms`    | ώρα τοίχου                                          |
| `api_key_id`     | καλούντος (μηδενικό)                                |
| `success`        | `1` / `0`                                           |
| `error_code`     | κωδικός σφάλματος τερματικού σε περίπτωση αποτυχίας |
| `created_at`     | χρονοσήμανση ISO                                    |

### Αρχεία καταγραφής αιτημάτων / χρήσης

Πρόκειται για λειτουργική τηλεμετρία (όχι αυστηρά διαχειριστικό έλεγχο) αλλά μοιράζονται τον ίδιο αγωγό διατήρησης:

- Σύνοψη χρήσης `usage_history` — ανά αίτημα
- `call_logs` — πλήρες αρχείο καταγραφής ανά αίτημα (υπόκειται στο όριο γραμμής, δείτε παρακάτω)
- αρχείο καταγραφής επισκεψιμότητας διακομιστή μεσολάβησης `proxy_logs` — (υπόκειται σε όριο γραμμής)
- `request_detail_logs` — λεπτομερές αρχείο καταγραφής αιτημάτων παλαιού τύπου (ακόμα κλαδεύεται εάν υπάρχει)

## Σχήμα αποθήκευσης

Ο πίνακας `audit_log` δημιουργείται με αναβλημένο τρόπο από τη `ensureAuditLogSchema()` κατά την πρώτη χρήση:

```sql
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL DEFAULT (datetime('now')),
  action        TEXT NOT NULL,
  actor         TEXT NOT NULL DEFAULT 'system',
  target        TEXT,
  details       TEXT,
  ip_address    TEXT,
  resource_type TEXT,
  status        TEXT,
  request_id    TEXT,
  metadata      TEXT
);
```

Δημιουργούνται ευρετήρια στα `timestamp`, `action`, `actor`, `resource_type`,
`status` και `request_id`. Οι στήλες που λείπουν από παλαιότερες βάσεις δεδομένων προστίθενται μέσω
`ALTER TABLE` κατ’ απαίτηση.

## Διατήρηση & Καθαρισμός

Τα στοιχεία ελέγχου περιβάλλοντος για τη διατήρηση αρχείων καταγραφής και τα όρια σειρών είναι:

| Env var                     | Αθέτηση  | Ισχύει για                                       |
| --------------------------- | -------- | ------------------------------------------------ |
| `APP_LOG_RETENTION_DAYS`    | `7`      | `audit_log`, `mcp_tool_audit`                    |
| `CALL_LOG_RETENTION_DAYS`   | `7`      | `call_logs`, `proxy_logs`, `request_detail_logs` |
| `CALL_LOGS_TABLE_MAX_ROWS`  | `100000` | Διακοσμητικό καπέλο για `call_logs`              |
| `PROXY_LOGS_TABLE_MAX_ROWS` | `100000` | Διακοσμητικό καπέλο για `proxy_logs`             |

Η εκκίνηση και η προγραμματισμένη εκκαθάριση ιστορικού χρήσης χρησιμοποιούν `retention.usageHistory`, επεκτείνεται ανάλογα με τις ανάγκες για να καλύψει τα ενεργά παράθυρα ορίου χρήσης. Εάν το πάσο εκκίνησης δεν μπορεί να διαβάσει αυτήν την πολιτική, παραλείπει τη διαγραφή ιστορικού χρήσης.

`cleanupExpiredLogs()` εκτελεί το πάσο διατήρησης. Έχει προγραμματιστεί μετά την εκκίνηση του διακομιστή από `src/instrumentation-node.ts` χωρίς αναμονή, επομένως η εκκίνηση δεν περιμένει να συγκεντρωθεί και να διαγραφεί ένα μεγάλο ανεκτέλεστο αρχείο `usage_history` που έχει λήξει. Το πάσο εκτελείται στο παρασκήνιο μία UTC ημέρα ανά δήλωση και αποδίδει μεταξύ ημερών (η συνάθροιση και η διαγραφή κάθε ημέρας εξακολουθούν να εκτελούνται συγχρονισμένα στο SQLite) και το προγραμματισμένο πάσο διατήρησης σειριοποιείται πίσω από αυτό αντί να επικαλύπτεται. Κάθε εκτέλεση καταγράφει ένα συμβάν ελέγχου `compliance.cleanup` με τις μετρήσεις διαγραφής ανά πίνακα και το πάσο ιστορικού χρήσης καταγράφει μία γραμμή προόδου ανά διαγραμμένη ημέρα. Η περικοπή του αρχείου καταγραφής διακομιστή μεσολάβησης είναι ομαδοποιημένη (`BATCH_SIZE = 5000`) για να αποφευχθούν τα μακρά κλειδώματα εγγραφής. Οι σειρές `call_logs` που έχουν λήξει και οι σειρές πάνω από το όριο `call_logs` διαγράφονται 500 τη φορά. Το πάσο αποδίδει στον βρόχο συμβάντος μετά από κάθε μία από αυτές τις παρτίδες, επομένως τα αιτήματα εξυπηρετούνται ενδιάμεσα.

Η μη αυτόματη εκκαθάριση ιστορικού αιτημάτων είναι ξεχωριστή από τη διατήρηση. Η σελίδα "Αρχεία καταγραφής αιτημάτων" καλεί `POST /api/settings/purge-request-history`, το οποίο διαγράφει `call_logs`, κληρονομιά `request_detail_logs` και τεχνουργήματα τοπικών αιτημάτων κάτω από `${DATA_DIR}/call_logs/`.

Οι προεπιλογές ορίζονται στο `src/lib/logEnv.ts` (`DEFAULT_APP_LOG_RETENTION_DAYS = 7`, `DEFAULT_CALL_LOG_RETENTION_DAYS = 7`).

## `noLog` Opt-Out (ανά κλειδί API )

Τα πλήκτρα API μπορούν να επισημανθούν, έτσι ώστε να μην καταγράφεται η κίνηση κατάντη κλήσης. Η σημαία βρίσκεται στον πίνακα `api_keys` (`no_log INTEGER DEFAULT 0`) και αντικατοπτρίζεται σε ένα σύνολο μνήμης για αναζητήσεις hot-path.

```bash
# Create a no-log key (management auth required)
curl -X POST http://localhost:20128/api/keys \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{"name": "Privacy key", "noLog": true}'
```

Βοηθοί (`src/lib/compliance/index.ts`):

- `setNoLog(apiKeyId, true|false)` — εναλλάσσει την καταχώρηση στη μνήμη
- `isNoLog(apiKeyId)` — ελεγμένο στη διαδρομή αιτήματος. επιστρέφει σε 30 δευτερόλεπτα αποθηκευμένη στην κρυφή ανάγνωση από `api_keys.no_log`
- `NO_LOG_API_KEY_IDS` (env, διαχωρισμένα με κόμμα) — προφορτωμένο στο σετ μνήμης κατά την εκκίνηση. χρήσιμο όταν δεν μπορείτε να αλλάξετε απευθείας τη στήλη

Τα συμβάντα διοικητικού ελέγχου (σύνδεση, αλλαγές παρόχου, κλήσεις εργαλείου MCP κ.λπ.) είναι** δεν** επηρεάζεται από `noLog` — μόνο η καταγραφή επισκεψιμότητας ανά αίτημα εξαιρείται.

### Εξαίρεση ανά αίτημα (`x-omniroute-no-log`)

Ένας πελάτης μπορεί να επιλέξει ένα μεμονωμένο αίτημα συμπερασμάτων εκτός ωφέλιμου φορτίου χωρίς να δημιουργήσει ένα αποκλειστικό κλειδί. Στείλτε `x-omniroute-no-log: true` κατόπιν αιτήματος (`1` και `yes` γίνονται επίσης δεκτά, χωρίς διάκριση πεζών-κεφαλαίων). Ισχύει για κάθε διαδρομή συνομιλίας-οικογένειας που εκτελείται μέσω του προγράμματος χειρισμού συνομιλίας: Ολοκληρώσεις συνομιλίας, Απαντήσεις, Μηνύματα, Ολοκληρώσεις και τη διαδρομή συμβατή με Gemini. Η σειρά καταγραφής κλήσεων εξακολουθεί να γράφεται με τη χρονική σήμανση, το μοντέλο, τον πάροχο, την κατάσταση, τη διάρκεια και τις μετρήσεις διακριτικών, αλλά `request_body`, `response_body`, οι περιλήψεις αιτημάτων και τα τεχνουργήματα διοχέτευσης παραλείπονται.

Η κεφαλίδα είναι ORed με τη σημαία κλειδιού: ένα κλειδί no-log παραμένει no-log ανεξάρτητα από την κεφαλίδα και η κεφαλίδα δεν μπορεί να ενεργοποιήσει ξανά την καταγραφή για ένα κλειδί no-log. Η κεφαλίδα αφαιρείται πριν προωθηθεί το αίτημα ανάντη.

Αυτή η κεφαλίδα κάνει** δεν** απενεργοποιήστε την εξαγωγή μνήμης ή τη σημασιολογική κρυφή μνήμη. Στείλτε `x-omniroute-no-memory: true` και `x-omniroute-no-cache: true` μαζί του όταν το αίτημα δεν πρέπει να παραμείνει περιεχόμενο σε αυτά τα υποσυστήματα.

## REST API

| Τελικό σημείο               | Μέθοδος | Περιγραφή                                          | Auth       |
| --------------------------- | ------- | -------------------------------------------------- | ---------- |
| `/api/compliance/audit-log` | `GET`   | Σελιδωμένες εγγραφές ελέγχου διαχειριστή με φίλτρα | διαχείριση |
| `/api/mcp/audit`            | `GET`   | Σελιδωμένες εγγραφές ελέγχου εργαλείου MCP         | (ανοιχτά)  |
| `/api/mcp/audit/stats`      | `GET`   | Συγκεντρωτικά στατιστικά ελέγχου MCP               | (ανοιχτά)  |

Κανένα τελικό σημείο εξαγωγής CSV δεν αποστέλλεται σήμερα εξαγωγή — από τον πίνακα εργαλείων ή υποβάλετε αίτημα απευθείας στη βάση δεδομένων SQLite.

### Ερώτηση `/api/compliance/audit-log`

Υποστηριζόμενες παράμετροι ερωτήματος (όλες προαιρετικές, όλες χρησιμοποιούν αντιστοίχιση `LIKE %value%` για φίλτρα κειμένου):

- `action`, `actor`, `target`, `resourceType` (ή `resource_type`), `status`, `requestId` (ή `request_id`)
- `from` / `since`, `to` / `until` — ISO χρονικές σημάνσεις ή μια ημερομηνία μόνο (`YYYY-MM-DD`). Ένα ραντεβού μόνο ξεκινάει τα μεσάνυχτα UTC σε `from` / `since` και περιλαμβάνει όλη την ημέρα, σε UTC, σε `to` / `until`
- `limit` (προεπιλογή `50`, min `1`, max `500`)
- `offset` (προεπιλογή `0`, μέγιστο `10_000`)

Η απόκριση είναι ένας πίνακας JSON. Τα μεταδεδομένα σελιδοποίησης επιστρέφονται σε κεφαλίδες: `x-total-count`, `x-page-limit`, `x-page-offset`.

```bash
curl "http://localhost:20128/api/compliance/audit-log?action=provider.credentials&from=2026-05-01" \
  -H "Cookie: auth_token=..."
```

## Πίνακας ελέγχου

Ο πίνακας ελέγχου εμφανίζει τα δεδομένα ελέγχου στη διεύθυνση **`/dashboard/audit`**
(`src/app/(dashboard)/dashboard/audit/page.tsx`). Η σελίδα διαθέτει δύο καρτέλες:

- **Συμμόρφωση** (`ComplianceTab.tsx`) — συμβάντα ελέγχου διαχειριστή από το
  `/api/compliance/audit-log`. Φιλτράρισμα κατά τύπο συμβάντος, σοβαρότητα (ενημερωτικό / προειδοποίηση
  / κρίσιμο, που προκύπτει από την ενέργεια + κατάσταση) και εύρος ημερομηνιών. Η σοβαρότητα
  υπολογίζεται στην πλευρά του προγράμματος-πελάτη από τις συμβολοσειρές ενέργειας/κατάστασης.
- **MCP** (`McpAuditTab.tsx`) — έλεγχος εργαλείων MCP από το `/api/mcp/audit`, με
  φίλτρα κατά όνομα εργαλείου και επιτυχία/αποτυχία.

Και οι δύο καρτέλες χρησιμοποιούν σελιδοποίηση με μεγέθη σελίδας `50` (συμμόρφωση) και `25` (MCP).

## Βοηθητικές συναρτήσεις διαπιστευτηρίων παρόχου

Το `src/lib/compliance/providerAudit.ts` παρέχει βοηθητικές συναρτήσεις διαμόρφωσης που χρησιμοποιούνται από τις
διαδρομές διαχείρισης παρόχων όταν εκπέμπουν συμβάντα διαπιστευτηρίων:

- `summarizeProviderConnectionForAudit(connection)` — αφαιρεί τα `apiKey`,
  `accessToken`, `refreshToken`, `idToken` και
  `providerSpecificData.consoleApiKey` πριν εγγραφεί το στιγμιότυπο της σύνδεσης στο
  `details`.
- `getProviderAuditTarget(connection)` — συνθέτει μια σταθερή συμβολοσειρά
  `"<provider>:<name|id>"` για το πεδίο `target`.
- `extractProviderWarnings(...payloads)` — σαρώνει τις αποκρίσεις παρόχων για
  προειδοποιήσεις πολιτικής/ασφάλειας (`[sanitizer]`, `prompt injection detected`,
  `content has been filtered`, `safety filter`, `policy violation`) και
  εμφανίζει έως 5 αποτελέσματα, καθένα περικομμένο στους 400 χαρακτήρες.

## Βέλτιστες πρακτικές

- Επισημάνετε τα κλειδιά API που διαχειρίζονται προσωπικά αναγνωρίσιμα στοιχεία (νομικά, ιατρικά κ.λπ.) με `noLog: true`.
- Προσαρμόστε τα `APP_LOG_RETENTION_DAYS` / `CALL_LOG_RETENTION_DAYS` ώστε να ανταποκρίνονται στην
  πολιτική διατήρησής σας. Οι προεπιλεγμένες 7 ημέρες αποτελούν συντηρητική επιλογή.
- Εξαγάγετε τον πίνακα ελέγχου εκτός πλατφόρμας (`sqlite3 dump`) με όποια συχνότητα
  απαιτεί το πρόγραμμα συμμόρφωσής σας — δεν υπάρχει ενσωματωμένη αρχειοθέτηση.
- Παρακολουθείτε τις μετρήσεις `auth.login.failed` και `auth.login.locked` για τον
  εντοπισμό επιθέσεων εξαντλητικής αναζήτησης.
- Κατά την προσθήκη νέων endpoint διαχειριστή, καλέστε το `logAuditEvent({ ... })` με μια σταθερή
  συμβολοσειρά ενέργειας `domain.verb.outcome` και μεταβιβάστε το περιβάλλον του αιτήματος μέσω του
  `getAuditRequestContext(request)`, ώστε η διεύθυνση IP και το `requestId` να καταγράφονται
  αυτόματα.

## Δείτε επίσης

- [`docs/security/GUARDRAILS.md`](./GUARDRAILS.md) — απόκρυψη PII, έγχυση προτροπών
- [`docs/frameworks/MCP-SERVER.md`](../frameworks/MCP-SERVER.md) — κατάλογος εργαλείων MCP και πεδία εφαρμογής
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md) — πλήρης αναφορά μεταβλητών περιβάλλοντος
- Πηγαίος κώδικας: `src/lib/compliance/`, `src/app/api/compliance/`,
  `src/app/api/mcp/audit/`, `src/lib/logEnv.ts`
