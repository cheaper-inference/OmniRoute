# Resilience Guide (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute έχει τρεις διακριτούς αλλά σχετικούς μηχανισμούς ανθεκτικότητας. Το καθένα έχει διαφορετικό σκοπό και σκοπό. Διατηρήστε τα ξεχωριστά κατά τον εντοπισμό σφαλμάτων στη συμπεριφορά δρομολόγησης.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Πηγή: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

> **Προτεραιότητα Env-vs-dashboard για εναλλαγές ανθεκτικότητας.** Η ελαστικότητα opt-in εναλλάσσεται από το περιβάλλον — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — παρέχει μόνο το _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Ένα boolean παρέμεινε στο `resilienceSettings` (ταμπλό →** Ρυθμίσεις → Resilience** / `PATCH /api/resilience`, αποθηκευμένο σε `key_value`) κερδίζει την τιμή env: η κανονικοποίηση (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) διατηρεί το αποθηκευμένο boolean όποτε υπάρχει. Η ρύθμιση ενός τέτοιου env var σε `true` σε μια ανάπτυξη όπου το ταμπλό έχει ήδη αποθηκεύσει `false` επομένως — αλλάζει τίποτα.** Ρυθμίσεις → Resilience** (ή εκκαθαρίστε το αποθηκευμένο πεδίο) αντί αυτού.

## 1. Διακόπτης κυκλώματος παροχής

**Εκταση:** ολόκληρο τον πάροχο (π.χ. `glm`, `openai`, `anthropic`).

**Σκοπός:** σταματήστε να στέλνετε επισκεψιμότητα σε έναν πάροχο που αποτυγχάνει επανειλημμένα σε επίπεδο upstream/service.

**Εκτέλεση:**

- Βασική τάξη: `src/shared/utils/circuitBreaker.ts`
- Καλωδίωση: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Κατάσταση API: `GET /api/monitoring/health`
- Επαναφορά API: `POST /api/resilience/reset`
- Περιτυλίγματα: `open-sse/services/accountFallback.ts`
- τραπέζι DB : `domain_circuit_breakers`

**Πολιτεία:**

- `CLOSED` — επιτρέπεται η κανονική κυκλοφορία
- Η επισκεψιμότητα `DEGRADED` — εξακολουθεί να επιτρέπεται, αλλά παρακολουθούνται αυξημένες αποτυχίες παρόχων. επιστρέφει στο `CLOSED` σε αρκετές επιτυχίες, σε μια έγκυρη δοκιμή σύνδεσης ή μετά από τη μεγαλύτερη αναμονή `OPEN` για το τελευταίο είδος αποτυχίας (την τιμή `cooldownByKind`, αλλιώς `resetTimeout`, × `maxBackoffMultiplier`, τουλάχιστον ένα cooldown) χωρίς νέα αποτυχία
- Ο πάροχος `OPEN` — αποκλείστηκε προσωρινά. Η συνδυαστική δρομολόγηση το παρακάμπτει
- Έχει παρέλθει το χρονικό όριο επαναφοράς `HALF_OPEN` —. επιτρέπεται το αίτημα διερεύνησης

**Προεπιλογές με δυνατότητα διαμόρφωσης (`open-sse/config/constants.ts`, εκτίθενται στις Ρυθμίσεις του πίνακα ελέγχου → → Resilience):**

| Τάξη       | Υποβαθμισμένο στο | Ανοίγει στο  | Επαναφορά χρονικού ορίου |
| ---------- | ----------------- | ------------ | ------------------------ |
| OAuth      | 5 αποτυχίες       | 8 αποτυχίες  | δεκαετία του '60         |
| Κλειδί API | 7 αποτυχίες       | 12 αποτυχίες | δεκαετία του '30         |

`degradationThreshold` ελέγχει όταν ένας πάροχος εισάγει `DEGRADED`. `failureThreshold` ελέγχει όταν ανοίγει και παραλείπεται. `PROVIDER_PROFILES.local` (2 αποτυχίες / 15s) ορίζεται στο `open-sse/config/constants.ts` but** δεν έχει συνδεθεί ακόμα** : `getProviderCategory()` επιστρέφει μόνο `oauth` ή `apikey`, επομένως οι τοπικοί πάροχοι χρησιμοποιούν το προφίλ OAuth ή κλειδιού API.

**Κωδικοί ταξιδιού:** μόνο καταστάσεις σε επίπεδο παρόχου `[408, 500, 502, 503, 504]`. Κάντε NOT ταξίδι για σφάλματα σε επίπεδο λογαριασμού (τα περισσότερα 401/403/429 — ανήκουν σε cooldown ή lockout).

**Τεμπέλης ανάκαμψη:** όταν λήξει `OPEN`, `getStatus()`, `canExecute()`, `getRetryAfterMs()` κατάσταση ανανέωσης σε `HALF_OPEN`. Το ίδιο λέει (και η επόμενη αποτυχία) decay a stale `DEGRADED` back to `CLOSED`. Δεν χρειάζεται χρονόμετρο φόντου.

---

### Καθολική ενεργοποίηση παρόχου συμμετοχής (πύλη παραθύρου)

Ένα τέταρτο,** συμμετοχή** στρώμα (`PROVIDER_COOLDOWN_ENABLED`, προεπιλογή** μακριά από** ) διατηρεί μια μνήμη διασταυρούμενων αιτημάτων αποτυχημένων παρόχων στο `open-sse/services/providerCooldownTracker.ts`, την οποία συμβουλεύεται η ανάλυση σύνθετου στόχου, έτσι ώστε τα διαδοχικά σύνθετα αιτήματα να σταματήσουν να επαναλαμβάνουν έναν πάροχο που μόλις απέτυχε. Οι καταχωρίσεις σε επίπεδο παρόχου τιμούν την πύλη παραθύρου `PROVIDER_PROFILES` :

| Προφίλ     | ταξίδια μετά (`providerFailureThreshold`) | μέσα (`providerFailureWindowMs`) | δροσίζει για (`providerCooldownMs`) |
| ---------- | ----------------------------------------: | -------------------------------: | ----------------------------------: |
| OAuth      |                                      `10` |                          `15min` |                              `5min` |
| κλειδί API |                                      `15` |                          `30min` |                             `10min` |

Κάτω από το όριο είναι ο πάροχος** δεν** θεωρείται ψύξη? μια επιτυχία καθαρίζει το παράθυρο. Οι εγγραφές σε επίπεδο σύνδεσης (`provider:connectionId`) διατηρούν αντί αυτού την εκθετική ανατροπή `minRetryCooldownMs → maxRetryCooldownMs`. Παρακάμπτει: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Φρουρός παλινδρόμησης: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Ψύξη σύνδεσης

**Εκταση:** μεμονωμένος πάροχος connection/account/key.

**Σκοπός:** παραλείψτε ένα κακό κλειδί ενώ άλλες συνδέσεις για τον ίδιο πάροχο συνεχίζουν να εξυπηρετούν.

**Εκτέλεση:**

- Σήμα μη διαθέσιμο: `src/sse/services/auth.ts::markAccountUnavailable()`
- Επιλογή: `getProviderCredentials*` στο ίδιο αρχείο
- Υπολογισμός ψύξης: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ρυθμίσεις: `src/lib/resilience/settings.ts`

**Πεδία ανά σύνδεση:**

- Χρονική σήμανση `rateLimitedUntil` — μέχρι να λήξει το cooldown
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — εκθετικός μετρητής υποχώρησης

**Προεπιλεγμένες ρυθμίσεις ψύξης:**

- βάση OAuth : 5 δευτ
- Βάση κλειδιού API: 3s
- Κλειδί API 429: προτιμά το upstream `Retry-After`/reset headers/parseable reset text
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Καθυστέρηση επανάληψης ανά πάροχο.** Η σελίδα λεπτομερειών παρόχου έχει ένα** Καθυστέρηση επανάληψης** επιλέξτε (Αυτόματο, 15 δευτερόλεπτα έως 1 ώρα). Εξοικονομεί `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, μέσω `PATCH /api/resilience`). Όταν ένα σφάλμα ορίου ρυθμού δεν φέρει υπόδειξη επανάληψης επανάληψης, αυτή η τιμή αντικαθιστά την κλιμακούμενη υποχώρηση για τον πάροχο και επαναφέρει `backoffLevel` στο 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Προτεραιότητα για ένα σφάλμα περιορισμένου ρυθμού, πρώτα το υψηλότερο: υπόδειξη επανάληψης ανάντη, μετά `providerSpecificData.rotationOverrides.rateLimitResetSeconds` ανά σύνδεση, μετά καθυστέρηση επανάληψης δοκιμής ανά πάροχο, μετά env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, μετά η κλιμακούμενη επιστροφή. Αυτόματα αφαιρεί το πεδίο. Επηρεάζει μόνο την αιτία ορίου ρυθμού, ποτέ τις τερματικές καταστάσεις.

**Εσωτερική οροφή `Retry-After` ανά πάροχο.** Ένας προαιρετικός `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (ακέραιος, 1–2592000, `PATCH /api/resilience`, κενό από προεπιλογή) περιορίζει μια εσωτερική αναμονή NEW που προέρχεται από την κεφαλίδα `Retry-After` ανάντη: την ψύξη connection/model σε `checkFallbackError()`, την εσωτερική αναμονή που διαβάζεται από τις διαδρομές σφάλματος ροής και μη ροής (`internalRetryAfterMs`), την παύση ψύξης της υγείας του κλειδιού και το Codex. Αναλύεται στο ενεργό προφίλ ως `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Κανόνες:

- Μόνο οι αναμονές που δημιουργούνται μετά την αποθήκευση της ρύθμισης περιορίζονται. τα cooldowns που έχουν ήδη αποθηκευτεί λήγουν στην αρχική τους ώρα.
- Με το ανώτατο όριο, `Retry-After` διαβάζεται αυστηρά: θετικά ολόκληρα δευτερόλεπτα ή μελλοντική ημερομηνία HTTP. `60junk`, `-1`, `0`, `1.5` και οι ημερομηνίες λήξης απορρίπτονται και τότε εξακολουθεί να ισχύει ένα έγκυρο `X-RateLimit-Reset` με την αρχική του διάρκεια (ποτέ δεν περιορίζεται).
- Τα ρητά cooldowns κανόνων, οι διαδρομές ημερήσιων (TPD), εβδομαδιαίων και περιόδων σύνδεσης, υποδείξεις σώματος/`RetryInfo` και η επαναδιατύπωση συνθετικής πύλης διατηρούν τις δικές τους προθεσμίες.
- Το `Retry-After` που αποστέλλεται πίσω σε πελάτες δεν περιορίζεται από αυτήν τη ρύθμιση, με ή χωρίς τιμή, τόσο σε σφάλματα ροής όσο και σε σφάλματα μη ροής: παραμένει όπως στάλθηκε στο upstream, υπόκειται μόνο στο `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Ένας πάροχος χωρίς αξία διατηρεί ακριβώς την προηγούμενη συμπεριφορά. Δεν υπάρχει σημαία χαρακτηριστικών.

**Φρουρός κατά των κεραυνών:** αποτρέπει τις ταυτόχρονες βλάβες από την υπερβολική επέκταση της ψύξης ή τη διπλή αύξηση `backoffLevel`.

**Τα 429 με όριο συγχρονισμού δεν ανεβαίνουν στη σκάλα πίσω.** Ένα `429` του οποίου το σώμα αναφέρει ένα όριο ταυτόχρονης χρήσης ("πάρα πολλά ταυτόχρονα αιτήματα", "όριο συνδρομής", "όριο παράλληλων αιτημάτων", GLM `并发数过高`) σημαίνει ότι ο λογαριασμός είναι υγιής αλλά απασχολημένος. `checkFallbackError()` επιστρέφει τον λόγο `concurrency_limited`: αποτυχία στην επόμενη σύνδεση τώρα, ψύξτε αυτήν για ένα σταθερό `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) ή την υπόδειξη επανάληψης ανάντη, διατηρήστε `backoffLevel` αμετάβλητο και ορίστε `skipProviderBreaker`. Ένα ρητό σώμα ποσόστωσης εξακολουθεί να κερδίζει, επομένως ένα σώμα που ταιριάζει επίσης με ένα μοτίβο ορίου παραμένει ετυμηγορία ποσόστωσης. Ανίχνευση: `looksLikeConcurrencyLimit()` σε `src/shared/utils/classify429.ts`; ετυμηγορία: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (το `FailureKind` του διακόπτη ) είναι αμετάβλητο και εξακολουθεί να διαβάζει `rate_limit` για αυτά τα σώματα.

**Οι πάγκοι περιεχομένου ροής δεν δροσίζουν τον λογαριασμό.** Όταν ο επιτηρητής περιεχομένου-στάλ (`open-sse/utils/streamHandler.ts`) εγκαταλείπει μια ροή που δεν έστειλε έγκαιρα έξοδο μοντέλου, `markAccountUnavailable()` καταγράφει το σφάλμα στη σύνδεση αλλά δεν ρυθμίζει την απαγόρευση λειτουργίας: το stall ανήκει σε αυτό το αίτημα, συνήθως μια μακρά στροφή συλλογιστικής χωρίς ακόμα έξοδο. Οι χειριστές μπορούν να επιλέξουν ξανά τη συμμετοχή με `resilienceSettings.streamStallCooldown.enabled` (προεπιλογή `false`).

**Σήμα λανθάνοντος χρόνου συμμετοχής για την επιλογή λογαριασμού `p2c`.** Κάθε προσπάθεια που αποστέλλεται καταγράφει το χρόνο έως το πρώτο byte και το αποτέλεσμα ανά σύνδεση (και ανά μοντέλο σύνδεσης + ) σε ένα κυλιόμενο παράθυρο στη μνήμη: τα τελευταία 20 δείγματα εντός 15 λεπτών (`open-sse/services/connectionLatencyTracker.ts`, καταγράφηκαν από `safeLogEvents()` σε `src/sse/handlers/chatHelpers.ts`). Όταν `resilienceSettings.p2cLatency.weight` είναι πάνω από `0` (εύρος 0-20, προεπιλεγμένο `0` = απενεργοποιημένο), `compareP2CConnections()` στο `src/sse/services/auth.ts` προσθέτει έως και `weight` πόντους σε κάθε υποψήφιο του ζεύγους. Το μισό από αυτό προέρχεται από λανθάνουσα κατάσταση ως αναλογία προς τον ταχύτερο υποψήφιο (το διπλάσιο αργό παίρνει το πλήρες μισό) και το μισό από το ποσοστό σφάλματος κύλισης. Ο όρος ισχύει μόνο όταν και οι δύο υποψήφιοι έχουν τουλάχιστον 3 δείγματα, επομένως οι νέοι λογαριασμοί δεν τιμωρούνται και το ανώτατο όριο παραμένει κάτω από τις κυρώσεις που έχουν αποκλειστεί και εξαντληθεί η ποσόστωση. Αυτός ο κανόνας σημαίνει ότι ένας αργός λογαριασμός συνεχίζει να κερδίζει ισοπαλίες έναντι ενός που δεν έχει δοκιμαστεί ποτέ, επομένως ο μη δοκιμασμένος δεν παίρνει ποτέ τα πρώτα του δείγματα. `p2cLatency.oneSidedFloorMs` (εύρος 0-600000, προεπιλογή `0` = off) επιλέγει μια μονόπλευρη σύγκριση: όταν μόνο ένας υποψήφιος έχει 3 δείγματα, λαμβάνει την ποινή λανθάνουσας κατάστασης εάν ο μέσος όρος TTFB του είναι πάνω από το πάτωμα, μετρημένος σε σχέση με το πάτωμα (δύο φορές ο όροφος παίρνει το πλήρες μισό), συν το μισό ποσοστό σφάλματος. Ο αδίκαστος υποψήφιος δεν τιμωρείται ποτέ. Δεν προσθέτει κανένα δικό του κύκλωμα: οι αποτυχημένοι λογαριασμοί εξακολουθούν να αντιμετωπίζονται από τα επίπεδα cooldown, lockout και breaker. Ρυθμίστε το με `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }`, ή `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` για να προσθέσετε το μονόπλευρο πάτωμα.

**Τα πλαίσια συλλογιστικής επανεκκινούν τον προϋπολογισμό περιεχομένου-στάβλο.** Ένα μοντέλο συλλογισμού μπορεί να σκεφτεί για λεπτά πριν από το πρώτο του ορατό διακριτικό: Claude μεταδίδει σε ροή `thinking_delta` πλαίσια των οποίων το κείμενο σκέψης μπορεί να είναι κενό και το Responses API μεταδίδει το ένα συλλογιστικό στοιχείο μετά το άλλο. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) αναγνωρίζει αυτά τα πλαίσια και ο φύλακας επανεκκινεί τον προϋπολογισμό του για κάθε ένα αντί να ακυρώσει τη στροφή. Εξακολουθούν να μην αποτελούν έξοδο μοντέλου, επομένως μια στροφή που τελειώνει μόνο με συλλογισμό εξακολουθεί να αναφέρεται ως κενή και μια στροφή που σταματά να συλλογίζεται και στέλνει μόνο χτύπους της καρδιάς εξακολουθεί να σκοντάφτει τον φύλακα.

Τα δυαδικά πλαίσια `reasoningContentEvent` του Kiro με μια μη κενή υπογραφή διατηρούν αυτή τη συλλογιστική δραστηριότητα μέσω του εκτελεστή ως ένα κενό δέλτα `reasoning_content`. Η υπογραφή δεν προωθείται. Τα μεταδεδομένα, τα ελλιπή πλαίσια και οι κενές υπογραφές δεν επανεκκινούν τον προϋπολογισμό περιεχομένου. εξακολουθούν να ισχύουν το ανεξάρτητο χρονικό όριο ενεργής ροής και η ακύρωση του πελάτη (`open-sse/executors/kiro/reasoning.ts`).

**Τερματικές καταστάσεις (NOT cooldowns):**

- `banned` — που ορίζεται από τον εντοπισμό απαγορευμένης λέξης-κλειδιού / λογαριασμού-απαγόρευσης (βλ. [BAN_DETECTION](../security/BAN_DETECTION.md) ). Οι απορρίψεις ανά αίτημα ανάντη (`request_rejected`, π.χ. Anthropic OAuth 403 "Δεν επιτρέπεται το αίτημα") δεν το ρυθμίζουν ποτέ: υπολογίζονται ανά σύνδεση και μοντέλο και αφαιρούν αυτό το μοντέλο από την περιστροφή με αυξανόμενη καθυστέρηση που περιορίζεται στο `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 ώρα) ή ψύχουν τη σύνδεση όταν δεν είναι γνωστό μοντέλο — `open-sse/services/requestRejectedStreak.ts`
- `expired` (μετάβαση στο τερματικό μετά από περιορισμένες επαναλήψεις — `EXPIRED_RETRY_MAX = 3` με εκθετική backoff — ώστε τα παροδικά σφάλματα OAuth να μπορούν να αυτοθεραπευθούν πριν ο λογαριασμός απενεργοποιηθεί οριστικά)
- `credits_exhausted`

