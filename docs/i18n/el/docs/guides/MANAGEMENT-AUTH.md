# Management Authentication (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/MANAGEMENT-AUTH.md) · 🇪🇹 [am](../../../am/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇦 [ar](../../../ar/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇿 [az](../../../az/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇬 [bg](../../../bg/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇩 [bn](../../../bn/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇦 [bs](../../../bs/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇿 [cs](../../../cs/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇰 [da](../../../da/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇪 [de](../../../de/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇸 [es](../../../es/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇪 [et](../../../et/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇷 [fa](../../../fa/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇮 [fi](../../../fi/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇷 [fr](../../../fr/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇪 [ga](../../../ga/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [gu](../../../gu/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ha](../../../ha/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇱 [he](../../../he/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [hi](../../../hi/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇷 [hr](../../../hr/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇺 [hu](../../../hu/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇲 [hy](../../../hy/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇩 [id](../../../id/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ig](../../../ig/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇹 [it](../../../it/docs/guides/MANAGEMENT-AUTH.md) · 🇯🇵 [ja](../../../ja/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇪 [ka](../../../ka/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇭 [km](../../../km/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [kn](../../../kn/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇷 [ko](../../../ko/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇹 [lt](../../../lt/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇻 [lv](../../../lv/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ml](../../../ml/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [mr](../../../mr/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇾 [ms](../../../ms/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇹 [mt](../../../mt/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇲 [my](../../../my/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇵 [ne](../../../ne/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇱 [nl](../../../nl/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇴 [no](../../../no/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [or](../../../or/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [pa](../../../pa/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇭 [phi](../../../phi/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇱 [pl](../../../pl/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇹 [pt](../../../pt/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇴 [ro](../../../ro/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇺 [ru](../../../ru/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇰 [si](../../../si/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇰 [sk](../../../sk/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇮 [sl](../../../sl/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇸 [sr](../../../sr/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇪 [sv](../../../sv/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇪 [sw](../../../sw/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ta](../../../ta/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [te](../../../te/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇭 [th](../../../th/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇷 [tr](../../../tr/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇰 [ur](../../../ur/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇿 [uz](../../../uz/docs/guides/MANAGEMENT-AUTH.md) · 🇻🇳 [vi](../../../vi/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [yo](../../../yo/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/MANAGEMENT-AUTH.md)

---

Το OmniRoute διαθέτει **τέσσερις οικογένειες διαπιστευτηρίων** που μπορούν να εξουσιοδοτήσουν διαδρομές διαχείρισης.
Δεν είναι εναλλάξιμες. Τα κλειδιά Inference API (`sk-…`) **δεν** διαχειρίζονται τον
διακομιστή, εκτός εάν τους έχει εκχωρηθεί ρητά το πεδίο εφαρμογής `manage` ή `admin`.

Κανονική υλοποίηση: `src/lib/api/requireManagementAuth.ts`.

| Διαπιστευτήριο                          | Τυπική μορφή                             | Πού δημιουργείται                                          | Προοριζόμενη χρήση                        | Δυνατότητα διαχείρισης                                                                                  |
| --------------------------------------- | ---------------------------------------- | ---------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Συνεδρία JWT του Dashboard              | cookie `auth_token`                      | Σύνδεση στο Dashboard                                      | Περιβάλλον χρήστη προγράμματος περιήγησης | Πλήρης διαχείριση μέσω Dashboard, υπό τους κανόνες CSRF, τοπικότητας και πάντα προστατευμένων διαδρομών |
| Διακριτικό machine-id του CLI           | εσωτερικό / τοπικό                       | Αρχικοποίηση CLI (`omniroute` στο ίδιο μηχάνημα)           | Τοπικό CLI                                | Μόνο τοπική διαχείριση                                                                                  |
| Διακριτικό πρόσβασης με πεδία εφαρμογής | `oma_live_…`                             | **Ρυθμίσεις → Διακριτικά πρόσβασης** ή `omniroute connect` | Απομακρυσμένο CLI και API διαχείρισης     | Πρέπει να ικανοποιεί το απαιτούμενο πεδίο εφαρμογής `read`, `write` ή `admin` της διαδρομής             |
| Κλειδί Inference API                    | `sk-…` (και άλλα προθέματα κλειδιών API) | **Διαχείριση API / Κλειδιά API**                           | Συμπερασματολογία `/v1/*`                 | **Καμία**, εκτός εάν τα μεταδεδομένα του κλειδιού περιλαμβάνουν `manage` ή `admin`                      |