Αυτά παραμένουν μέχρι να αλλάξουν τα διαπιστευτήρια ή ένας χειριστής να τα επαναφέρει. Μην αντικαθιστάτε τις τερματικές καταστάσεις με προσωρινή κατάσταση ψύξης.

**Τεμπέλης ανάκαμψη:** όταν `rateLimitedUntil` είναι παρελθόν, η σύνδεση γίνεται ξανά κατάλληλη. Σε επιτυχή χρήση, `clearAccountError()` διαγράφει όλα τα πεδία σφάλματος.

### Εξαίρεση ψύξης ανά σύνδεση (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` διατηρεί μια σύνδεση δρομολογήσιμη σε κάθε παροδική αποτυχία. Το σφάλμα εξακολουθεί να καταγράφεται (`lastError`, `errorCode`), αλλά:

- Η επίμονη ψύξη δεν κολλάει ποτέ: `buildMergedConnectionUpdate()` στο `src/lib/db/providers.ts` ρίχνει ένα μελλοντικό `rateLimitedUntil`, ένα παροδικό `testStatus` (`unavailable` / `rate_limited`) και `backoffLevel` μέσω `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), όποιος συγγραφέας τα παράγει. `setConnectionRateLimitUntil()` είναι ένα no-op.
- Η ενεργοποίηση της σημαίας διαγράφει ό,τι είχε ήδη επιμείνει και `clearCoolingForOptedOutConnections()` σαρώνει τέτοιες σειρές κατά την εκκίνηση.
- κλείδωμα μοντέλων (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), κρυώσεις Codex παιδιού (codex/spark), διακόπτης κυκλώματος εύρους σύνδεσης, κομβικό πρόγραμμα παρακολούθησης ψύξης ανά σύνδεση, μπλοκ σηματοφορέα λογαριασμού και ανοδικές παύσεις του διαχειριστή ορίου ταχύτητας, όλα ανάγνωσης `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2 δευτερόλεπτα).

Οι καταστάσεις τερματικού (`banned`, `expired`, `credits_exhausted`, `deactivated`) εξακολουθούν να αποκλείουν τη σύνδεση, και το ίδιο κάνει και η προστασία δαπανών Claude "μπλοκ επιπλέον χρήσης" (`lastErrorSource: "extra_usage"`), η οποία είναι πολιτική χειριστή και όχι ψύξη. Οι μηχανισμοί σε όλο τον πάροχο (αποκοπή κυκλώματος παρόχου, παράθυρο ψύξης παρόχου) δεν επηρεάζονται.

### Τοίχος χρήσης Claude OAuth : λωρίδα χαμηλότερης προτεραιότητας + επαναφορά ορίου περιόδου λειτουργίας

**Εκταση:** μία σύνδεση συνδρομής Claude (OAuth). Και τα δύο χαρακτηριστικά είναι** συμμετοχή ανά σύνδεση** (Επεξεργασία σύνδεσης → Claude τμήμα → `lowPriorityMode` / `autoLimitReset` σε `providerSpecificData`, και τα δύο προεπιλεγμένα απενεργοποιημένα) και αντικατοπτρίστε τις εντολές `/low-priority` και `/limit-reset` του Claude Code (σύμβαση καλωδίου που καταγράφηκε από τον κώδικα Claude 2.1.263).

**Εκτέλεση:**

- Ταξινόμηση απόκρισης + της κατάστασης μηχανής: `open-sse/services/claudeLowPriority.ts`
- Επαναφορά πελάτη status/claim : `open-sse/services/claudeLimitReset.ts`
- Άγκιστρο εκτελεστή (ένεση κεφαλίδας + ίδιος λογαριασμός επανάληψη): `open-sse/executors/base.ts::execute()`
- Επιμονή συμμετοχής: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Σκανδάλη:** ο τοίχος χρήσης 5 ωρών — a `429` του οποίου οι κεφαλίδες φέρουν `anthropic-ratelimit-unified-status: rejected` και, όταν ο λογαριασμός είναι κατάλληλος, `anthropic-ratelimit-unified-slow-offer: treatment`. Τίποτα δεν αποστέλλεται πριν από αυτόν τον πρώτο τοίχο 429. μια έκρηξη 429 χωρίς ενοποιημένες κεφαλίδες περνά από την κανονική διαδρομή ψύξης.

**Λωρίδα χαμηλότερης προτεραιότητας** (`lowPriorityMode`):

- Στον τοίχο 429 ο εκτελεστής αποδέχεται την προσφορά και επαναλαμβάνει αμέσως** ίδιο** λογαριασμός με `anthropic-usage-limit: slow`; η λωρίδα παραμένει ενεργή μέχρι το ανακοινωμένο `anthropic-ratelimit-unified-reset` (+ 60s grace) και κάθε αίτημα σε αυτό το παράθυρο φέρει την κεφαλίδα. Το αναχαιτισμένο 429 δεν φτάνει ποτέ `handleChatCore`, οπότε η σύνδεση είναι** δεν** τίθεται σε λειτουργία ψύξης και δεν περιστρέφεται.
- `anthropic-ratelimit-unified-slow-status` σε μεταγενέστερες απαντήσεις: `active` / `not_needed` κρατήστε τη λωρίδα. `slot_busy` (429) ή `529` περιμένετε το `anthropic-ratelimit-unified-slow-retry-after` του διακομιστή (προεπιλογή 20 δευτ., σφιγκτήρας 5–600 δευτ., ± 30% jitter) και δοκιμάστε ξανά, οριοθετημένος από `anthropic-ratelimit-unified-slow-max-wait` (προεπιλογή 20 λεπτά, σφιγκτήρας 1 λεπτό–6 h) — μετά το τέλος της λωρίδας και ένα μπλοκ cool-accept 10-. Η αναμονή περιορίζεται επιπλέον από ό,τι απομένει από το χρονικό όριο έναρξης ανάντη του αιτήματος (`resolveFetchStartTimeout`, 10 λεπτά από προεπιλογή) μείον ένα περιθώριο 5 δευτερολέπτων: χωρίς αυτό το όριο η προεπιλεγμένη μέγιστη αναμονή των 20 λεπτών θα ξεπερνούσε το αίτημα και ο ύπνος θα ματαιωνόταν στη μέση της αναμονής, εμφανίζοντας ένα `TimeoutError` αντί για το χαριτωμένο `max_wait` +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, μια ανατροπή παραθύρου 5 ωρών ή `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (που το τελειώνει ως `extra_usage` σε οποιαδήποτε κατάσταση, αφού η πληρωμένη υπέρβαση καλύπτει πλέον τον τοίχο) τερματίζει τη λωρίδα. η απόκριση στη συνέχεια ρέει στην κανονική διαδρομή ψύξης. `budget_exhausted` απομνημονεύεται μέχρι την ανακοινωθείσα επαναφορά του προϋπολογισμού (≤ 8 ημέρες).
- Ο έλεγχος τοίχου εκτελείται μετά από τις 400 επαναλήψεις ενδοεπιχειρήσεων του εκτελεστή (επεξεργασία περιβάλλοντος, σφιγκτήρες thinking/effort, αυτόματη εκμάθηση παραμέτρων), επομένως ένας τοίχος 429 που εμφανίζεται μόνο σε μία από αυτές τις επαναλήψεις εξακολουθεί να παρεμποδίζεται αντί να φτάσει στη διαδρομή ψύξης.
- Η κατάσταση είναι στη μνήμη ανά σύνδεση (μια επανεκκίνηση κοστίζει ένα επιπλέον τοίχο 429 για την εκ νέου αποδοχή).

**Επαναφορά ορίου περιόδου σύνδεσης** (`autoLimitReset`, δοκιμάστηκε πριν από τη λωρίδα όταν και οι δύο είναι ενεργοποιημένες):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` μπλοκ? όταν `arm: "reset"` και `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` με `{ "program": "juniper_tide" }` (οργάνωση UUID από `providerSpecificData.organizationUUID`, εναλλακτικό bootstrap).
- `result: reset|not_limited` → το αίτημα επαναλαμβάνεται σε πλήρη ταχύτητα (χωρίς αργή κεφαλίδα). `already_used` / `not_offered` memoise `next_available_at` (προεπιλογή μία εβδομάδα). οποιαδήποτε αποτυχία υποχωρεί σε 15 λεπτά. Η επαναφορά είναι μία φορά την εβδομάδα και εξακολουθεί να υπολογίζεται στο εβδομαδιαίο όριο.

Regression guards: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Αυτόματη εφαρμογή επαναφορών τράπεζας

**Εκταση:** Συνδρομητικές συνδέσεις Codex και Claude (OAuth).** Συμμετοχή** : η ρύθμιση `bankedResetAutoApply` είναι απενεργοποιημένη και βρίσκεται σε λειτουργία `dry-run` από προεπιλογή (Ρυθμίσεις → AI → Αυτόματη εφαρμογή επαναφορών τραπεζικού λογαριασμού).

**Σκοπός:** ξοδεύουν μόνοι τους τις επαναφορές τραπεζικών ρυθμίσεων όταν ένας λογαριασμός χτυπάει σε τοίχο χρήσης, αντί να περιμένει κάποιος χειριστής να πατήσει "Εξαργύρωση" στη σελίδα Όρια παρόχου.

| Τύπος πίστωσης (`creditTypes`) | Αυτό που εξαγοράζεται                                            | Εκεί που τρέχει                                                             |
| ------------------------------ | ---------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `codexCredits`                 | Codex επαναφορά πιστώσεων                                        | εργασία στο παρασκήνιο, κάθε 60 δευτερόλεπτα                                |
| `claudeCredits`                | τραπεζικές επιχορηγήσεις Claude (πιστώσεις `GRANT` )             | εργασία στο παρασκήνιο, κάθε 60 δευτερόλεπτα                                |
| `claudeSessionReset`           | Επαναφορά ορίου εβδομαδιαίας περιόδου σύνδεσης Claude (παραπάνω) | διαδρομή αιτήματος, μέσω της ίδιας πολιτικής με την εναλλαγή ανά λογαριασμό |

**Εκτέλεση:**

- Καθαρή απόφαση (ένας κανόνας που τίθεται και για τα δύο μονοπάτια): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Εργασία στο παρασκήνιο: `src/lib/services/bankedResetAutoApply.ts` (ξεκίνησε στο `src/instrumentation-node.ts`)
- Πύλη αιτήματος-διαδρομής Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, καταχωρισμένη μέσω `setClaudeLimitResetPolicy()` στο `open-sse/services/claudeLimitReset.ts`
- Ιστορία, κεφαλαία και webhook: `src/lib/usage/bankedResetAudit.ts`
- Ιστορικό API: `GET /api/settings/banked-reset-auto/history?limit=50` (διαχείριση εξουσιοδότησης)

**Διάταξη απόφασης** (ο πρώτος κανόνας αποτυχίας είναι η καταγεγραμμένη αιτία):

1. Απενεργοποίηση λειτουργίας, απενεργοποιημένος τύπος πίστωσης ή λογαριασμός εκτός πεδίου εφαρμογής (`accountScope` `all` / `selected` συν τον χάρτη `connections` ανά λογαριασμό).
2. Εκτός του προαιρετικού προγράμματος UTC (`startHourUtc` > `endHourUtc` περνά τα μεσάνυχτα).
3. Ανώτατα όρια τις τελευταίες 24 ώρες: `maxPerAccountPerDay` (1), `maxPerDay` (3) και `minSpacingMinutes` (30) μεταξύ οποιωνδήποτε δύο εξαργυρώσεων.
4. Έναυσμα: ένα περιφραγμένο παράθυρο `session` ή `weekly` (διαβάστε από `getQuotaWindowStatus().reachedThreshold`, όχι `isAccountQuotaExhausted()`, το οποίο αναφέρει έναν λογαριασμό μόνο με κάθε παράθυρο που δαπανάται) ή μια πίστωση που λήγει εντός `expiringCreditHours` (24) σε έναν λογαριασμό που έχει χρησιμοποιήσει τουλάχιστον `expiringCreditMinUsedPercent` (50).
5. Προφυλακτήρας φυσικής επαναφοράς: παράβλεψη όταν το περιφραγμένο παράθυρο 5 ωρών επαναφέρει εντός `sessionResetGuardMinutes` (90) ή το περιφραγμένο εβδομαδιαίο παράθυρο εντός `weeklyResetGuardHours` (12).
6. Εβδομαδιαίος όροφος: παραλείψτε μια επαναφορά 5 ωρών όταν το εβδομαδιαίο υπόλοιπο είναι κάτω από `weeklyFloorPercent` (10).
7. Λειτουργία `last-resort` : παράβλεψη ενώ σε άλλο λογαριασμό εντός πεδίου του ίδιου παρόχου έχει απομείνει τουλάχιστον `poolHeadroomPercent` (10) και στα δύο παράθυρα. Οι ενεργοποιήσεις πίστωσης που λήγουν το παρακάμπτουν.
8. `dry-run` καταγράφει μια σειρά και δεν εξαργυρώνει τίποτα. `last-resort` και `eager` εξαργυρώνουν.

Η έλλειψη δεδομένων ορίου δεν ξεκλειδώνει ποτέ μια εξαργύρωση: ένας άγνωστος χρόνος επαναφοράς ή εβδομαδιαία χρήση παραλείπονται.

**Επαναφορά συνεδρίας Claude :** με απενεργοποιημένη τη δυνατότητα ή `claudeSessionReset` απενεργοποιημένη, η εναλλαγή `autoLimitReset` ανά λογαριασμό αποφασίζει ακριβώς όπως πριν. Με ενεργοποιημένα και τα δύο, η δυνατότητα αντικαθιστά τις εναλλαγές ανά λογαριασμό: ένας λογαριασμός εντός εμβέλειας μπορεί να διεκδικήσει μόνο όταν το επιτρέπει η πολιτική και στη λειτουργία `dry-run` δεν υποβάλλεται αξίωση.

**Ασφάλεια:** η εργασία εξαργυρώνει το πολύ μία πίστωση ανά σημάδι, αποφασίζει πριν από την καταχώριση πιστώσεων (ο λογαριασμός που έχει παραλειφθεί δεν αναφέρεται ποτέ), χρησιμοποιεί κλειδιά αδυναμίας `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` και κάνει back off έναν λογαριασμό για 1 ώρα μετά από μια αποτυχημένη καταχώριση ή εξαργύρωση. Κάθε απόφαση εξαργύρωσης, αποτυχίας και στεγνής εκτέλεσης γράφεται στο `audit_log` (`action: "bankedReset.redeem"`, χωρίς διακριτικά ή πιστωτικά αναγνωριστικά). τα καπάκια μετρώνται από αυτές τις σειρές, επομένως επιβιώνουν από την επανεκκίνηση. Οι επιτυχημένες εξαργυρώσεις ενεργοποιούν επίσης το `provider.reset_redeemed` webhook.