Τα διαπιστευτήρια `oma_` είναι διαπιστευτήρια διαχείρισης/CLI. **Δεν** είναι κλειδιά Inference API.

Εάν ο έλεγχος ταυτότητας μέσω σύνδεσης/κλειδιού API είναι απενεργοποιημένος για τον διακομιστή, ορισμένες διαδρομές διαχείρισης ενδέχεται να
δέχονται κλήσεις χωρίς έλεγχο ταυτότητας. Οι διαδρομές που είναι μόνο τοπικές και οι πάντα προστατευμένες διαδρομές εξακολουθούν να εφαρμόζουν
τους δικούς τους κανόνες. Επομένως, η παρουσίαση ενός από αυτά τα διαπιστευτήρια δεν είναι καθολικά
υποχρεωτική και η κατοχή του δεν είναι καθολικά επαρκής χωρίς το απαιτούμενο
πεδίο εφαρμογής και την τοπικότητα της διαδρομής.

Σχετικό: [Απομακρυσμένη λειτουργία](./REMOTE-MODE.md) (πώς εκδίδεται το `oma_live_…` για ένα απομακρυσμένο CLI).

---

## Πίνακες εμβέλειας

Τα πεδία διαχείρισης κλειδιού API και τα πεδία διακριτικού πρόσβασης είναι διαφορετικά λεξιλόγια. Τα πεδία εργαλείων MCP είναι ένα τρίτο λεξιλόγιο, ελέγχεται με `scopeMatches` αντί για οποιαδήποτε λειτουργία στους παρακάτω πίνακες. Δίπλα-πλάι: [Τρεις χώροι ονομάτων εμβέλειας](../frameworks/MCP-SERVER.md#three-scope-namespaces).

### Πεδίο πρόσβασης Token (`oma_live_…`)

| Εκταση  | Τυπικές λειτουργίες                                                                          |
| ------- | -------------------------------------------------------------------------------------------- |
| `read`  | List/status GETs που επιτρέπεται να δει το διακριτικό                                        |
| `write` | Μεταλλάξεις (create/update/delete) παρακάτω admin                                            |
| `admin` | Πλήρες απομακρυσμένο διακριτικό CLI / σύνδεση (ο κωδικός πρόσβασης είναι προεπιλεγμένος εδώ) |

Ένα διακριτικό με `read` δεν μπορεί να καλέσει μια διαδρομή `write`. Σχήμα μηνύματος χρόνου εκτέλεσης: `Access token scope '<have>' is insufficient; '<need>' required.`

Αυτές οι αλλαγές χρειάζονται `admin` (`src/server/authz/accessScopes.ts` έχει την πλήρη λίστα):

- συνδέσεις παρόχου (`/api/providers`) και προσαρμοσμένους κόμβους παρόχου (`/api/provider-nodes`).
- πλήκτρα API (`/api/keys`);
- διαμόρφωση CLI γραμμένη στον κεντρικό υπολογιστή διακομιστή (`/api/cli-tools/apply`, `guide-settings`, `hermes-agent-settings` και `backups`).
- μια νέα διεύθυνση για έναν διακομιστή μεσολάβησης ή έναν προορισμό εξαγωγής αρχείου καταγραφής που διατηρεί τα αποθηκευμένα διαπιστευτήριά του. Με `write`, στείλτε ξανά τα διαπιστευτήρια στο ίδιο αίτημα. Ένα ρελέ διατηρεί πάντα το διακριτικό του, επομένως μια νέα διεύθυνση για αυτό χρειάζεται `admin`.

### Πεδίο διαχείρισης κλειδιού API

| Εκταση    | Εννοια                                                                           |
| --------- | -------------------------------------------------------------------------------- |
| (κανένας) | Μόνο συμπέρασμα. Διαδρομές διαχείρισης επιστροφής 403.                           |
| `manage`  | Διαχείριση API (ίδια πύλη με κλάδο κλειδιού API `requireManagementAuth` )        |
| `admin`   | Ικανοποιεί επίσης `hasManageScope` (που αντιμετωπίζεται ως ικανό για διαχείριση) |

Ενεργοποιήστε `manage` στο κλειδί στο API Keys / API Manager UI. Μην επαναχρησιμοποιείτε ένα κλειδί προγράμματος-πελάτη συνομιλίας για αυτοματοποίηση, εκτός εάν έχετε εκχωρήσει εσκεμμένα αυτό το πεδίο.

---

## Τρόπος δημιουργίας και ανάκλησης

### Συνεδρία JWT του πίνακα ελέγχου

1. Ανοίξτε το `/login` και συνδεθείτε με τον κωδικό πρόσβασης διαχείρισης (`INITIAL_PASSWORD` κατά την πρώτη εκκίνηση).
2. Το cookie `auth_token` είναι HttpOnly. Ο πίνακας ελέγχου στο πρόγραμμα περιήγησης το χρησιμοποιεί αυτόματα.
3. Αποσυνδεθείτε μέσω του `/api/auth/logout`. Δεν υπάρχει μακρόβιο μυστικό για αντιγραφή.

### Token machine-id του CLI

1. Εκτελέστε το `omniroute` στον **ίδιο κεντρικό υπολογιστή** με τον διακομιστή (loopback).
2. Το CLI αρχικοποιεί ένα token machine-id στο `~/.omniroute/` (chmod 600).
3. Αυτό **δεν** λειτουργεί από άλλο μηχάνημα. Χρησιμοποιήστε ένα Access Token για απομακρυσμένο CLI.

### Access Token με scope (`oma_live_…`)

1. Πίνακας ελέγχου: **Ρυθμίσεις → Access Tokens** → δημιουργία (όνομα + scope). **Το μυστικό εμφανίζεται μία φορά.**
2. Ή μέσω CLI: `omniroute connect <host>` (κωδικός πρόσβασης → token). Ανατρέξτε στην [Απομακρυσμένη λειτουργία](./REMOTE-MODE.md).
3. Κεφαλίδα: `Authorization: Bearer oma_live_…`
4. Ανακαλέστε το από την ίδια σελίδα Access Tokens (ή διαγράψτε το περιβάλλον του CLI).
5. Ο διακομιστής αποθηκεύει μόνο ένα hash. Αντιμετωπίστε το απλό κείμενο σαν κωδικό πρόσβασης.

### Κλειδί API με scope διαχείρισης

1. Πίνακας ελέγχου: **Διαχείριση API / Κλειδιά API** → δημιουργήστε ή επεξεργαστείτε ένα κλειδί → ενεργοποιήστε το `manage` (ή το `admin`).
2. Κεφαλίδα: `Authorization: Bearer sk-…` (το πραγματικό πρόθεμα του κλειδιού).
3. Ανακαλέστε το ή αφαιρέστε το `manage` από την ίδια διεπαφή.
4. Ελάχιστο προνόμιο για αυτοματισμούς που δεν χρησιμοποιούν το CLI: προτιμήστε ένα Access Token με `read` για εργασίες μόνο GET· χρησιμοποιήστε το `manage` σε ένα κλειδί API μόνο όταν ο καλών πρέπει να επικοινωνεί τόσο με το `/v1` όσο και με τη διαχείριση.

---

## Μορφή κεφαλίδας

```http
Authorization: Bearer oma_live_<secret>
Authorization: Bearer sk-<secret>
Cookie: auth_token=<dashboard-jwt>
```

Μην τοποθετείτε διαπιστευτήρια διαχείρισης στη διαδρομή URL ή στη συμβολοσειρά ερωτήματος. Ο έλεγχος ταυτότητας για τη διαχείριση γίνεται μόνο μέσω κεφαλίδας/cookie.

---

## Παραδείγματα για αντιγραφή και επικόλληση

Μόνο για ανάγνωση (λίστα παρόχων). Χρησιμοποιήστε ένα Access Token με δικαίωμα `read`:

```bash
curl -sS "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<read-token>"
```

Για τροποποίηση (δημιουργία σύνδεσης παρόχου). Χρησιμοποιήστε Access Token με δικαίωμα `write`/`admin` ή API key με scope `manage`:

```bash
curl -sS -X POST "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<write-or-admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","apiKey":"<upstream-key>"}'
```

Για inference (όχι για διαχείριση). Συνήθης API key, χωρίς να απαιτείται `manage`:

```bash
curl -sS "$OMNIROUTE_URL/v1/models" \
  -H "Authorization: Bearer sk-<inference-key>"
```

---

## Τρέχοντα σφάλματα χρόνου εκτέλεσης (δεν επαναλαμβάνονται τα μυστικά)

| Κατάσταση                                                    | Τυπική κατάσταση | Μήνυμα (εξυγιασμένο)                                                 |
| ------------------------------------------------------------ | ---------------- | -------------------------------------------------------------------- |
| Χωρίς διαπιστευτήρια                                         | 401              | `Authentication required`                                            |
| Invalid/expired `oma_live_…`                                 | 401              | `Invalid or expired access token`                                    |
| Έγκυρο κλειδί API χωρίς `manage`/`admin`                     | 403              | `API key lacks 'manage' scope. Enable it in the API Keys dashboard.` |
| Μη έγκυρο συνηθισμένο κλειδί API σε μια διαδρομή διαχείρισης | 403              | `Invalid management token`                                           |
| Το εύρος του Token πρόσβασης είναι πολύ χαμηλό               | 403              | `Access token scope '<have>' is insufficient; '<need>' required.`    |

"Μη έγκυρο διακριτικό διαχείρισης" σημαίνει ότι ο κομιστής ήταν** δεν** αποδεκτό ως διαπιστευτήριο διαχείρισης. Το κάνει** δεν** να σου πω ποια οικογένεια να κόψεις. Χρησιμοποιήστε τον παραπάνω πίνακα: τα κλειδιά συμπερασμάτων χρειάζονται εύρος `manage`. Το απομακρυσμένο CLI χρειάζεται `oma_live_…`. ο πίνακας εργαλείων χρησιμοποιεί το cookie περιόδου λειτουργίας.

---

## Προτεινόμενη επιλογή ελάχιστων προνομίων

| Καλών                                                                | Χρήση                                           |
| -------------------------------------------------------------------- | ----------------------------------------------- |
| Πρόγραμμα περιήγησης                                                 | Συνεδρία του Dashboard                          |
| CLI στον κεντρικό υπολογιστή του διακομιστή                          | Διακριτικό μηχανήματος                          |
| CLI σε φορητό υπολογιστή που επικοινωνεί με απομακρυσμένο διακομιστή | `oma_live_…` από το `omniroute connect`         |
| CI / σενάρια (μόνο για διαχείριση)                                   | `oma_live_…` με το μικρότερο εύρος που επαρκεί  |
| CI που πρέπει να καλεί τόσο το `/v1` όσο και το `/api`               | Κλειδί API με `manage` **ή** δύο διαπιστευτήρια |