Regression guards: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Συνάφεια συνεδρίας (#7274)

**Εκταση:** μία συνεδρία πελάτη (κεφαλίδα `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) καρφιτσωμένη σε μία σύνδεση, για** κάθε** προμηθευτής.

**Σκοπός:** κρατήστε έναν πράκτορα πολλαπλών στροφών (κωδικός Claude, βοηθός, προσαρμοσμένοι πράκτορες) στον ίδιο λογαριασμό σε όλα τα αιτήματα, μειώνοντας την απώλεια περιβάλλοντος μεταξύ λογαριασμών και επαναλαμβανόμενα 429 κρύας εκκίνησης σε παρόχους με κατάσταση περιόδου σύνδεσης ανά λογαριασμό.

**Εκτέλεση:**

- Ανάλυση TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Νέες καρφίτσες: `fill-first`, `priority` και `cost-optimized` καρφιτσώστε μια νέα περίοδο σύνδεσης στον πρώτο κατάλληλο λογαριασμό κατά σειρά προτεραιότητας (παράβλεψη λογαριασμών με το όριο ταυτόχρονης χρήσης τους), επομένως οι χαμηλότερες προτεραιότητες παραμένουν μόνο ανακατεύθυνση. Οι άλλες στρατηγικές λογαριασμού τον καρφιτσώνουν στον λογαριασμό που χρησιμοποιήθηκε λιγότερο πρόσφατα (`startsNewSessionsOnLru()`).
- Εξαγωγή κεφαλίδας (γενική, οποιοσδήποτε πάροχος): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Πίνακας συνεχούς καρφίτσας: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Ρύθμιση: `sessionAffinityTtlMs` (σφαιρικό TTL σε ms, `0` απενεργοποιεί) — `src/lib/db/settings.ts`. Μετονομάστηκε από το `codexSessionAffinityTtlMs` μόνο για Codex με μετανάστευση `124_generic_session_affinity_ttl.sql`, το οποίο μεταφέρει οποιοδήποτε Codex TTL που είχε ρυθμιστεί προηγουμένως ως η νέα προεπιλογή.

Πριν από #7274, `resolveSessionAffinityTtlMs()` έγινε hard-bailed στο `0` για κάθε πάροχο εκτός από `codex`, επομένως η ρύθμιση TTL (και οι κεφαλίδες περιόδου σύνδεσης) δεν είχαν καμία επίδραση πουθενά αλλού, παρόλο που ο μηχανισμός καρφίτσωσης και η εξαγωγή κεφαλίδας ήταν ήδη αγνωστικές για τον πάροχο. Η επιδιόρθωση αφαίρεσε αυτή την πρόωρη επιστροφή. το TTL εφαρμόζεται πλέον ομοιόμορφα σε κάθε πάροχο που είχε οριστεί παγκοσμίως πάνω από `0`.

Οι τρεις κεφαλίδες συνάφειας περιόδου σύνδεσης δεν προωθούνται ποτέ ανάντη. Οι εκτελεστές — χτίζουν τις δικές τους ανοδικές κεφαλίδες από το μηδέν αντί να περνούν τις κεφαλίδες πελατών, επομένως αυτό παραμένει μόνο ένα αναγνωριστικό εσωτερικής συσχέτισης.

### Failover μετά από ανάκληση διαπιστευτηρίου (`revokedCredentialFailover`)

**Εκταση:** ένα αίτημα πελάτη (κάθε στόχος ενός συνδυαστικού αιτήματος το μοιράζεται). Συμμετοχή; απουσιάζει ή `any-account` διατηρεί το προεπιλεγμένο failover.

**Σκοπός:** όταν ένας λογαριασμός απαντά με μια κλάση ανάκλησης 401 (`token_invalidated`, `token_revoked`, απορριφθέν διακριτικό ανανέωσης, απενεργοποιημένος λογαριασμός), ο προεπιλεγμένος δρομολογητής αναπαράγει το αίτημα στον επόμενο λογαριασμό. Για θέσεις OAuth που μοιράζονται έναν ανάντη χώρο εργασίας (για παράδειγμα πολλές θέσεις ChatGPT Business/Team ), που αναπαράγει μια συνομιλία που ξεκίνησε στην ανακληθείσα θέση σε μια αδερφή θέση του ίδιου χώρου εργασίας. Οι χειριστές που προτιμούν να εμφανίσουν το 401 μπορούν να περιορίσουν ή να απενεργοποιήσουν αυτό το failover.

- Ρύθμιση: `revokedCredentialFailover: { mode, providers }` — `mode` είναι `any-account` (προεπιλογή), `other-workspace` (παράλειψη λογαριασμών με το ίδιο `providerSpecificData.workspaceId`, η τιμή Codex αποστέλλεται ως `chatgpt-account-id`) ή `none` (δεν υπάρχει άλλος λογαριασμός του παρόχου, ο πελάτης λαμβάνει το 401). `providers` αντικαθιστά `mode` ανά αναγνωριστικό παρόχου. Σχήμα: `src/shared/validation/settingsSchemas.ts`; ανάλυση: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Εφαρμογή: `src/sse/handlers/chat/revokedCredentialFailover.ts` (ταξινομητής και προστατευτικό πεδίου αιτήματος), ενσύρματο σε `handleSingleModelChat` σε `src/sse/handlers/chat.ts`. Ένας σύνθετος στόχος των μπλοκ φύλαξης απαντάται τοπικά με `revoked_credential_failover_blocked`, έναν κωδικό εμβέλειας αιτήματος, έτσι ώστε ο λογαριασμός που δεν κάλεσε ποτέ να μην ψύχεται.
- Αλλάζει μόνο η ανακατεύθυνση εντός αιτήματος. Ο ανακληθείς λογαριασμός εξακολουθεί να επισημαίνεται με `markAccountUnavailable` και τη διαδρομή ανανέωσης όπως πριν, και ένα μεταγενέστερο αίτημα δρομολογείται κανονικά. Οι λογαριασμοί χωρίς αναγνωριστικό χώρου εργασίας δεν αντιμετωπίζονται ποτέ ως κοινόχρηστοι. χρησιμοποιήστε `none` όταν αυτό είναι πολύ επιτρεπτό.

Φρουρός παλινδρόμησης: `tests/unit/revoked-credential-failover.test.ts`.

### Αποκλειστικές μισθώσεις διαχειριζόμενης σύνδεσης συνεδρίας

**Εκταση:** ένας ενεργός διαχειριζόμενος HTTP client/session διαθέτει μία κατάλληλη σύνδεση OmniRoute.

**Σκοπός:** παρέχει ανθεκτική αποκλειστική ιδιοκτησία σύνδεσης για πελάτες που χρειάζονται σκληρό φράχτη δρομολόγησης σε όλες τις αιτήσεις. Αυτό διαφέρει από τη συνάφεια συνεδρίας, η οποία είναι μια προτίμηση ήπιας συνέχειας: μια αποκλειστική μίσθωση παραμένει κατάσταση κύκλου ζωής στο SQLite, επιβάλλει την παγκόσμια μοναδικότητα ενεργού κατόχου και ενεργής σύνδεσης και απορρίπτει μια μπαγιάτικη γενιά πριν από την αποστολή του παρόχου.

Η δυνατότητα είναι opt-in ανά κλειδί API. Ένα διαχειριζόμενο κλειδί πρέπει να έχει το εύρος `lease:exclusive` και μια ρητή, μη κενή λίστα `allowedConnections`. Οποιοσδήποτε πελάτης HTTP μπορεί να χρησιμοποιήσει το τελικό σημείο του κύκλου ζωής. Δεν απαιτείται όνομα πελάτη, παράγοντας χρήστη, πάροχος, μέθοδος OAuth ή μοντέλο. Η μίσθωση κατέχει μια σύνδεση, όχι ένα μοντέλο, επομένως μια αλλαγή μοντέλου διατηρεί τη δέσμευση ενώ η σύνδεση παραμένει κανονικά επιλέξιμη. Οι κανόνες κανονικού μοντέλου, ορίου, υγείας, ψυχρής λειτουργίας και λίστας επιτρεπόμενων παραμέτρων παραμένουν έγκυροι και ενδέχεται να μεταφέρουν την ίδια γενιά σε άλλη δωρεάν κατάλληλη σύνδεση.

Ο κύκλος ζωής είναι `POST /api/v1/session-leases` με ενέργειες JSON `acquire`, `renew` και `release`. Τα διαχειριζόμενα αιτήματα συμπερασμάτων παρουσιάζουν την αδιαφανή τιμή `X-OmniRoute-Lease-Owner` και την ακριβή `X-OmniRoute-Lease-Generation`. Ο ιδιοκτήτης χρησιμοποιεί `vlo_` ακολουθούμενο από 43 χαρακτήρες base64url. αποθηκεύεται μόνο SHA-256 hash του. Κάθε τελικός φράκτης αποστολής δεσμεύει επίσης το πιστοποιημένο κλειδί API ID και την ενεργή σύνδεση ID. Οι κεφαλίδες ελέγχου μίσθωσης αφαιρούνται από τα αρχεία καταγραφής, τα στιγμιότυπα αιτημάτων διατηρούνται και οι κεφαλίδες του εκτελεστή ανάντη.

Εάν η κανονική δρομολόγηση έχει επιλέξιμους διαχειριζόμενους υποψηφίους, αλλά κάθε ελεύθερος υποψήφιος καταλαμβάνεται από μια ξένη ενεργή μίσθωση, OmniRoute επιστρέφει HTTP `429`, κωδικό μίσθωσης χωρητικότητας, κατάσταση αναμονής για χωρητικότητα και περιορισμένο `Retry-After` που προέρχεται από την παλαιότερη σχετική λήξη. Η τυπική κενή καταλληλότητα δεν είναι διαμάχη μίσθωσης και διατηρεί την υπάρχουσα σημασιολογία σφαλμάτων δρομολόγησης.

Οι σχετικοί μηχανισμοί παραμένουν χωριστοί:

- Η κατάληψη συνεδρίας OAuth είναι η soft-τοπική διανομή διεργασιών για λογαριασμούς OAuth.
- Οι σηματοφόροι λογαριασμών χορηγούν άδειες συγχρονισμού αιτήματος και τελειώνουν όταν ολοκληρωθεί ένα αίτημα.
- Οι αποκλειστικές διαχειριζόμενες μισθώσεις συνεδρίας αποτελούν ιδιοκτησία διάρκειας ζωής με φράχτη γενιάς.

---

## 3. Κλείδωμα μοντέλου

**Εμβέλεια:** τριάδα provider + connection + model.

**Εμβέλεια κλειδιού ανά κατάσταση:** η κατάσταση που απέτυχε καθορίζει το κλειδί στο οποίο γράφεται ένα κλείδωμα
(`resolveLockoutScope()` στο `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — σήμα ποσόστωσης ή δικαιωμάτων — κλειδώνει την **οικογένεια ποσόστωσης**:
  για το codex ολόκληρη την εμβέλεια `codex` / `spark` (κάθε μοντέλο
  `gpt-5*` της σύνδεσης), ενώ για άλλους providers το
  `getQuotaScopedModelForProvider()`.
- Το `404` κλειδώνει το βασικό μοντέλο (`getModelLockKey()` περιορίζει το `not_found`).
- Οποιαδήποτε άλλη κατάσταση — αποτυχίες μεταφοράς/διακομιστή `5xx` και το
  συνθετικό `502` του OmniRoute από την επικύρωση ποιότητας — κλειδώνει μόνο την **ακριβή**
  πλειάδα provider/connection/model. Μια προβληματική ροή σε ένα μοντέλο δεν αποτελεί ένδειξη
  για την ποσόστωση του λογαριασμού· πριν από αυτόν τον κανόνα, μία κενή απόκριση στο
  `codex/gpt-5.6-luna` αφαιρούσε κάθε μοντέλο `gpt-5*` αυτής της σύνδεσης από
  τη δρομολόγηση για 2–30 λεπτά (με κλιμάκωση), ενώ η ποσόστωσή της παρέμενε ανέγγιχτη.
- Η ρητή επιλογή `scope` του caller υπερισχύει πάντα (το Antigravity περνά `"exact"`).

**Σκοπός:** αποφυγή απενεργοποίησης ολόκληρης σύνδεσης όταν μόνο ένα μοντέλο δεν είναι διαθέσιμο ή περιορίζεται από ποσόστωση.

**Παραδείγματα:**

- Providers ανά μοντέλο που επιστρέφουν 429
- Τοπικοί providers που επιστρέφουν 404 για ένα μοντέλο που λείπει
- Αποτυχίες δικαιωμάτων provider-specific mode/model (π.χ. modes του Grok)

**Υλοποίηση:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Πίνακας ελέγχου cooldown μοντέλων (v3.8.0)

UI: Settings → Model Cooldowns (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Παραθέτει τα ενεργά κλειδώματα με: provider, connection, model, reason, expiresAt. Οι χειριστές μπορούν να ενεργοποιήσουν ξανά χειροκίνητα ένα μοντέλο από την κάρτα.

**REST API:**

- `GET /api/resilience/model-cooldowns` — λίστα ενεργών κλειδωμάτων
- `DELETE /api/resilience/model-cooldowns` — χειροκίνητη επανενεργοποίηση. Body: `{provider, connection, model}`. Auth: management.

### Διαχειριστής cooldown

UI: Monitoring → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Μία σελίδα για κάθε connection που βρίσκεται εκτός δρομολόγησης για παροδικό λόγο, αντί
να ανοίγετε τη σελίδα κάθε provider ξεχωριστά. Παραθέτει cooldown συνδέσεων, κλειδώματα μοντέλων και
τελικές καταστάσεις, τα εκκαθαρίζει ανά connection, για μια επιλογή ή για όλες τις συνδέσεις ενός provider,
και επεξεργάζεται τους συχνότερα ρυθμιζόμενους κανόνες cooldown: `streamStallCooldown.enabled` και το βασικό cooldown
`connectionCooldown` και τα μέγιστα βήματα backoff για OAuth / API-key
(αποθηκεύονται μέσω `PATCH /api/resilience`). Οι τελικές καταστάσεις (`banned`, `expired`, `credits_exhausted`) παρατίθενται,
αλλά δεν εκκαθαρίζονται ποτέ εδώ.

Η κάρτα **Κανόνες cooldown σφαλμάτων** στην ίδια σελίδα επεξεργάζεται τους κανόνες σφαλμάτων χειριστή
(`settings.providerErrorRules`) και τις προεπιλογές catch-all ανά provider
(`settings.providerErrorDefaults`) μέσω `PATCH /api/settings` — δείτε την ενότητα «Κανόνες
που δηλώνονται από τον χειριστή» στην §7 για τον τρόπο αντιστοίχισής τους. Οι διάρκειες είναι Προεπιλογή (χωρίς ρητό cooldown), 30 λεπτά,
1 ώρα, 5 ώρες, 24 ώρες ή μια προσαρμοσμένη τιμή από 1 έως 43.200 λεπτά (30 ημέρες).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: management):

- `GET /api/resilience/cooldowns[?provider=]` — connections με κατάσταση, εναπομείναν cooldown,
  επίπεδο backoff, τύπο τελευταίου σφάλματος και κλειδώματα μοντέλων (χωρίς διαπιστευτήρια)
- `POST /api/resilience/cooldowns` — body `{connectionIds: string[]}` ή
  `{all: true, provider?}`· επιστρέφει `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### UI ρυθμίσεων κλειδώματος μοντέλων + αποκατάσταση με μείωση μετά από επιτυχία (v3.8.23)

Το κλείδωμα μοντέλων μετατράπηκε από συμπεριφορά που ήταν πάντα ενεργή και hardcoded σε ένα πλήρως ρυθμιζόμενο,
προαιρετικό χαρακτηριστικό με τη δική του κάρτα ρυθμίσεων και μια διαδρομή αυτοθεραπευόμενης αποκατάστασης.

**Κάρτα ρυθμίσεων:** Settings → Model Lockout
(`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`).
Αυτή είναι **διαφορετική** από την κάρτα μόνο για ανάγνωση `ModelCooldownsCard` παραπάνω (η οποία απλώς
_παραθέτει_ τα ενεργά κλειδώματα) — η νέα κάρτα _ρυθμίζει τις παραμέτρους_. Οι προεπιλογές βρίσκονται στο `DEFAULT_MODEL_LOCKOUT_SETTINGS`
(`src/lib/resilience/modelLockoutSettings.ts`):

| Ρύθμιση                 | Προεπιλογή                       | Σημασία                                                                            |
| ----------------------- | -------------------------------- | ---------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Κύριος διακόπτης — το κλείδωμα μοντέλων είναι **απενεργοποιημένο από προεπιλογή**. |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Καταστάσεις upstream που υπολογίζονται ως αποτυχία στο επίπεδο μοντέλου.           |
| `baseCooldownMs`        | `120_000` (120 s)                | Αρχική διάρκεια κλειδώματος για την πρώτη αποτυχία.                                |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Ανώτατο όριο για το κλιμακωμένο cooldown.                                          |
| `maxBackoffSteps`       | `10`                             | Μέγιστος αριθμός βημάτων κλιμάκωσης εκθετικού backoff.                             |
| `useExponentialBackoff` | `true`                           | Αν οι επαναλαμβανόμενες αποτυχίες κλιμακώνουν εκθετικά το cooldown.                |

Οι ρυθμίσεις αποθηκεύονται μέσω του κανονικού store ρυθμίσεων και επικυρώνονται μέσω του σχήματος ρυθμίσεων
ανθεκτικότητας· η κάρτα περιορίζει τα `baseCooldownMs`/`maxCooldownMs`
(με `maxCooldownMs ≥ baseCooldownMs`) και το `maxBackoffSteps`.

**Αποκατάσταση με μείωση μετά από επιτυχία:** η αποκατάσταση **δεν** βασίζεται αποκλειστικά στη λήξη του χρονομέτρου. Μια υγιής
απόκριση μειώνει σταδιακά τον μετρητή αποτυχιών του μοντέλου, ώστε ένα μοντέλο που αποκαταστάθηκε
εντός του παραθύρου να σταματά την κλιμάκωση (και να ξεκλειδώνει) πριν από τη λήξη του χρονομέτρου. Σε έναν επιτυχημένο στόχο combo, το `open-sse/services/combo.ts` καλεί το `decayModelFailureCount()`
(`open-sse/services/accountFallback.ts`), το οποίο **υποδιπλασιάζει** το αποθηκευμένο
`failureCount` (`Math.floor(failureCount / 2)`): όταν φτάσει το `0`, η καταχώριση κλειδώματος διαγράφεται πλήρως. Η αντίστοιχη
`recordModelLockoutFailure()` αυξάνει τον μετρητή (και κλιμακώνει το cooldown) σε αποτυχίες εντός του παραθύρου κλιμάκωσης. Αυτή η μείωση μετά από επιτυχία προστίθεται στην απλή λήξη του χρονομέτρου —
οποιαδήποτε από τις δύο διαδρομές μπορεί να ενεργοποιήσει ξανά ένα μοντέλο.

### Cooldown μοντέλου Cross-Key (opt-in, off by default)

**Εκταση:** μοντέλο + παρόχου, σε κάθε connection/key αυτού του παρόχου.

**Σκοπός:** σταματήστε τον πολλαπλασιασμό μιας μεμονωμένης παροδικής διακοπής ανάντη με το μέγεθος της πισίνας κλειδιών. Όταν πολλά διαφορετικά κλειδιά ενός παρόχου απαντούν στο ίδιο μοντέλο με ένα παροδικό σφάλμα διακομιστή, η περιστροφή μέσω των υπόλοιπων κλειδιών απλώς καίει κάθε προσπάθεια για την ίδια αποτυχία. Μόλις ο φύλακας σκοντάψει, ψύχει το μοντέλο στα πλήκτρα ALL για σύντομο χρονικό διάστημα, ώστε η δρομολόγηση να προχωρήσει αμέσως σε ένα μοντέλο ή στόχο αδελφό. άλλα μοντέλα στον ίδιο πάροχο παραμένουν κατάλληλα.

**Εκτέλεση:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), καταγράφηκε από `markAccountUnavailable()` σε `src/sse/services/auth.ts`, συμβουλευτείτε `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` στο `open-sse/services/accountFallback.ts` και διαγράφηκε από `clearModelLock()`, `decayModelFailureCount()` (υγιή απόκριση) και `clearAllModelLockouts()`. `scanTransientModelLock()` και το βοηθητικό πρόγραμμα combo cooldown ταξινομούν τον λόγο `cross_key_model_cooldown` ως παροδικό για σύντομες σύνθετες αναμονές επανάληψης.

**Αμετάβλητα:**

- Απενεργοποίηση εκτός εάν `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (προεπιλογή `false`).
- Ταξίδια μόνο μετά από >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (προεπιλογή `2`)** σαφής** `connectionId` s αποτυγχάνει στο ίδιο `(provider, model)` με καταλληλότητα εντός `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (προεπιλογή `120000`).
- Ένα κλειδί που αποτυγχάνει επανειλημμένα δεν το απενεργοποιεί ποτέ. το παράθυρο αποτυχίας επαναφέρεται όταν σβήσει η ψύξη.
- `429` δεν μετριέται ποτέ, ακόμα κι αν αναφέρεται. μόνο μεταβατικοί κωδικοί 5xx γίνονται δεκτοί (προεπιλογή `502,503,504`).
- Η διάρκεια της ψύξης είναι `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (προεπιλογή `45000`). Η λήξη είναι τεμπέλης και τα μπαγιάτικα failures/entries κλαδεύονται σε ανάγνωση και εγγραφή, με περιορισμένο χάρτη, έτσι ώστε η κατάσταση να μην μπορεί να διαρρεύσει στη μνήμη.
- Προαιρετικό φίλτρο παρόχου: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (κανονικά αναγνωριστικά διαχωρισμένα με κόμματα, απενεργοποίηση όλων των παρόχων = ).

Φρουρός παλινδρόμησης: `tests/unit/cross-key-model-cooldown.test.ts`.

**Κατάσταση:** οι αποκλεισμοί διατηρούνται **στη μνήμη** ( `Map`s ανά διεργασία του `ModelLockoutEntry`, με κλειδιά
`provider:connectionId:model`, ενώ οι αποκλεισμοί ακριβούς εμβέλειας έχουν κλειδιά
`provider:connectionId:exact:model`), δεν αποθηκεύονται στη
βάση δεδομένων — χάνονται κατά την επανεκκίνηση. Οι _ρυθμίσεις_ αποθηκεύονται· η ενεργή _κατάσταση αποκλεισμού_ είναι εφήμερη.

---

## 4. Έλεγχος ταυτόχρονου αριθμού αιτημάτων με quota-share (v3.8.36)

Οι λογαριασμοί συνδρομής (GLM, MiniMax κ.λπ.) συχνά δέχονται μόνο ~1–3 ταυτόχρονα
αιτήματα· η υπέρβαση αυτού του ορίου ενεργοποιεί 429 και περιόδους cooldown. Αυτό είναι ιδιαίτερα
έντονο σε συνδυασμούς **quota-share** (`qtSd/…`), όπου πολλά API keys μοιράζονται τον ίδιο
upstream λογαριασμό. Τρία επίπεδα προστατεύουν έναν κοινόχρηστο λογαριασμό από υπερφόρτωση.

### Όριο ταυτόχρονων αιτημάτων ανά σύνδεση (`max_concurrent`)

Κάθε σύνδεση παρόχου μπορεί να δηλώσει ένα ανώτατο όριο `max_concurrent`
(`provider_connections.max_concurrent`, που ορίζεται στο modal σύνδεσης / API / DB).
Αφήστε το κενό για απεριόριστη λειτουργία. Αυτή είναι η μοναδική ρύθμιση που καθοδηγεί το επίπεδο
σειριοποίησης παρακάτω — ορίστε την στον πραγματικό ταυτόχρονο αριθμό αιτημάτων του λογαριασμού
(π.χ. GLM ~1, MiniMax ~2).

### Όρια ταυτόχρονων αιτημάτων ανά μοντέλο (`modelConcurrency`)

Μια σύνδεση μπορεί επιπλέον να δηλώσει ακριβή όρια ταυτόχρονων αιτημάτων ανά μοντέλο
μέσα στον χάρτη `rateLimitOverrides`:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Ορίστε το στο modal σύνδεσης (**Rate limit overrides → Per-model
concurrency caps**, ένα `model=cap` ανά γραμμή) ή μέσω
`PATCH /api/providers/[id]` με την ίδια μορφή JSON. Βασική σημασιολογία:

- **Όριο για ολόκληρη τη σύνδεση έναντι ειδικού ορίου μοντέλου:** το `maxConcurrent` παραμένει το κοινό
  όριο για ολόκληρη τη σύνδεση. Όταν ισχύουν και τα δύο, και τα δύο όρια αποκτώνται
  ατομικά στο ίδιο σύνθετο όριο
  (`global → provider → account → model`)· η αποτελεσματική συμπεριφορά καθορίζεται από το
  αυστηρότερο ισχύον όριο.
- **Ακριβής αντιστοίχιση κλειδιού μοντέλου:** το κλειδί είναι η συμβολοσειρά μοντέλου που περνά στον
  executor μετά την επίλυση της δρομολόγησης — συνήθως το απλό upstream model id
  (`glm-5`), όχι ένα ψευδώνυμο `provider/model` στην πλευρά του client (`zai/glm-5` δεν
  αντιστοιχεί στο `glm-5`). Οι τιμές είναι θετικά ακέραια όρια ταυτόχρονων αιτημάτων.
- **Τοπική τοποθέτηση σε ουρά, χωρίς ανακάλυψη:** τα επιπλέον αιτήματα τοποθετούνται τοπικά σε ουρά με
  την υπάρχουσα σημασιολογία ουράς/χρονικού ορίου (τυποποιημένα σφάλματα εισαγωγής
  `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL`). Το OmniRoute δεν ανακαλύπτει ούτε
  συμπεραίνει πολιτικές upstream — επιβάλλει τα ακριβή όρια που ρύθμισε ο διαχειριστής.
  Ένα κορεσμένο όριο μοντέλου δεν απενεργοποιεί ποτέ τον πάροχο και δεν δημιουργεί μόνιμο
  αποκλεισμό μοντέλου· η συμπεριφορά 429/cooldown/fallback του upstream παραμένει η εφεδρική
  διαχείριση σφαλμάτων.
- **Εμβέλεια ανά σύνδεση και διεργασία:** τα όρια ισχύουν ανά σύνδεση βάσης δεδομένων και διατηρούνται
  στη μνήμη, επομένως δύο συνδέσεις που επαναχρησιμοποιούν το ίδιο upstream API key δεν
  συγχρονίζονται μεταξύ τους.
- **Η μη ρύθμιση δεν αλλάζει τη συμπεριφορά:** η παράλειψη του χάρτη (ή η διατήρηση του πεδίου του
  dashboard κενή) δεν προσθέτει όριο μοντέλου. Παράδειγμα ρύθμισης χωρίς να δηλώνεται
  καθολικό όριο παρόχου:

```text
glm-5=1
glm-4.7=3
```

### Σειριοποίηση αιτημάτων quota-share

Όταν μια αποστολή quota-share στοχεύει σε σύνδεση που δηλώνει θετικό
`max_concurrent`, τα ταυτόχρονα αιτήματα προς αυτόν τον **λογαριασμό** σειριοποιούνται μέσω ενός
semaphore ανά σύνδεση (κλειδί `qsconn:<connectionId>`): τα επιπλέον αιτήματα **περιμένουν
στην ουρά** αντί να κατακλύζουν τον λογαριασμό. Είναι **fail-open** — μια κορεσμένη
ουρά ή ένα timeout συνεχίζει χωρίς slot, αντί να απορρίψει ποτέ ένα αίτημα που μπορεί να
αποσταλεί. Ενεργοποιείται από **Settings → Resilience → Quota-share per-connection
concurrency** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, προεπιλογή
ενεργοποιημένη). Χωρίς όριο `max_concurrent`, η συμπεριφορά παραμένει αμετάβλητη.

> Το όριο δρομολόγησης quota-share (`selectQuotaShareTarget`, DRR + P2C) είναι από μόνο του
> fail-open και απλώς _υποβαθμίζει την προτεραιότητα_ μιας σύνδεσης που βρίσκεται στο όριο — με
> pool μίας σύνδεσης δεν μπορεί να επιβάλει σκληρό όριο, επομένως αυτό το semaphore είναι που
> στην πράξη περιορίζει την υπερφόρτωση.

### Επανάληψη συνδυασμών με επίγνωση του cooldown

Για κάθε στρατηγική συνδυασμού (όταν είναι ενεργοποιημένη), ένα αίτημα που θα προκαλούσε 429
για ένα ΣΥΝΤΟΜΟ προσωρινό cooldown περιμένει να ολοκληρωθεί και αποστέλλεται ξανά, αντί να
επιστρέψει το 429 — αυτό καλύπτει παράθυρα TPM/RPM κλάσης Gemini (~60s retry-after)
σε συνδυασμούς πολλών μοντέλων, π.χ. όταν και οι δύο στόχοι ενός συνδυασμού 2 μοντέλων
χτυπούν όριο ρυθμού ανά μοντέλο. Η συμπεριφορά περιορίζεται από το `comboCooldownWait`
(`enabled`, `maxWaitMs`, `maxAttempts`,
`budgetMs`) στο **Settings → Resilience**. Δεν περιμένει ποτέ σε
`quota_exhausted` (κλειδωμένο έως τα μεσάνυχτα) ή σε λόγους auth/not-found. Όταν έχει οριστεί το
`comboTimeoutMs`, μια αναμονή που δεν μπορεί να ολοκληρωθεί πριν από αυτή την προθεσμία δεν
ξεκινά (#18998): ο συνδυασμός απαντά αμέσως με την τελική του απόκριση αντί για
`COMBO_TIMEOUT` 504.

Ένας συνδυασμός μπορεί να εξαιρεθεί με `config.comboCooldownWaitEnabled: false`. Μόνο το κυριολεκτικό
`false` απενεργοποιεί αυτές τις κοινόχρηστες αναμονές συνδυασμών (cooldown μετά την αποστολή και
αναμονές ανοίγματος circuit/model-lock πριν από την αποστολή) και την επέκταση του κατώτατου
ορίου timeout από τον προϋπολογισμό αναμονής. Η απουσία ή το `true` διατηρεί την καθολική
πολιτική· το `true` δεν μπορεί να ενεργοποιήσει αναμονή που είναι καθολικά απενεργοποιημένη.
Ένα ρητό `targetTimeoutMs` εξακολουθεί να υπερισχύει. Αυτή η εξαίρεση δεν αλλάζει την ξεχωριστή
αναμονή pre-dispatch του native-Codex turn-pin.

Το ίδιο όριο καλύπτει την περίπτωση pre-dispatch (#16319): όταν κάθε στόχος ενός συνδυασμού
παραλείπεται πριν γίνει οποιαδήποτε προσπάθεια, επειδή το μοντέλο του βρίσκεται σε σύντομο
προσωρινό κλείδωμα, η διαδρομή μηδενικών προσπαθειών περιμένει να λήξει το κλείδωμα σύμφωνα με
τα ίδια όρια και αποστέλλει ξανά, αντί να απαντήσει με
`503 ALL_TARGETS_SKIPPED` χωρίς υπόδειξη. Όταν δεν επιτρέπεται αναμονή (εξαντλήθηκε το όριο,
ο αριθμός προσπαθειών ή ο προϋπολογισμός, ή η λειτουργία είναι απενεργοποιημένη), η τελική
απόκριση αναβαθμίζεται σε `429 rate_limit_error`, μεταφέροντας τα `retry_after` / `reset_at`
από την παλαιότερη λήξη προσωρινού κλειδώματος· τα κλειδώματα quota, auth και not-found
διατηρούν το 503 χωρίς υπόδειξη.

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

## 5. Έλεγχος Αποδοχής Ουράς Αιτημάτων (v3.8.49 · issue #6593)

**Εύρος**: η τοπική ουρά ορίου ρυθμού ανά πάροχο+σύνδεση (`open-sse/services/rateLimitManager.ts`,
με υποστήριξη από το Bottleneck), ένα επίπεδο κάτω από τους τρεις μηχανισμούς παραπάνω.

**Το `maxWaitMs` θέτει όριο στην αναμονή στην ουρά· το `executionMaxWaitMs` θέτει όριο στην εκτέλεση.**
Τα δύο είναι σκόπιμα ξεχωριστά και κανένα δεν τροφοδοτεί το άλλο.

Το `resilienceSettings.requestQueue.maxWaitMs` είναι ο **προϋπολογισμός αναμονής στην ουρά**: καλύπτει
την αναμονή για μια θέση παρόχου και στη συνέχεια την παραμονή σε κατάσταση QUEUED, και ο χρονομετρητής του
μηδενίζεται τη στιγμή που η εργασία εγκαταλείπει το QUEUED και αρχίζει να εκτελείται
(`rateLimitManager.ts`, `wrappedFn`). Ένα αίτημα που τον υπερβαίνει δεν φτάνει ποτέ
στο upstream. Προεπιλογή 30000ms, παρέχεται από το `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
στο `src/lib/resilience/settings.ts` και καρφιτσώνεται από το
`tests/unit/ratelimit-admission-control-6593.test.ts`, ώστε μια αλλαγή σε αυτό να κάνει
εκείνο το τεστ κόκκινο αντί να αφήνει αυτή την παράγραφο σιωπηλά απαρχαιωμένη.

Το `resilienceSettings.requestQueue.executionMaxWaitMs` είναι αυτό που λαμβάνει το Bottleneck
ως `expiration` της εργασίας, του οποίου ο χρονομετρητής ξεκινά μόνο μετά την αποστολή. Είναι
ένα δίχτυ ασφαλείας για εκτελεστές χωρίς δικό τους timeout στο upstream, και
αυξάνεται στο δικό του εκτελεστή timeout έναρξης fetch όταν αυτό είναι μεγαλύτερο, ώστε
να μην μπορεί να κόψει μια υγιή απόκριση εν ώρα πτήσης. Προεπιλογή 600000ms (10 λεπτά).

Η τροφοδοσία του προϋπολογισμού ουράς στο `expiration` είναι αυτό που παλιότερα σκότωνε τις μη
αυξητικές πύλες (non-incremental gateways) στο μέσο της πτήσης — αυτές εκτελούνται νόμιμα για λεπτά πριν από τα πρώτα bytes —
και είναι ο λόγος που ένα expiration εμφανίζεται ως `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) ενώ ο προϋπολογισμός ουράς φέρει τον
κωδικό queue-timeout. Παρακάμψτε οποιοδήποτε από τα δύο μέσω `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ή του πίνακα ελέγχου
(**Settings → Resilience**). Και τα δύο περιορίζονται (clamp) σε 1ms–24h κατά την κανονικοποίηση.

**Προτεραιότητα, και για τα δύο:** η μεταβλητή περιβάλλοντος παρέχει μόνο την _προεπιλογή_. Μια τιμή
αποθηκευμένη στο `resilienceSettings.requestQueue` (πίνακας ελέγχου / API patch, αποθηκευμένη
στο `key_value`) υπερισχύει αυτής, και ένα ανά σύνδεση
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` υπερισχύει εκείνης. Ο ορισμός
της μεταβλητής περιβάλλοντος σε μια εγκατάσταση που έχει ήδη αποθηκευμένη τιμή επομένως
δεν αλλάζει τίποτα — αντ' αυτού καθαρίστε ή ενημερώστε την αποθηκευμένη ρύθμιση.

Η παραμονή στην ουρά περιορίζεται από το `maxWaitMs`· το `maxQueueDepth` παρακάτω περιορίζει πόσοι
καλούντες μπορούν να βρίσκονται σε ουρά ταυτόχρονα.

**Επαναλήψεις που δηλώνονται στο σώμα: ρύθμιση ρυθμού έναντι αποκλεισμού.** Ένα σώμα 429 μπορεί να ονομάσει τη δική του αναμονή
(Gemini `RetryInfo.retryDelay`, κείμενο "retry after Ns"), την οποία
διαβάζει το `updateFromResponseBody`. Μια αναμονή που χωρά στο `maxWaitMs`
της σύνδεσης είναι ρύθμιση ρυθμού (pacing): ο περιοριστής αδειάζει τη δεξαμενή του για τόσο χρόνο και οι κλήσεις σε ουρά
αποστέλλονται όταν αυτή ξαναγεμίσει. Μια αναμονή μεγαλύτερη από το `maxWaitMs` δεν είναι κάτι που η
ουρά μπορεί να περιμένει — το Gemini απαντά σε εξαντλημένη ημερήσια ποσόστωση με
`retryDelay: "86399s"`. Το αναμεταδιδόμενο `Retry-After` στο ανακατασκευασμένο 429 (#16528)
ήδη κάνει τη μηχανή fallback να κλειδώνει το μοντέλο για εκείνο το παράθυρο, αλλά η παύση
του περιοριστή γι' αυτό επίσης θα καθυστερούσε ακόμα οποιαδήποτε κλήση φτάσει νωρίς στο κλειδί
(μετά από μια επαναφορά resilience, για παράδειγμα) για ολόκληρο το `maxWaitMs`. Όταν μια τέτοια αναμονή προέρχεται από ένα τυποποιημένο πεδίο Google `RetryInfo`
(η προέλευση `google_rpc_retry_info`) και ο περιοριστής του κλειδιού είναι
ήδη προσαρμοσμένος στο μοντέλο (βλ. `getLimiterKey`), το 429 γίνεται αντ' αυτού
αποκλεισμός μοντέλου σε εκείνη τη σύνδεση (`lockModelForLongBodyRetry` στο
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, με ανώτατο όριο 24h), και ο
περιοριστής παραμένει χωρίς παύση. Η επιλογή λογαριασμού παρακάμπτει βάσει αυτού του κλειδώματος μέσω
`isModelLocked()`, και το ίδιο κάνει η πύλη πριν την αποστολή του combo για στόχους καρφιτσωμένους
στη σύνδεση. Στο antigravity, του οποίου ο περιοριστής είναι ανά οικογένεια ποσόστωσης, το κλείδωμα είναι
στο ακριβές μοντέλο, όπως τα άλλα του κλειδώματα ποσόστωσης. Το όνομα που ζήτησε ο πελάτης
κλειδώνεται επίσης όταν ένα alias το ανέλυσε σε εκείνο το μοντέλο, επειδή εκείνοι οι έλεγχοι χρησιμοποιούν
το ζητούμενο όνομα· κλειδώνεται ακριβώς (`lockExactModel`), ώστε ένα alias που
διασχίζει μια οικογένεια ποσόστωσης antigravity ή ένα εύρος codex δεν κλειδώνει ποτέ το δικό του. Μια
υπόδειξη σε πεζό κείμενο, ένα μη τυποποιημένο `retryDelay`, ή ένας
περιοριστής κοινός για ολόκληρη τη σύνδεση διατηρεί την παύση. Όταν ο περιοριστής που
η διαδρομή 429 μόλις ανακατασκεύασε κάνει όντως παύση, ένας καλών του οποίου ο εναπομένων χρόνος ουράς τελειώνει
πριν τελειώσει η παύση απορρίπτεται αμέσως με τον κωδικό queue-timeout
(`checkLimiterPause`) αντί να περιμένει να λήξει εκείνος ο χρόνος· το καταγεγραμμένο τέλος είναι
αγκυροβολημένο πριν δημιουργηθεί ο περιοριστής, εκεί όπου το Bottleneck ξεκινά το ρολόι
ανανέωσής του, και οποιαδήποτε μεταγενέστερη αλλαγή στη δεξαμενή το ξεχνά. Καλύπτεται από
τα `tests/unit/rate-limit-long-body-retry-lockout.test.ts` και
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — προαιρετικό όριο αποδοχής (νέο).** Το `resilienceSettings.requestQueue.maxQueueDepth`
περιορίζει πόσα αιτήματα μπορούν να βρίσκονται σε ουρά (δεν έχουν ακόμη αποσταλεί) για έναν
πάροχο+σύνδεση ταυτόχρονα. Όταν η ουρά κρατά ήδη `maxQueueDepth`
αιτήματα, ένα νέο αίτημα απορρίπτεται ταχέως με έναν τυποποιημένο σφάλμα
`code: "RATE_LIMIT_QUEUE_FULL"` **πριν** φτάσει ποτέ στο `limiter.schedule()`
— έτσι η απόρριψη είναι φθηνή και συμβαίνει πριν από οποιαδήποτε downstream
εργασία συμπίεσης prompt / μετάφρασης για εκείνο το αίτημα. Προεπιλογή `0` =
απενεργοποιημένο, διατηρώντας την υπάρχουσα συμπεριφορά ουράς χωρίς όριο· περιορισμένο σε 0–100000.
Παράκαμψη μέσω `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ή
`resilienceSettings.requestQueue.maxQueueDepth` (πίνακας ελέγχου/API patch).

Ο ίδιος ο έλεγχος αποδοχής είναι μια καθαρή συνάρτηση
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) ώστε
να είναι δυνατός ο έλεγχος μονάδας (unit test) χωρίς πραγματικό περιοριστή Bottleneck.

> Το RFC που άνοιξε το #6593 πρότεινε επίσης μια σημαία
> `bypassCompressionOnRateLimit`. Το pipeline
> `open-sse/services/compression/` αυτού του αποθετηρίου αφορά συμπίεση
> prompt/πλαισίου στο εξερχόμενο αίτημα LLM (`chatCore.ts`, γύρω από το
> μπλοκ `resolveCompressionSettings`/`selectCompressionStrategy`), όχι
> συμπίεση απόκρισης HTTP σε συνθετικά σώματα 429 — δεν υπάρχει αντίστοιχη
> διαδρομή κώδικα για μια κυριολεκτική σημαία παράκαμψης. Αυτό το βήμα
> συμπίεσης prompt εκτελείται επί του παρόντος _πριν_ από το
> `withRateLimit()` στο pipeline του αιτήματος, επομένως η αναδιάταξη ώστε
> να παραλείπεται σε απόρριψη λόγω γεμάτης ουράς είναι μια ξεχωριστή,
> μεγαλύτερη αλλαγή από το εύρος αυτού του issue· σκόπιμα **δεν**
> υλοποιήθηκε εδώ και αφήνεται ως follow-up, αν το κέρδος εξοικονόμησης CPU
> αξίζει τον κίνδυνο της αναδιάταξης.

### Δίχτυ Ασφαλείας Αυτόματης Ενεργοποίησης Rate-Limit & Προστασία Σύνδεσης (`rateLimitProtection`)

**Δίχτυ ασφαλείας αυτόματης ενεργοποίησης** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, προεπιλογή `true`):
Από προεπιλογή, το OmniRoute ενεργοποιεί αυτόματα την προστασία ουράς rate-limit για όλες τις ενεργές συνδέσεις παρόχων με κλειδί API (`getProviderCategory(provider) === "apikey"`). Αυτό διασφαλίζει ότι τα εισερχόμενα αιτήματα προς upstream κλειδιά API με ευαισθησία στον ρυθμό μπαίνουν σε ουρά και περιορίζονται μέσω Bottleneck, αντί να ξεσπούν σε upstream σφάλματα 429. Το δίχτυ ασφαλείας μπορεί να παρακαμφθεί μέσω της μεταβλητής περιβάλλοντος `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` το απενεργοποιεί, `true`/`1`/`on` το επιβάλλει), η οποία υπερισχύει της αποθηκευμένης ρύθμισης του πίνακα ελέγχου (**Ρυθμίσεις → Ανθεκτικότητα** / `PATCH /api/resilience`).

**Σημασιολογία του ανά-σύνδεση `rateLimitProtection`:**
Η ανά-σύνδεση προστασία rate-limit παρακολουθείται μέσω του δυαδικού πεδίου `rateLimitProtection` στις συνδέσεις παρόχων (αποθηκεύεται ως `rate_limit_protection` στην SQLite):

- **Ρητή ενεργοποίηση (`rateLimitProtection === true`)**: Η προστασία rate-limit ενεργοποιείται ρητά για αυτή τη σύνδεση, ανεξάρτητα από την κατηγορία του παρόχου ή από το αν το δίχτυ ασφαλείας αυτόματης ενεργοποίησης είναι ενεργό.
- **Ρητή απενεργοποίηση (`rateLimitProtection === false`)**: Απενεργοποιεί τη ρητή προστασία, αλλά **δεν** εξαιρεί μια ενεργή σύνδεση κλειδιού API από το καθολικό δίχτυ ασφαλείας αυτόματης ενεργοποίησης. Στην `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), το `false` και το `undefined` είναι ισοδύναμα: μόνο το `rateLimitProtection === true` αντιμετωπίζεται ως ρητή παράκαμψη. Αν το `rateLimitProtection` είναι `false` (ή δεν έχει οριστεί), μια ενεργή σύνδεση κλειδιού API εξακολουθεί να ικανοποιεί τη συνθήκη αυτόματης ενεργοποίησης και παραμένει προστατευμένη από rate-limit.
- **Καμία εξαίρεση ανά σύνδεση**: Ένας χειριστής δεν μπορεί επί του παρόντος να εκφράσει «αυτή η μεμονωμένη ενεργή σύνδεση κλειδιού API πρέπει να λειτουργεί χωρίς προστασία ουράς rate-limit» διατηρώντας παράλληλα την αυτόματη ενεργοποίηση ενεργή για τις υπόλοιπες. Για να λειτουργήσουν οι συνδέσεις κλειδιών API εντελώς χωρίς ουρές rate-limit, το δίχτυ ασφαλείας πρέπει να απενεργοποιηθεί καθολικά (`RATE_LIMIT_AUTO_ENABLE=false` ή `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Υποστηριζόμενες διαδρομές εγγραφής:**

- **`POST /api/rate-limits`**: Η υποστηριζόμενη διαδρομή εγγραφής διαχείρισης για εναλλαγή του `rateLimitProtection` μιας σύνδεσης (`{ connectionId: string, enabled: boolean }`). Η κλήση με `enabled: true` ενεργοποιεί τη ρητή προστασία· η κλήση με `enabled: false` αφαιρεί τη ρητή προστασία (αν και οι ενεργές συνδέσεις κλειδιών API παραμένουν καλυμμένες από το καθολικό δίχτυ ασφαλείας, εφόσον η αυτόματη ενεργοποίηση είναι ενεργή).
- **`PUT /api/providers/[id]`**: Σκόπιμα **δεν** δέχεται ούτε αλλάζει το `rateLimitProtection` (#11278). Η ενημέρωση των μεταδεδομένων σύνδεσης παρόχου μέσω `PUT /api/providers/[id]` δεν θα αλλάξει ποτέ την αποθηκευμένη κατάσταση προστασίας rate-limit.

---

## 6. Επιτηρητής αργής ροής (#9709)

Ο προαιρετικός προφυλακτήρας `resilienceSettings.streamRecovery.throughputWatchdog` ανιχνεύει ένα ανοδικό ρεύμα που εξακολουθεί να στέλνει κομμάτια αλλά παράγει έξοδο βοηθού κάτω από τον ρυθμισμένο ρυθμό ωφέλιμης εξόδου. Διακρίνεται σκόπιμα από το χρονικό όριο αδράνειας: οι καρδιακοί παλμοί και τα μεταδεδομένα δεν επαναφέρουν κανένα χρονόμετρο και δεν υπολογίζονται ως πρόοδος. Διαφέρει επίσης από την προθεσμία σκληρής προσπάθειας (#9153), η οποία παραμένει ένα απόλυτο ανώτατο όριο ασφάλειας ανεξάρτητα από την ποιότητα παραγωγής.

Ο φύλακας απαιτεί μια περίοδο προθέρμανσης που ακολουθείται από ένα πλήρες κυλιόμενο παράθυρο για να μπορέσει να ματαιώσει. Μετρά τα δέλτα κειμένου από συμβάντα εξόδου API Ολοκληρώσεις και Αποκρίσεις (ένας συντηρητικός διακομιστής μεσολάβησης byte UTF-8 ), αγνοεί συμβάντα μόνο για χρήση και κενά και αναστέλλει την κρίση ενώ βρίσκονται σε εξέλιξη συμβάντα κλήσης εργαλείων ή συλλογισμού. Είναι απενεργοποιημένο από προεπιλογή και μπορεί να ενεργοποιηθεί με `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (αυτή η τιμή env εμφανίζει μόνο το προεπιλεγμένο — κερδίζει ένα αποθηκευμένο `resilienceSettings.streamRecovery.throughputWatchdog.enabled` boolean. δείτε τη σημείωση προτεραιότητας env-vs-dashboard στην κορυφή αυτού του οδηγού). το παράθυρο, η προθέρμανση, ο ελάχιστος ρυθμός και η ελάχιστη μετρήσιμη έξοδος οριοθετούνται από το κανονικό επίπεδο κανονικοποίησης ρυθμίσεων ελαστικότητας.

Όταν είναι ενεργοποιημένη, η ματαίωση του φύλακα εφαρμόζεται μόνο στην ενεργή προσπάθεια ανάντη. Πριν από οποιαδήποτε byte ορατά από τον πελάτη, η υπάρχουσα διαδρομή πρόωρης ανάκτησης του ίδιου λογαριασμού μπορεί να ανοίξει ξανά την προσπάθεια. Μετά τη δέσμευση, η ροή δεν επαναλαμβάνεται ποτέ στα τυφλά. μόνο το υπάρχον ασφαλές συμβόλαιο συνέχισης στη μέση ροή μπορεί να συρράψει ένα επίθημα. Η οριστικοποίηση παραμένει απλή, επομένως η λογιστική χρήσης και η έκδοση σηματοφόρου δεν είναι διπλές.

---

## 7. Επαναδιατύπωση κατάστασης upstream (λανθασμένα σφάλματα quota)

**Εμβέλεια:** μία πύλη upstream που αναφέρει προσωρινή εξάντληση quota με λανθασμένη κατάσταση HTTP.

**Σκοπός:** διόρθωση μιας παραπλανητικής κατάστασης ΠΡΙΝ από την ταξινόμηση, ώστε οι downstream καταναλωτές (μηχανή fallback, συγκέντρωση combo, απόκριση προς τον client) να βλέπουν την πραγματική δυνατότητα επανάληψης του σφάλματος.

Ορισμένες πύλες σηματοδοτούν την ΠΡΟΣΩΡΙΝΗ εξάντληση quota με κατάσταση HTTP που
δεν επιτρέπει επανάληψη. Το `agentrouter.org` επιστρέφει `403` (μερικές φορές `400`)
με σώμα στα κινεζικά (`用户额度不足` / `额度不足`) αντί για το τυπικό `429`. Οι client
όπως το Claude Code αντιμετωπίζουν το `403` ως μόνιμο και ματαιώνουν τη συνεδρία, ενώ
χωρίς τη διόρθωση η μηχανή fallback θα το ταξινομούσε ως `AUTH_ERROR` αντί για
συμβάν quota.

**Υλοποίηση:**

- Μητρώο + matcher: `open-sse/config/upstreamStatusRestatement.ts` — μια λίστα κανόνων ανά πάροχο (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), αντιστοιχισμένη μέσω `applyStatusRestatement()`.
- Σημείο κλήσης: το block `providerFailure:` στο
  `open-sse/handlers/chatCore.ts` (περίπου στη γραμμή 3654), αμέσως μετά την
  ανάλυση μιας upstream απόκρισης με κατάσταση HTTP σφάλματος από την
  `parseUpstreamError()` (`!providerResponse.ok`) και πριν εκτελεστεί οποιαδήποτε
  ταξινόμηση, ώστε κάθε downstream καταναλωτής να βλέπει τη διορθωμένη
  κατάσταση. Τα σφάλματα που είναι ενσωματωμένα σε μια ροή SSE `200` ακολουθούν
  ξεχωριστή, μεταγενέστερη διαδρομή ανάλυσης της ροής και **δεν** καλύπτονται από
  αυτό το hook σήμερα — πρόκειται για γνωστό περιορισμό, ο οποίος δεν απαιτείται
  ακόμη για το misstatus του agentrouter (το οποίο εμφανίζεται ως κατάσταση HTTP
  σφάλματος).
- Επιλεξιμότητα επανάληψης: το `429` περιλαμβάνεται στο
  `RETRY_AFTER_ELIGIBLE_STATUSES`
  (`open-sse/services/combo/unavailableRetryGate.ts`), επομένως ένα
  αναδιατυπωμένο σφάλμα μεταφέρει πραγματικό χρονικό παράθυρο επανάληψης αντί να
  εμφανίζεται ως ανενεργό `403`.
- Το συνθετικό `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`)
  είναι μόνο αυτό που η αναδιατυπωμένη απόκριση γνωστοποιεί στον **client**· δεν
  αποτελεί το εσωτερικό διάστημα cooldown/lockout της σύνδεσης — αυτό καθορίζεται
  ξεχωριστά από τον μηχανισμό που πράγματι χειρίζεται το αναδιατυπωμένο σφάλμα
  (το κλιμακούμενο backoff του Connection Cooldown, §2, με βασική τιμή
  `3s` για providers API-key ή το Model Lockout, §3, για providers με quota ανά
  μοντέλο όπως το agentrouter). Ο router μπορεί να γίνει εσωτερικά επιλέξιμος για
  επανάληψη νωρίτερα από το παράθυρο των 60s που διαφημίζει στον client — σκόπιμο
  περιθώριο και όχι σφάλμα.

Τα μόνιμα σφάλματα (το `无权访问模型` του agentrouter — δεν υπάρχει πρόσβαση σε
αυτό το μοντέλο) **ΠΟΤΕ** δεν αναδιατυπώνονται: το `excludeMarkers` υπερισχύει του
κανόνα ακόμη και όταν ταιριάζει το `textMarkers`, επομένως το σφάλμα διατηρεί την
αρχική του κατάσταση και τίποτα δεν το επαναλαμβάνει επ’ αόριστον. Ο κανόνας
ταξινόμησης του provider που αντιστοιχεί σε αυτό
(`agentrouter-model-access-denied` στο `open-sse/config/providerErrorRules.ts`:
`reason: "auth_error"`, `scope: "model"`, δηλωμένο βασικό cooldown `6h`) εξετάζεται
από το `checkFallbackError` (`open-sse/services/accountFallback.ts`)
_πριν_ από την πρώιμη γενική επιστροφή της κατηγορίας apikey `FORBIDDEN`, με
προϋπόθεση το `honorsRuleLockScope(provider)` (#10334 — επί του παρόντος
αποκλειστικά για το agentrouter μέσω της allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` στο `providerErrorRules.ts`). Το δηλωμένο
cooldown 6h του κανόνα μεταφέρεται ως `fallbackResult.baseCooldownMs`, όμως
εξακολουθεί να τροφοδοτεί την προϋπάρχουσα διαδρομή lockout ανά μοντέλο για quota
(`lockModelIfPerModelQuota()` /
`recordModelLockoutFailure()`, η οποία δεν άλλαξε από το #10334 παρά μόνο ως προς
την πηγή του cooldown): περιορίζεται από την τιμή
`mlSettings.maxCooldownMs` του operator (προεπιλογή
`1_800_000ms` / 30min), όπως κάθε άλλο lockout μοντέλου, και ο _αποθηκευμένος
λόγος lockout_ παραμένει το προϋπάρχον hardcoded `"forbidden"`, όχι το
`"auth_error"` του κανόνα — μόνο η διάρκεια του cooldown εφαρμόζεται από άκρο σε
άκρο, όχι η συμβολοσειρά του λόγου. Η ίδια η σύνδεση παραμένει ενεργή· τα
αδελφά μοντέλα στην ίδια σύνδεση δεν επηρεάζονται.

Τα αναδιατυπωμένα σφάλματα quota (`额度不足`) φτάνουν σε κανόνα provider στην
παραγωγή (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope:
"connection"`, χωρίς δικό του δηλωμένο cooldown — εφαρμόζεται η προεπιλογή
κλιμακούμενου backoff του persistence layer). Από το #10334, το `scope` στο
`ProviderErrorRuleMatch` καταναλώνεται από άκρο σε άκρο, αλλά **μόνο** για
providers που περιλαμβάνονται στην allowlist
`HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — σήμερα μόνο το
`"agentrouter"`, μέσω του `honorsRuleLockScope()`). Για κάθε άλλο provider το
`scope` παραμένει πληροφοριακό, ακριβώς όπως πριν από το #10334.
Το `checkFallbackError` εκθέτει το scope του κανόνα που αντιστοιχίστηκε ως
`fallbackResult.ruleScope`. Το
`isAgentrouterConnectionQuotaScope()`
(`src/sse/services/auth.ts`) είναι ο κοινόχρηστος έλεγχος που επιβεβαιώνει ότι
ένα `ruleScope` είναι πράγματι ασφαλές να εφαρμοστεί ως σήμα σε επίπεδο σύνδεσης
με αυτόματη ανάκαμψη (scope `"connection"`, reason `quota_exhausted`, ποτέ
`permanent`, ποτέ `creditsExhausted` — άμυνα έναντι μελλοντικού συνδυασμού του
scope `"connection"` με μόνιμη κατάσταση λογαριασμού). Δύο καταναλωτές το καλούν:

- **Επιμονή** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): αντί να πέσεις στον πάροχο διαβίβασης** ανά μοντέλο** κλάδος κλειδώματος (ο agenttrouter είναι `passthroughModels: true` → `hasPerModelQuota()` επιστρέφει `true`), εφαρμόζει ένα** προσωρινή ψύξη σύνδεσης** — `testStatus: "unavailable"` + `rateLimitedUntil`, ποτέ κατάσταση τερματικού (`credits_exhausted`/`banned`/`expired`) —, επομένως η σύνδεση αποκαθίσταται από μόνη της μόλις λήξει η ψύξη αντί να απαιτείται μη αυτόματη επαναφορά διαπιστευτηρίων. Παράβλεψη για συνδέσεις με `disableCooling: true` (#2997): αυτή η εξαίρεση παρακάμπτει επίσης το κλείδωμα ανά μοντέλο, επομένως η σύνδεση παραμένει δρομολογήσιμη (βλ. "Εξαίρεση από ψύξη ανά σύνδεση" παρακάτω).
- **Συνδυαστική δρομολόγηση με ίδιο αίτημα** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): το ίδιο προστατευτικό σηματοδοτεί τη σύνδεση στο σετ `exhaustedConnections` στη μνήμη, με πλήκτρα `${provider}:${connectionId}`. Αυτό παραλείπει μόνο έναν εναπομείναν στόχο ΙΔΙΟ ΑΙΤΗΜΑ που _η ίδια φέρει ήδη αυτό ακριβώς `connectionId`_ στο δικό του αντικείμενο στόχο (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` πριν από την αναζήτηση `exhaustedConnections` ) — έναν απλό συνδυασμό λίστας μοντέλων, όπου οι στόχοι αδελφών δεν φέρουν δικό τους καρφιτσωμένο `connectionId` και ένας δεν επιλύεται ποτέ μόνο από το κλειδί κεφαλής που χτυπιέται ανά αποστολή, `X-OmniRoute-Selected-Connection-Id`. Για αυτήν την κοινή περίπτωση, η πραγματική προστασία έναντι ενός εναπομείναντος σκέλους που επαναχρησιμοποιεί τον μόλις εξαντλημένο λογαριασμό είναι NOT αυτό το Σετ — είναι το επίπεδο επιμονής παραπάνω (το `rateLimitedUntil` της σύνδεσης είναι τώρα στο μέλλον) σε συνδυασμό με αυτόν τον ίδιο προφυλακτήρα που καταστέλλει το `transientRateLimitedProviders` για την αποτυχία (βλ. "Σχεδίαση δύο σταδίων" και το σχόλιο κωδικού στο `isAgentrouterConnectionQuotaScope` αριστερά με το `targetExhaustion.ts`: `allowRateLimitedConnection` `combo.ts`-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) κάνει NOT για τα υπόλοιπα σκέλη του παρόχου, επομένως το φίλτρο `rateLimitedUntil` της επιλογής διαπιστευτηρίων (`src/sse/services/auth.ts:1238`) τηρείται κανονικά και ένα εναπομείναν σκέλος είτε επιλέγει μια διαφορετική, ακόμα κατάλληλη σύνδεση agentrouter είτε αποτυγχάνει χωρίς διαπιστευτήρια χωρίς διαπιστευτήρια — απλώς εξαναγκάζει τη σύνδεσή του προς τα κάτω.

### Σχεδιασμός δύο σταδίων: επαναδιατύπωση κατάστασης και, στη συνέχεια, ταξινόμηση

Η επαναδιατύπωση κατάστασης (`upstreamStatusRestatement.ts`) και οι κανόνες
ταξινόμησης provider (`open-sse/config/providerErrorRules.ts`,
`providerRuleRegistry`) είναι ξεχωριστά μητρώα που χρησιμοποιούν ως κλειδιά
το αναγνωριστικό του provider και δείκτες κειμένου, αλλά εκτελούνται σε
διαφορετικά σημεία και εξυπηρετούν διαφορετικούς σκοπούς: η επαναδιατύπωση
ξαναγράφει έγκαιρα την κατάσταση HTTP στο `chatCore.ts`, ενώ οι κανόνες
ταξινόμησης επιλέγουν το εφεδρικό `reason` και κλειδώνουν το `scope`
(`model` / `provider` / `connection`) μέσα στη `checkFallbackError()`
(`open-sse/services/accountFallback.ts`).

Οι κανόνες ταξινόμησης βλέπουν μόνο το πλήρες **κείμενο** σφάλματος
(απαραίτητο για την αντιστοίχιση δεικτών του σώματος, όπως το `额度不足`) για
τους provider που παρατίθενται στη λίστα επιτρεπόμενων
`FULL_TEXT_RULE_PROVIDERS` στο `providerErrorRules.ts` — επί του παρόντος μόνο
τον `"agentrouter"`. Για κάθε άλλον provider του **ενσωματωμένου καταλόγου**,
η `checkFallbackError` διαβιβάζει στη `getProviderErrorRuleMatch` μόνο το
δομημένο σφάλμα (`{code, type}`), το οποίο επαρκεί για κανόνες που βασίζονται
σε κεφαλίδες/κατάσταση/κωδικό, αλλά δεν έχει πρόσβαση σε δείκτες κειμένου του
σώματος. Η βοηθητική `resolveRuleMatchBody()` εκτελεί αυτήν την επιλογή:
πλήρες κείμενο σφάλματος για τους provider της λίστας επιτρεπόμενων, το
δομημένο σφάλμα για όλους τους υπόλοιπους. Η προσθήκη ενός **ενσωματωμένου**
provider στη `FULL_TEXT_RULE_PROVIDERS` είναι ρητή επιλογή ανά provider — η
λίστα υπάρχει ώστε η προεπιλεγμένη διαδρομή για κάθε provider που δεν
περιλαμβάνεται σε αυτήν να παραμένει byte-for-byte αμετάβλητη.

Το `scope` ενός κανόνα (`model` / `provider` / `connection`) είναι ξεχωριστή
επιλογή από τη `FULL_TEXT_RULE_PROVIDERS`: η `checkFallbackError` το εμφανίζει
μόνο ως `fallbackResult.ruleScope`, και οι καταναλωτές στα επόμενα στάδια το
λαμβάνουν υπόψη ως κάτι περισσότερο από ενημερωτική ετικέτα μόνο για provider
της λίστας επιτρεπόμενων `HONORS_RULE_LOCK_SCOPE_PROVIDERS` στο ίδιο αρχείο
(μέσω της `honorsRuleLockScope()` — σήμερα μόνο τον `"agentrouter"`). Δείτε
την ενότητα "Επαναδιατυπωμένα σφάλματα quota" παραπάνω για το τι κάνει
πραγματικά μια αντιστοίχιση `scope: "connection"` όταν ένας provider
περιλαμβάνεται σε αυτήν τη λίστα επιτρεπόμενων.

**#11104 — οι κανόνες που δηλώνονται από τον χειριστή παρακάμπτουν και τις δύο λίστες επιτρεπόμενων.** Ένας χειριστής μπορεί να δηλώσει έναν κανόνα
ανά provider κατά τον χρόνο εκτέλεσης μέσω του
`settings.providerErrorRules`
(`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`)
χωρίς να επεξεργαστεί αυτό το αρχείο. Η υπαγωγή ενός κανόνα χειριστή στις
`FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — λίστες
επιτρεπόμενων που προορίζονται να προστατεύουν την **προεπιλεγμένη**
συμπεριφορά των κανόνων του ενσωματωμένου καταλόγου — θα καθιστούσε τον
μηχανισμό ρυθμίσεων ανενεργό για κάθε provider εκτός από όσους αναφέρονται
ήδη σε αυτές, καθώς η δήλωση του κανόνα αποτελεί ήδη ρητή επιλογή του
χειριστή. Οι `resolveRuleMatchBody()` και `honorsRuleLockScope()` ελέγχουν
πρώτα τη `hasOperatorRuleForProvider()`: ένας provider με κανόνα χειριστή
λαμβάνει το ακατέργαστο κείμενο σφάλματος και το δηλωμένο `scope` του
λαμβάνεται υπόψη, ανεξάρτητα από το αν εμφανίζεται επίσης σε οποιαδήποτε από
τις δύο λίστες επιτρεπόμενων.

**Κανόνες που δηλώνονται από τον χειριστή** (`OperatorProviderErrorRule`):
κάθε κανόνας διαθέτει ένα προαιρετικό `status` και ένα προαιρετικό `match`
(μια απλή υποσυμβολοσειρά του κειμένου σφάλματος χωρίς διάκριση πεζών-κεφαλαίων,
ποτέ RegExp, επομένως δεν μπορεί να προκαλέσει ReDoS), και πρέπει να ορίζει
τουλάχιστον ένα από τα δύο. Όταν ορίζονται και τα δύο, συνδυάζονται με AND·
ένα πεδίο που παραλείπεται αντιστοιχεί σε οτιδήποτε, επομένως το
`{match: "insufficient_quota"}` αντιστοιχεί σε οποιαδήποτε κατάσταση που
περιέχει αυτόν τον κωδικό. Κερδίζει ο πρώτος κανόνας που αντιστοιχεί.
Το `cooldownMs` δέχεται έως και 30 ημέρες· συνολικά επιτρέπονται το πολύ 50
κανόνες.

**Προεπιλογές catch-all** (`settings.providerErrorDefaults`, προαιρετική ενεργοποίηση, ορίζεται μέσω του
`setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}`
με `cooldownMs` από 1 λεπτό έως 30 ημέρες. Μια προεπιλογή εφαρμόζεται μόνο όταν δεν
έχει αντιστοιχιστεί κανένας κανόνας χειριστή και κανένας κανόνας του ενσωματωμένου καταλόγου, και μόνο σε σφάλματα 402, 403, 408,
429 και 5xx. Τα σφάλματα μορφής αιτήματος (400, 404, 409, 413, 422) και τα
γυμνά 401 διατηρούν τον δικό τους χειρισμό. Χωρίς ρητό `reason`, η αιτία προκύπτει από
το status, με τον ίδιο τρόπο που το κάνει η `classifyError`. Η δήλωση μιας προεπιλογής μετρά ως
κανόνας χειριστή για τη `hasOperatorRuleForProvider()`, επομένως το `scope` της (προεπιλεγμένη τιμή
`"connection"`) τηρείται. Το ενεργό cooldown μιας προεπιλογής είναι το μεγαλύτερο από το
`cooldownMs` της και την υπόδειξη επανάληψης του ίδιου του provider (`Retry-After`,
`x-ratelimit-reset` ή υπόδειξη reset στο σώμα, η ίδια υπόδειξη που λαμβάνει υπόψη η μηχανή όταν
είναι ενεργοποιημένη η ρύθμιση connection-cooldown «use upstream retry hints»),
οπότε μια προεπιλογή μπορεί να επιμηκύνει μια σύντομη υπόδειξη upstream, αλλά ποτέ να συντομεύσει ένα πραγματικό reset.
Ένας ρητός κανόνας χειριστή διατηρεί το ακριβές `cooldownMs` του. Ούτε ένας κανόνας ούτε μια προεπιλογή παρακάμπτει τους
φραγμούς connection-cooldown στο `markAccountUnavailable`: ένα ενεργό, μεγαλύτερο
cooldown δεν συντομεύεται ποτέ και ένα τερματικό status δεν αντικαθίσταται ποτέ. Οι
ενσωματωμένοι ανιχνευτές κειμένου που εκτελούνται νωρίτερα στο `checkFallbackError` (εξαντλημένες πιστώσεις,
ημερήσιο quota, απενεργοποιημένος λογαριασμός) εξακολουθούν να έχουν προτεραιότητα για τις δικές τους
φράσεις.

**Γνωστό κενό — το `providerRuleRegistry` δεν ελέγχεται ποτέ για HTTP 400.**
Ο κλάδος `BAD_REQUEST` του `checkFallbackError` ταξινομεί το status 400 αποκλειστικά μέσω
των δικών του πινάκων μοτίβων (`MODEL_ACCESS_DENIED_PATTERNS`,
`CONTEXT_OVERFLOW_PATTERNS` κ.λπ. στο `accountFallback.ts`) και επιστρέφει πριν
φτάσει στον κλάδο `configuredRule`/`getProviderErrorRuleMatch` που βρίσκεται παραπάνω.
Ένας κανόνας του ενσωματωμένου καταλόγου (ή ένας κανόνας χειριστή) με
`status: 400` είναι συντακτικά έγκυρος, αλλά δεν θα ενεργοποιηθεί ποτέ. Κανένας υπάρχων κανόνας δεν στοχεύει σήμερα το 400,
επομένως τίποτα στην παραγωγή δεν επηρεάζεται — όμως ένας μελλοντικός κανόνας 400 χρειάζεται πρώτα αλλαγή σε αυτόν τον
κλάδο, κάτι που αποτελεί μεγαλύτερη αλλαγή από την προσθήκη ενός κανόνα (επαναταξινομεί το 400 για κάθε provider που
βασίζεται ήδη στη συμπεριφορά των πινάκων μοτίβων) και βρίσκεται εκτός πεδίου εφαρμογής για την προσθήκη κανόνα σε έναν provider.

### Προσθήκη νέου gateway που παρουσιάζει εσφαλμένα το quota

1. Καταχωρίστε έναν πίνακα κανόνων στο `statusRestatementRegistry`
   (`open-sse/config/upstreamStatusRestatement.ts`). Διατηρήστε τα `textMarkers`
   ειδικά για τον provider· μην επαναχρησιμοποιείτε γενικές αγγλικές φράσεις που συγκρούονται με τα
   `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Προαιρετικά, καταχωρίστε κανόνες ταξινόμησης στο
   `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) για να επιλέξετε το σωστό
   πεδίο κλειδώματος (`connection` για quota σε επίπεδο λογαριασμού, `model` για σφάλματα ανά μοντέλο). Αυτό το βήμα
   τίθεται σε ισχύ στην παραγωγή μόνο για providers των οποίων οι κανόνες χρειάζονται το πλήρες κείμενο σφάλματος
   (δείκτες σώματος): προσθέστε το id του provider στο `FULL_TEXT_RULE_PROVIDERS` στο ίδιο αρχείο — διαφορετικά το
   `checkFallbackError` περνά στον κανόνα μόνο το δομημένο
   σφάλμα `{code, type}` και ένας κανόνας κειμένου σώματος δεν θα αντιστοιχιστεί ποτέ σε ζωντανή κίνηση.
   Κανόνες που αντιστοιχίζονται αποκλειστικά βάσει `status`/`headers` (όπως εκείνοι των Opencode ή
   Minimax) δεν χρειάζονται αυτή την προαιρετική ενεργοποίηση. Ξεχωριστά, αν ο κανόνας δηλώνει
   `scope: "connection"` και ο σκοπός είναι ένα πραγματικό cooldown σε επίπεδο σύνδεσης
   συν παράλειψη του ίδιου συνδυασμού αιτήματος (και όχι απλώς μια ενημερωτική ετικέτα), προσθέστε το id του provider στο
   `HONORS_RULE_LOCK_SCOPE_PROVIDERS` στο ίδιο αρχείο — αυτό ελέγχει την κατανάλωση τύπου
   `isAgentrouterConnectionQuotaScope()` στο `markAccountUnavailable()`
   (`src/sse/services/auth.ts`) και στο
   `applyComboTargetExhaustion()`
   (`open-sse/services/combo/targetExhaustion.ts`)· χωρίς αυτό, το `scope`
   εξακολουθεί να περνά μέσω του `fallbackResult.ruleScope`, αλλά τίποτα δεν το χρησιμοποιεί.
3. Προσθέστε unit tests που να αντικατοπτρίζουν τα
   `tests/unit/upstream-status-restatement.test.ts`
   και `tests/unit/agentrouter-error-rules.test.ts` (συμπεριλαμβανομένων των
   ελέγχων not-permanent / not-creditsExhausted και — αν ο provider χρειάζεται
   τη λίστα επιτρεπόμενων — ενός test που επιβεβαιώνει ότι η
   `resolveRuleMatchBody()` επιστρέφει το πλήρες κείμενο μόνο για τον συγκεκριμένο provider).

Δεν χρειάζονται αλλαγές στα `chatCore.ts`, `classifyError` ή στο combo.

#### Κλειδαριά με κάδο εξόδου (#10880)

Οι πάροχοι σε `EGRESS_BUCKETED_LOCK_PROVIDERS` (οικογένεια ανοιχτού κωδικού) αντιμετωπίζονται ως ανοδικά με κάδο IP (το επίπεδο ελεύθερου κωδικού είναι IP-κάδος, όχι με κάδο λογαριασμού — βλέπε #9611): ένα status-429 ταξινομημένο `quota_exhausted`** ή** `rate_limit_exceeded` ψύχει κάθε επιτρεπόμενη οικογενειακή σύνδεση, της οποίας η τελευταία γνωστή έξοδος IP ταιριάζει με τη σύνδεση που αποτυγχάνει, προτού η περιστροφή μπορεί να τις δοκιμάσει — αποφεύγοντας N-1 εγγυημένες-αποτυχημένες κλήσεις ανάντη (ίδιο σχήμα με #10460/#10525). `rate_limit_exceeded` περιλαμβάνεται σκόπιμα: στη διαδρομή `markAccountUnavailable` οι κανόνες που αφορούν τον ανοιχτό κώδικα δεν ταιριάζουν ποτέ (χωρίς headers/body παραδοθεί σε `checkFallbackError`, ο ανοιχτός κώδικας όχι σε `FULL_TEXT_RULE_PROVIDERS`), επομένως ένα 429 του οποίου το σώμα φέρει το κείμενο του ορίου συνδρομής ("συμπληρώθηκε το μηνιαίο όριο χρήσης") ταξινομείται `quota_exhausted` από το quota-text πριν από το `accountFallback.ts`(`buildSubscriptionQuotaFallback`) Ο κανόνας `status_429` επιτυγχάνεται ποτέ — ενώ ένα 429 χωρίς όριο κειμένου (απλός περιορισμός ρυθμού) ταξινομείται μέσω του κανόνα `status_429` ως `rate_limit_exceeded` και εξακολουθεί να δροσίζει την οικογένεια IP. Για έναν πάροχο που περιλαμβάνεται στη λίστα επιτρεπόμενων, ένα όριο ρυθμού με κάδο IP είναι το ίδιο σήμα με ένα όριο που έχει εξαντληθεί. Τίμια όρια:

- **Καλύτερη προσπάθεια** : το κλείδωμα επιλύει το τελευταίο γνωστό `egress_ip` της σύνδεσης από `proxy_logs` (παράθυρο 24 ωρών, σύγχρονο, χωρίς κρυφή μνήμη). Ψυχρή κρυφή μνήμη (η έξοδος IP δεν έγινε ποτέ ανίχνευση) ή καμία σειρά → η αποτυχημένη σύνδεση εξακολουθεί να ψύχεται από τον κλάδο (ηχογραφήθηκε όπως σήμερα), μόνο που κανένας αδελφός δεν είναι κλειδωμένος.
- **Ποτέ τερματικό** : το cooldown είναι ένα παράθυρο ποσόστωσης που ανανεώνεται (`testStatus: "unavailable"`); μια μόνιμη κατάσταση δεν προκύπτει ποτέ από σήμα επιπέδου IP. Οι συνδέσεις `disableCooling` παρακάμπτουν εντελώς τον κλάδο.
- **Αλλάζει η ευαισθησία κλειδώματος για την οικογένεια που περιλαμβάνεται στη λίστα επιτρεπόμενων** : πρόκειται για αλλαγή πεδίου, όχι μόνο για βελτιστοποίηση αδελφών. Το opencode είναι ένας πάροχος `passthroughModels`, επομένως πριν από αυτό το υποκατάστημα ένα 429 παρήγαγε ένα κλείδωμα ανά ΜΟΝΤΕΛΟ. τώρα παράγει ένα cooldown σύνδεσης — συμπεριλαμβανομένου ενός χειριστή που εκτελεί μία μόνο σύνδεση χωρίς κανέναν αδελφό. Αυτή είναι η ευκρίνεια που ο πίνακας κανόνων opencode δηλώνει ήδη σωστή (`scope: "connection"`, `providerErrorRules.ts`), που δεν τηρήθηκε ποτέ μέχρι στιγμής, επειδή ο opencode δεν είναι στο `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. Η διακλάδωση γράφει το ίδιο το cooldown + `backoffLevel` της σύνδεσης που αποτυγχάνει, αντικατοπτρίζοντας τον κλάδο του agentrouter με εύρος σύνδεσης και επιστρέφει — το μπλοκ ανά μοντέλο και η γενική διαδρομή παρακάτω δεν έχουν επιτευχθεί ποτέ.
- **Περιλαμβάνεται Combo** : όπως ο κλάδος agentrouter, το εύρος αγνοεί σκόπιμα την υποβάθμιση `persistUnavailableState`/`isCombo` που εφαρμόζεται ένας σύνθετος καλών σε ένα 429. Το κλείδωμα ανά μοντέλο δεν είναι πιο αδύναμη μορφή αυτού του πεδίου, είναι η λάθος μονάδα: δεν λέει τίποτα για το εξαντλημένο IP, οπότε η σύνθετη περιστροφή που καίγεται θα διατηρούσε την περιστροφή του σύνθετου.
- **Ασφάλεια αδελφών** : ένα αδερφάκι που είναι ήδη τερματικό (banned/credits_exhausted) ή που βρίσκεται ήδη σε μεγαλύτερο χρονικό διάστημα cooldown δεν αντικαθίσταται ποτέ.
- **Αποκλειστική λίστα επιτρεπόμενων** : η διεύρυνση `EGRESS_BUCKETED_LOCK_PROVIDERS` είναι μια ρητή απόφαση του ιδιοκτήτη. χωρίς γενική καλωδίωση (μοτίβο #10334/#10419). Το ερώτημα αδελφών δεσμεύει την ίδια λίστα επιτρεπόμενων αντί να την επαναλαμβάνει ως κυριολεκτικό SQL, επομένως η διεύρυνση παραμένει μια αλλαγή μιας γραμμής.
- **Έξοδος περιστροφής IP, και στις δύο κατευθύνσεις** : το παράθυρο αναζήτησης (24 ώρες) είναι πολύ ευρύτερο από τη μνήμη cache egress-IP TTL (5 λεπτά), επομένως το "τελευταίο γνωστό IP" είναι ιστορικό, όχι τρέχουσα κατάσταση. Εάν ο διακομιστής μεσολάβησης μιας σύνδεσης περιστρεφόταν μέσα στο παράθυρο, ενδέχεται να κλειδωθεί** δεσποινίδα** ένα πραγματικά κοινόχρηστο IP (το καταγεγραμμένο IP είναι το νέο, ανεξάντλητο) — και συμμετρικά μπορεί** κουλ ένα αδερφάκι που έκτοτε έχει απομακρυνθεί** από το εξαντλημένο IP. Η δεύτερη περίπτωση κοστίζει σε αυτόν τον αδελφό ένα παράθυρο cooldown. Και τα δύο είναι αποδεκτά όρια βέλτιστης προσπάθειας μιας αναζήτησης βάσει ιστορικού.
- **Κόστος** : δύο οριοθετημένες σαρώσεις `proxy_logs` (φιλτραρισμένες με παράθυρο μέσω `idx_pl_timestamp`), μόνο στη συχνότητα 429. Δεν υπάρχει νέος δείκτης (μετανάστευση 134 YAGNI). Μετρήθηκε σε ένα αντίγραφο DB πραγματικής κυκλοφορίας μέτριου μεγέθους. μια παρουσία υψηλής απόδοσης κρατά αναλογικά περισσότερες σειρές στο ίδιο παράθυρο.

---

## Άλλες δυνατότητες ανθεκτικότητας

- **22 στρατηγικές δρομολόγησης** (priority, weighted, round-robin, context-relay, fill-first, p2c, random, least-used, cost-optimized, reset-aware, reset-window, expiry-first, headroom, quota-weighted, strict-random, auto, lkgp, context-optimized, cache-optimized, fusion, pipeline, jev) — ανατρέξτε στο [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Δρομολόγηση με επίγνωση της επαναφοράς** (v3.8.0) — δίνει προτεραιότητα στις συνδέσεις με βάση τον χρόνο επαναφοράς της ποσόστωσης.
- **Υποβάθμιση λειτουργίας παρασκηνίου** — το Responses API `background: true` υποβαθμίζεται σε σύγχρονη λειτουργία με προειδοποίηση.
- **Δυναμικός εντοπισμός ορίου εργαλείων** — μειώνει σταδιακά τη χρήση παρόχων όταν επιτευχθούν τα όρια πλήθους εργαλείων.
- **Επείγουσα επαναφορά** — ελέγχεται από `OMNIROUTE_EMERGENCY_FALLBACK`; Οι χειριστές μπορούν να το παρακάμψουν από τη σελίδα Feature Flags χωρίς επανεκκίνηση. Οι συνδυαστικοί στόχοι και οι αυτοματοποιημένοι ανιχνευτές (η δοκιμή λογαριασμού στον πίνακα εργαλείων, η σύνθετη ζωντανή δοκιμή, αξιολογήσεις) δεν τα καταφέρνουν ποτέ, επομένως μια δοκιμή αναφέρει το σφάλμα του ίδιου του λογαριασμού που δοκιμάστηκε.

---

## Όταν το ίδιο OmniRoute είναι απρόσιτο

Ο διακόπτης κυκλώματος παρόχου, η ψύξη σύνδεσης και το κλείδωμα μοντέλου λειτουργούν όλα μέσα στην πύλη. Εάν ο πελάτης δεν μπορεί να φτάσει στην πύλη, λαμβάνει ένα σφάλμα σύνδεσης. OmniRoute δεν μπορεί να αναχαιτίσει αυτήν την αποτυχία. Ο πελάτης αποφασίζει αν θα προσπαθήσει ξανά και ποιο μήνυμα θα εμφανίσει.

OmniRoute αποτυγχάνει γρήγορα και δεν αποστέλλεται αυτόματη εναλλακτική από την πλευρά του πελάτη. Η αποστολή αιτημάτων απευθείας σε έναν πάροχο ενώ η πύλη είναι απενεργοποιημένη θα παρακάμπτει τους προϋπολογισμούς, τις βασικές πολιτικές, τα προστατευτικά κιγκλιδώματα και τα αρχεία καταγραφής αιτημάτων και θα χρεώνει τον λογαριασμό παρόχου του ίδιου του χρήστη χωρίς προειδοποίηση. Για να χρησιμοποιήσετε έναν πελάτη χωρίς OmniRoute, αλλάξτε τον ρητά:

- `omniroute config disconnect claude` (ή `codex`) οδηγεί τον πελάτη πίσω στον δικό του πάροχο. Λειτουργεί με διακοπή της πύλης: επεξεργάζεται μόνο το αρχείο διαμόρφωσης του πελάτη και επαναχρησιμοποιεί τα αντίγραφα ασφαλείας στο `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ή `codex`) οδηγεί τον πελάτη πίσω στο OmniRoute με τις ρυθμίσεις που αποθηκεύτηκαν ενώ ήταν συνδεδεμένος.

- `GET /api/health` ελέγχει τη ζωντανότητα χωρίς έλεγχο ταυτότητας.
- `GET /api/health/ping` ελέγχει την ετοιμότητα, συμπεριλαμβανομένου του εάν η βάση δεδομένων ανταποκρίνεται.
- `GET /api/monitoring/health` παρέχει στους επαληθευμένους καλούντες μια βαθύτερη επισκόπηση της υγείας τους.
- `omniroute launch <tool>` ανιχνεύει `/api/monitoring/health` πριν ξεκινήσει τον πελάτη. Μπορεί να ξεκινήσει αυτόματα μια τοπική πύλη. Με `--no-start`, μια μη προσβάσιμη πύλη οδηγεί σε `GatewayUnreachable` και κωδικό εξόδου `69`.

Για να αποσυνδέσετε έναν πελάτη από OmniRoute, ακολουθήστε [την Επαναφορά διαμόρφωσης πελάτη](../guides/UNINSTALL.md#revert-client-configuration).

---

## Εντοπισμός σφαλμάτων

- Το σταθμισμένο combo απαντά με `503 all_targets_cooling_down` (το `Retry-After` έχει οριστεί, το `diagnostics.excluded` παραθέτει κάθε στόχο με `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → η δεξαμενή (pool) είναι ρυθμισμένη και συνδεδεμένη, απλώς κάθε στόχος αποκλείεται από έναν χρονομετρητή ανθεκτικότητας· η προειδοποίηση `[COMBO] Weighted selection: every target excluded before dispatch — …` κατονομάζει τους λόγους και τα εναπομείναντα δευτερόλεπτα. Ένα `404 no_executable_targets` από το ίδιο combo σημαίνει ότι δεν ενεπλάκη κανένας χρονομετρητής ανθεκτικότητας (τίποτα προς εκτέλεση, ή κάθε λογαριασμός απέτυχε στον έλεγχο διαθεσιμότητας). Υλοποιείται στο `open-sse/services/combo/pinRecovery.ts` από τους αποκλεισμούς που συλλέγονται στο `targetResolution.ts`.
- Όλα τα κλειδιά ενός παρόχου παραλείπονται → ελέγξτε τόσο την κατάσταση του circuit breaker ΟΣΟ ΚΑΙ το `rateLimitedUntil`/`testStatus` κάθε σύνδεσης.
- Ο πάροχος αποκλείεται μόνιμα μετά το παράθυρο επαναφοράς → κώδικας που διαβάζει το σκέτο `state` αντί για `getStatus()`/`canExecute()`.
- Ένα κλειδί αποτυγχάνει, τα υπόλοιπα θα έπρεπε να λειτουργούν → προτιμήστε το connection cooldown έναντι του circuit breaker.
- Μόνο ένα μοντέλο αποτυγχάνει → προτιμήστε το model lockout έναντι του connection cooldown.
- Η κατάσταση θα έπρεπε να αυτοανακάμπτει αλλά δεν το κάνει → ελέγξτε για μελλοντική χρονοσήμανση + διαδρομή ανάγνωσης που ανανεώνει τη ληγμένη κατάσταση. Οι μόνιμες καταστάσεις απαιτούν χειροκίνητες αλλαγές.

---

## Επιβεβαιώθηκε η μη διαθεσιμότητα του μοντέλου

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` είναι απενεργοποιημένο από προεπιλογή και μπορεί να ενεργοποιηθεί χωρίς επανεκκίνηση. Ισχύει για συνεχείς συνδέσεις OpenAI με ένα κλειδί και συμβατές συνδέσεις με επαληθεύσιμο τελικό σημείο συμπλήρωσης συνομιλιών ή απαντήσεων. Ένα ρητό HTTP 404 πρέπει να προσδιορίζει το ακριβές μοντέλο που αποστέλλεται στο ανάντη. Δύο ανεξάρτητα αιτήματα εντός 24 ωρών επιβεβαιώνουν την απουσία για αυτήν τη σύνδεση, την αναθεώρηση, το τελικό σημείο και το μοντέλο. Η επιβεβαίωση λήγει 30 ημέρες μετά τη δεύτερη παρατήρηση. Μια επιτυχημένη απόκριση που γίνεται αποδεκτή για το ίδιο εύρος τη διαγράφει και οι αλλαγές διαπιστευτηρίων ή τελικού σημείου δίνουν στην ενημερωμένη σύνδεση μια νέα αναθεώρηση. Οι ανιχνευτές μπορούν ακόμα να ελέγξουν το μοντέλο και οι αποτυχίες τους δεν συμβάλλουν στην επιβεβαίωση.

Η δρομολόγηση παρακάμπτει τους επιβεβαιωμένους στόχους και εξακολουθεί να μπορεί να επιλέξει άλλη σύνδεση ή σύνθετο στόχο. Εάν κανένας στόχος δεν παραμένει κατάλληλος λόγω επιβεβαιωμένης απουσίας, η απευθείας συνομιλία επιστρέφει `404 model_not_found`. Η λήξη δεν παρέχει ποτέ ένα `Retry-After` που αντιμετωπίζει τον πελάτη. Η ορατότητα του καταλόγου και τα συνηθισμένα cooldowns διαχειρίζονται χωριστά.

<a id="runtime-state--agent-quick-reference"></a>

## Κατάσταση χρόνου εκτέλεσης — agent γρήγορη αναφορά

> Μεταφέρθηκε επί λέξει από `AGENTS.md` → "Resilience Runtime State" (PR #12743), ώστε ο οδηγός agent να παραμένει κάτω από τον προϋπολογισμό περιβάλλοντος των 40 χιλιάδων. Είναι η συμπυκνωμένη, στραμμένη προς τον παράγοντα όψη των παραπάνω τμημάτων. οι αριθμημένες ενότητες παραμένουν η πλήρης αναφορά.

OmniRoute έχει τρεις σχετικούς αλλά διακριτούς μηχανισμούς προσωρινής αποτυχίας. Διατηρήστε το εύρος τους ξεχωριστό κατά τον εντοπισμό σφαλμάτων στη συμπεριφορά δρομολόγησης. Δείτε το [διάγραμμα ανθεκτικότητας 3 επιπέδων](../diagrams/exported/resilience-3layers.svg) (πηγή: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) για έναν χάρτη με μια ματιά.

### Διακόπτης κυκλώματος παρόχου

**Εκταση** : ολόκληρος πάροχος, π.χ. `glm`, `openai`, `anthropic`.

**Σκοπός** : σταματήστε να στέλνετε επισκεψιμότητα σε έναν πάροχο που αποτυγχάνει επανειλημμένα σε επίπεδο upstream/service, ώστε ένας ανθυγιεινός πάροχος να μην επιβραδύνει κάθε αίτημα.

**Εκτέλεση** :

- Βασική τάξη: `src/shared/utils/circuitBreaker.ts`
- Καλωδίωση συνομιλίας gate/execution : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Κατάσταση χρόνου εκτέλεσης API: `src/app/api/monitoring/health/route.ts`
- Κοινόχρηστα περιτυλίγματα: `open-sse/services/accountFallback.ts`
- Πίνακας επίμονης κατάστασης: `domain_circuit_breakers`

**κράτη** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: επιτρέπεται η κανονική κυκλοφορία.
- `DEGRADED`: Οι αποτυχίες της ζώνης έγκαιρης προειδοποίησης — ξεπέρασαν το όριο υποβάθμισης αλλά όχι ακόμη το κατώφλι διακοπής. η κυκλοφορία εξακολουθεί να ρέει, οι πίνακες ελέγχου δείχνουν την προειδοποίηση. Μια έγκυρη δοκιμή σύνδεσης ή ένα αθόρυβο παράθυρο χωρίς νέα αποτυχία το επιστρέφει στο `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` έχει το παράθυρο).
- `OPEN`: ο πάροχος είναι προσωρινά αποκλεισμένος. οι καλούντες λαμβάνουν μια απόκριση ανοικτού κυκλώματος παρόχου ή σύνθετη δρομολόγηση μεταπηδά σε άλλο στόχο.
- `HALF_OPEN`: το χρονικό όριο επαναφοράς έχει παρέλθει. επιτρέψτε ένα αίτημα διερεύνησης. Η επιτυχία κλείνει τον διακόπτη, η αποτυχία τον ανοίγει ξανά.

**Προεπιλογές** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, καταναλώνεται μέσω `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` σε `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` σε `src/sse/handlers/chatHelpers.ts`). Ο διακόπτης ολόκληρου του παρόχου λειτουργεί σε `circuitBreakerThreshold` / `circuitBreakerReset`:

| Προφίλ     | υποβαθμίζεται σε | ανοίγει στο (`circuitBreakerThreshold`) | επαναφορά (`circuitBreakerReset`) |
| ---------- | ---------------: | --------------------------------------: | --------------------------------: |
| OAuth      |              `5` |                                     `8` |                             `60s` |
| κλειδί API |              `7` |                                    `12` |                             `30s` |

Ένα προφίλ `local` (αποτυχίες `2` / `15s`) υπάρχει επίσης στο `PROVIDER_PROFILES`, αλλά δεν είναι συνδεδεμένο στον διακόπτη: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) δέχεται μόνο `oauth` ή `apikey` και `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) επιστρέφει ένα από αυτά τα δύο (οι μη εγγεγραμμένοι πάροχοι λαμβάνουν `apikey`).

`PROVIDER_PROFILES` ορίζει επίσης `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) και `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, όπου οι τοπικές τιμές είναι αδρανείς για τον ίδιο λόγο όπως παραπάνω: αυτές τροφοδοτούν το** πύλη παραθύρου της καθολικής ενεργοποίησης του παρόχου** (`PROVIDER_COOLDOWN_ENABLED`, προεπιλογή απενεργοποιημένη) — μια καταχώρηση σε επίπεδο παρόχου στο `open-sse/services/providerCooldownTracker.ts` μετράει ως ψύξη μόνο μετά από αποτυχίες `providerFailureThreshold` μέσα `providerFailureWindowMs` και στη συνέχεια ψύχεται για `providerCooldownMs`. Είναι NOT τα κατώφλια του live breaker — δεν τα συντονίζουν περιμένοντας συμπεριφορά διακοπής. Κάθε προεπιλογή μπορεί να παρακαμφθεί μέσω των `OMNIROUTE_PROVIDER_BREAKER_*` και `OMNIROUTE_CIRCUIT_BREAKER_*` env vars. ο πίνακας αναφοράς με ακρίβεια χρόνου εκτέλεσης ζει στο `docs/architecture/RESILIENCE_GUIDE.md`.

Μόνο οι καταστάσεις αποτυχίας σε επίπεδο παρόχου θα πρέπει να απενεργοποιούν το διακόπτη παροχής:

```ts
(408, 500, 502, 503, 504);
```

Μην ενεργοποιείτε τον διακόπτη ολόκληρου του παρόχου για κανονικά σφάλματα account/key/model όπως οι περισσότερες περιπτώσεις `401`, `403` ή `429`. Αυτά συνήθως ανήκουν σε cooldown σύνδεσης ή κλείδωμα μοντέλου. Ένας γενικός πάροχος κλειδιού API `403` θα πρέπει να είναι ανακτήσιμος εκτός εάν ταξινομηθεί ως σφάλμα τερματικού provider/account.

Ο διακόπτης χρησιμοποιεί lazy recovery, όχι χρονόμετρο φόντου. Όταν λήξει `OPEN`, αναγνώσεις όπως `getStatus()`, `canExecute()` και `getRetryAfterMs()` ανανεώνουν την κατάσταση σε `HALF_OPEN`, έτσι οι πίνακες εργαλείων και τα σύνθετα υποψήφια προγράμματα δημιουργίας δεν εξακολουθούν να αποκλείουν για πάντα έναν παροχέα που έχει λήξει.

### Ψύξη σύνδεσης

**Εκταση** : ένας πάροχος connection/account/key.

**Σκοπός** : παραλείψτε προσωρινά ένα κακό key/account ενώ επιτρέπετε σε άλλες συνδέσεις για τον ίδιο πάροχο να συνεχίσουν να εξυπηρετούν αιτήματα.

**Εκτέλεση** :

- διαδρομή Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Λογαριασμός selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Υπολογισμός Cooldown: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Ρυθμίσεις: `src/lib/resilience/settings.ts`

Σημαντικά πεδία στις συνδέσεις παρόχου:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Κατά την επιλογή λογαριασμού, μια σύνδεση παραλείπεται ενώ:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Τα Cooldowns είναι επίσης τεμπέλικα: όταν `rateLimitedUntil` είναι στο παρελθόν, η σύνδεση γίνεται ξανά κατάλληλη. Σε επιτυχή χρήση, `clearAccountError()` διαγράφει `testStatus`, `rateLimitedUntil`, πεδία σφάλματος και `backoffLevel`.

Προεπιλεγμένη συμπεριφορά ψύξης σύνδεσης:

- OAuth βασική ψύξη: `5s`.
- Ψύξη βάσης κλειδιού API: `3s`.
- Το κλειδί API `429` θα πρέπει να προτιμά υποδείξεις επανάληψης επανάληψης (`Retry-After`, επαναφορά κεφαλίδων ή αναλύσιμο κείμενο επαναφοράς) όταν είναι διαθέσιμες.
- Οι επαναλαμβανόμενες ανακτήσιμες αποτυχίες χρησιμοποιούν εκθετική υποχώρηση:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Το προστατευτικό αγέλης κατά της βροντής αποτρέπει τις ταυτόχρονες βλάβες στην ίδια σύνδεση από την επανειλημμένη επέκταση της ψύξης ή τη διπλή αύξηση `backoffLevel`.

Οι τερματικές καταστάσεις δεν είναι cooldowns. `banned`, `expired` (το οποίο γίνεται τερματικό μόνο μετά από επαναλήψεις με N περιορισμένο αριθμό μέσω `EXPIRED_RETRY_MAX`) και `credits_exhausted` προορίζονται να παραμείνουν μη διαθέσιμα έως ότου αλλάξει credentials/settings ή ένας χειριστής τα επαναφέρει. Μην αντικαθιστάτε τις τερματικές καταστάσεις με προσωρινή κατάσταση ψύξης.

### Κλείδωμα μοντέλου

**Εκταση** : πάροχος σύνδεση + μοντέλο +.

**Σκοπός** : αποφύγετε την απενεργοποίηση μιας ολόκληρης σύνδεσης όταν μόνο ένα μοντέλο δεν είναι διαθέσιμο ή περιορίζεται σε όριο για αυτήν τη σύνδεση.

Παραδείγματα:

- Οι πάροχοι ποσοστώσεων ανά μοντέλο επιστρέφουν `429`.
- Τοπικοί πάροχοι επιστρέφουν `404` για ένα μοντέλο που λείπει.
- Αποτυχίες δικαιωμάτων mode/model για συγκεκριμένο πάροχο, όπως επιλεγμένες λειτουργίες Grok.

Το κλείδωμα μοντέλου ισχύει στο `open-sse/services/accountFallback.ts` και επιτρέπει στην ίδια σύνδεση να συνεχίσει να εξυπηρετεί άλλα μοντέλα.

### Καθοδήγηση εντοπισμού σφαλμάτων

- Εάν παραλείψετε όλα τα κλειδιά για έναν πάροχο, ελέγξτε και την κατάσταση του διακόπτη παροχής και το `rateLimitedUntil`/`testStatus` κάθε σύνδεσης.
- Εάν ένας πάροχος εμφανίζεται μόνιμα αποκλεισμένος μετά το παράθυρο επαναφοράς, ελέγξτε εάν ο κώδικας διαβάζει ακατέργαστο `state` αντί να χρησιμοποιεί `getStatus()`/`canExecute()`.
- Εάν ένα κλειδί παρόχου αποτύχει, αλλά κάποιο άλλο θα λειτουργήσει, προτιμήστε το cooldown σύνδεσης από το διακόπτη παροχής.
- Εάν αποτύχει μόνο ένα μοντέλο, προτιμήστε το κλείδωμα του μοντέλου από το cooldown σύνδεσης.
- Εάν μια κατάσταση πρέπει να αυτοανακτηθεί, θα πρέπει να έχει ένα μελλοντικό χρονικό όριο timestamp/reset και μια διαδρομή ανάγνωσης που ανανεώνει την κατάσταση που έχει λήξει. Οι μόνιμες καταστάσεις απαιτούν μη αυτόματες αλλαγές διαπιστευτηρίων ή διαμόρφωσης.

---

## Δακτυλικά αποτυπώματα TLS & Stealth

Το stealth ανά πάροχο (JA3/JA4, CCH, συσκότιση) τεκμηριώνεται ξεχωριστά — δείτε `docs/security/STEALTH_GUIDE.md` (git· δεν μεταγλωττίζεται στο `/docs`).

---

## Δοκιμές ανθεκτικότητας (Φάση 8 · Μπλοκ C)

Πέρα από τα unit tests για τη λογική ανθεκτικότητας, τρεις δοκιμές εξασκούν το runtime υπό
πραγματικές συνθήκες φόρτου/αποτυχίας (όλες integration/nightly — καμία δεν μπλοκάρει PRs):

| Δοκιμή      | Τι κάνει                                                                                                                                                                                          | Εκτέλεση                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Ο fake-upstream κόμβος εισάγει πραγματική καθυστέρηση/reset/timeout/503· επικυρώνει ότι ο circuit breaker ανοίγει/ανακτά και ότι το `checkFallbackError` ταξινομεί το 503 ως ανακτήσιμο fallback. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 ροές ανά `createSSEStream` με `--expose-gc`· αποτυγχάνει αν ο σωρός αυξηθεί πέρα από το όριο (προστασία OOM #3069).                                                                          | `npm run test:heap`                      |
| k6 soak     | Παρατεταμένο φορτίο εναντίον του `/api/monitoring/health`· όρια p95/σφαλμάτων.                                                                                                                    | `k6 run tests/load/k6-soak.js` (nightly) |

Οργανώνεται από το `.github/workflows/nightly-resilience.yml` (cron + dispatch). Στο
προεπιλεγμένο `test:integration`, τα chaos και heap αυτο-παραλείπονται (χωρίς `RUN_CHAOS_INT`/`--expose-gc`).

---

## Δείτε επίσης

- [Οδηγός αρχιτεκτονικής](./ARCHITECTURE.md) — Αρχιτεκτονική συστήματος και εσωτερική λειτουργία
- [Οδηγός χρήστη](../guides/USER_GUIDE.md) — Πάροχοι, combos, ενσωμάτωση CLI
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — Βαθμολόγηση 16 παραγόντων, πακέτα λειτουργιών
