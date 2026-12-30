# Account-Ban / Banned-Keyword Detection (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

Το OmniRoute σαρώνει τις αποκρίσεις σφαλμάτων από upstream παρόχους για ενδείξεις που υποδηλώνουν ότι ένας **λογαριασμός παρόχου είναι οριστικά ανενεργός** (σε αναστολή / απενεργοποιημένος / αποκλεισμένος λόγω παραβίασης των Όρων Χρήσης) και, όταν εντοπιστεί αντιστοιχία, μεταφέρει αυτήν τη σύνδεση σε μια **τερματική κατάσταση `banned`**, ώστε να μην επιλέγεται πλέον για αιτήματα. Αυτό διαμορφώνεται από την κάρτα ρυθμίσεων **Security → Banned Keywords** («Πρόσθετες λέξεις-κλειδιά που ενεργοποιούν τον εντοπισμό οριστικού αποκλεισμού λογαριασμού. Οι ενσωματωμένες λέξεις-κλειδιά εφαρμόζονται πάντα.»).

Αυτή η σελίδα τεκμηριώνει την ενσωματωμένη λίστα, τη ροή εντοπισμού, το πεδίο εφαρμογής της, τον ασφαλή τρόπο προσθήκης προσαρμοσμένων λέξεων-κλειδιών και τον τρόπο επαναφοράς μιας σύνδεσης που έχει επισημανθεί. Η ίδια η τερματική κατάσταση αποτελεί μέρος του μοντέλου ανθεκτικότητας — ανατρέξτε στο
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) («Τερματικές καταστάσεις»).

**Πηγή αλήθειας:** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
καθώς και το `open-sse/services/errorClassifier.ts` για τη μη τερματική κατηγορία επαλήθευσης
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) και για
τον κλάδο 403 που τη χρησιμοποιεί.

## Ενσωματωμένες λέξεις-κλειδιά

Αυτές οι 7 υποσυμβολοσειρές ισχύουν πάντα (χωρίς διάκριση πεζών-κεφαλαίων), ανεξάρτητα από οποιαδήποτε προσαρμοσμένη λίστα:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Αυτή η λίστα εξελίσσεται καθώς οι πάροχοι αλλάζουν τη διατύπωση απαγόρευσης. Το έγκυρο αντίγραφο είναι `ACCOUNT_DEACTIVATED_SIGNALS` σε `open-sse/services/accountFallback.ts`. Αντιμετωπίστε το παραπάνω μπλοκ ως στιγμιότυπο.

### Όχι απαγόρευση: προτροπές επαλήθευσης με δυνατότητα ενεργοποίησης από τον χειριστή

`verify your account to continue`** παλιά ήταν** στην παραπάνω λίστα. Δεν είναι σήμα απαγόρευσης και τώρα ζει σε `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, το οποίο ταξινομείται ως ανακτήσιμο `PROJECT_ROUTE_ERROR` αντί να τερματίζει τη σύνδεση.

Google Cloud Code / Antigravity το επιστρέφει ως `403 VALIDATION_REQUIRED`. Είναι** παροδική και πυρκαγιές σε υγιείς λογαριασμούς με πλήρεις ποσοστώσεις** — μετρήθηκε σε ζωντανή ανάπτυξη (25-09-2026, `proxy_logs`): μία σύνδεση Antigravity επέστρεψε 33 από αυτά τα 403 μέσα σε 10 λεπτά και παρέμεινε `active`, ενώ μια αδελφική σύνδεση που κατείχε το 100% της ποσόστωσής της και στα 17 παράθυρα απαγορεύτηκε οριστικά από** μονόκλινο** ένας. Η μόνη διαφορά ήταν ποια προσπάθεια έτυχε να σερβιριστεί.

Η διάκριση έχει σημασία επειδή μια αντιστοίχιση τερματικού είναι `permanent: true` (ψύξη 1 έτους, ποτέ αυτόματη ανάκτηση), ενώ ο χειριστής διαγράφει μια προτροπή επαλήθευσης σε ένα πρόγραμμα περιήγησης. Η διατήρηση της φράσης στη λίστα απαγόρευσης κατέστησε επίσης τον ανακτήσιμο κλάδο του cloud-code 403 στο `classifyProviderError` μη προσβάσιμο για αυτήν τη διατύπωση, επειδή `accountDeactivated` αξιολογείται πρώτα — επομένως η ανάκτηση διαδρομής έργου που προστέθηκε για Gemini Code Assist σε [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) και [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) δεν θα μπορούσε ποτέ να εκτελεστεί.

Τρία διπλανά,** ξεχωριστός** Οι πίνακες σημάτων _not_ αποτελούν μέρος του εντοπισμού απαγορευμένων λέξεων-κλειδιών:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota εξαντλήθηκε (`insufficient_quota`, `credit_balance_too_low`, `payment required`,…) τερματικό → `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** μη τερματικό** ; μια συμβολική ανανέωση μπορεί να ανακτηθεί.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** μη τερματικό** ; ο χειριστής πρέπει να επαληθεύσει ξανά τον λογαριασμό ανάντη. Ζει στο `open-sse/services/errorClassifier.ts` (οι άλλοι δύο ζουν στο `accountFallback.ts`). Δείτε την ενότητα παραπάνω.

Σημείωση: κοινές παροδικές φράσεις όπως**`rate limit`** / `429` αντιμετωπίζονται από τη διαδρομή ορίου ταχύτητας / σύνδεσης-ψύξης και είναι** δεν** σήματα απαγόρευσης.

## Ροή ανίχνευσης

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Ο αγώνας είναι α** υποσυμβολοσειρά χωρίς διάκριση πεζών-κεφαλαίων** αναζήτηση στην απάντηση** σώμα** (`isAccountDeactivated`, `accountFallback.ts`).
- Ο μόνιμος τερματισμός `banned` ενεργοποιείται σε ένα σώμα απαγορευμένου σήματος σε οποιαδήποτε κατάσταση HTTP** εκτός από τα 408, 429 και 5xx** (μια μεταβατική κατάσταση που αναφέρει μόνο μια φράση απαγόρευσης δεν είναι απαγόρευση), μέσω `markAccountUnavailable` → `checkFallbackError`. Το στενότερο**`deactivated`** η ετικέτα (`isActive=false` όταν η σύνδεση δεν έχει εφεδρικά κλειδιά API ) γράφεται από την ενσωματωμένη διαδρομή `chatCore.ts` στο**HTTP 401 / 403** (ταξινομημένο μέσω `classifyProviderError` → `ACCOUNT_DEACTIVATED`). Σημειώστε ότι η διαδρομή `markAccountUnavailable()` γράφει μια _διαφορετική_ κατάσταση τερματικού —**`expired`** — για το ίδιο σήμα `ACCOUNT_DEACTIVATED` (μέσω `resolveTerminalConnectionStatus`), επομένως η ίδια απαγόρευση μπορεί να εμφανιστεί είτε ως `deactivated` είτε `expired` ανάλογα με το μονοπάτι που χειρίστηκε την απόκριση. (Το παλαιότερο σχόλιο κώδικα λέει "όταν ένα σώμα 401 περιέχει αυτές τις συμβολοσειρές" — που υποδηλώνει την τρέχουσα συμπεριφορά.)
- Μια σύνδεση `banned` εξαιρείται από την επιλογή παντού όπου φιλτράρονται οι καταστάσεις τερματικού (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Πεδίο εφαρμογής — ποιοι πάροχοι σαρώνονται

**Όλοι οι πάροχοι.** Ο έλεγχος εκτελείται στη γενική ροή διαχείρισης σφαλμάτων, από την οποία
διέρχεται κάθε αποτυχημένο αίτημα προς upstream υπηρεσία — **δεν** περιορίζεται σε
scrapers OAuth/συνδρομών. Η τελική κατάσταση που προκύπτει αφορά κάθε **σύνδεση**,
όχι κάθε πάροχο.

Ωστόσο, οι ενσωματωμένες _συμβολοσειρές_ είναι προσανατολισμένες σε παρόχους
συνδρομών/OAuth με πραγματικό κίνδυνο αποκλεισμού (ChatGPT Web Codex, Claude Web,
Codex, Muse Spark, Antigravity). Ένας πάροχος με κλειδί API θα ενεργοποιήσει τον
ανιχνευτή μόνο αν το σώμα του σφάλματός του περιέχει κυριολεκτικά μία από τις
υποσυμβολοσειρές.

Το `autoDisableBannedScope` (`all` | `subscription`, προεπιλογή `all`) ελέγχει αν
μια αντιστοίχιση θέτει επίσης `isActive=false`. Το `subscription` σημαίνει θέσεις
χρήσης τύπου σύνδεσης (συνδρομές επί πληρωμή και δωρεάν λογαριασμοί,
συμπεριλαμβανομένων συνεδριών με web cookies). Εξακολουθεί να καταγράφει
`testStatus=banned` για προπληρωμένα κλειδιά API, αλλά τα διατηρεί στη δεξαμενή
δρομολόγησης. Ο ανθεκτικός σχεδιασμός είναι μια παράκαμψη ανά πάροχο και ανά
λογαριασμό· το καθολικό enum είναι η πρώτη υλοποίηση.

## Προσαρμοσμένες λέξεις-κλειδιά αποκλεισμού

Προσθέστε ή αφαιρέστε λέξεις-κλειδιά στην ενότητα **Ασφάλεια → Λέξεις-κλειδιά αποκλεισμού**
(αποθηκεύονται μόνιμα ως η καθολική ρύθμιση `customBannedSignals` μέσω
`PATCH /api/settings`). **Προστίθενται** στην ενσωματωμένη λίστα — δεν την
αντικαθιστούν ποτέ — και επαναφορτώνονται δυναμικά κατά την αποθήκευση (και κατά
την εκκίνηση) μέσω της `setCustomBannedSignals()`. Κάθε λέξη-κλειδί περιορίζεται
στους 200 χαρακτήρες· δεν υπάρχει όριο μήκους για τον πίνακα.

**⚠ Κίνδυνος ψευδώς θετικών αποτελεσμάτων — επιλέξτε συγκεκριμένες φράσεις.**
Η ανίχνευση βασίζεται σε απλή αντιστοίχιση υποσυμβολοσειράς σε ολόκληρο το σώμα
της απόκρισης και μια αντιστοίχιση είναι **μόνιμη** (περίοδος αναμονής 1 έτους,
μη αυτόματη ανάκτηση). Μια γενική λέξη-κλειδί μπορεί να αποκλείσει μια απολύτως
υγιή σύνδεση:

- **Κακές επιλογές:** `quota`, `limit`, `error`, `denied` — εμφανίζονται σε πολλά παροδικά σφάλματα.
- **Καλές επιλογές:** πλήρεις προτάσεις αποκλεισμού, π.χ. `your account has been suspended for`,
  `account permanently banned`, `violation of our terms`.

Προτιμήστε τη μεγαλύτερη σαφή φράση που επιστρέφει ο πάροχος σε έναν πραγματικό
αποκλεισμό. Σε περίπτωση αμφιβολίας, παρακολουθήστε πρώτα το `lastError` της
σύνδεσης και κατόπιν προσθέστε την ακριβή διατύπωση.

## Ανάκτηση μιας επισημασμένης σύνδεσης

Οι τελικές καταστάσεις `banned` / `deactivated` **δεν ανακτώνται ποτέ αυτόματα**
(εξαιρούνται από τον κύκλο προληπτικής ανάκτησης — μόνο οι περίοδοι αναμονής
`unavailable` ανακτώνται αυτόματα). Ένας χειριστής πρέπει να τις εκκαθαρίσει ρητά:

1. **Επανελέγξτε τη σύνδεση** — η ενέργεια **Δοκιμή** του πίνακα ελέγχου
   (`POST /api/providers/{id}/test`)· ένας επιτυχής έλεγχος επαναφέρει το
   `testStatus` σε `active` και εκκαθαρίζει τα πεδία σφάλματος.
2. **Επαναλάβετε τον έλεγχο ταυτότητας / επεξεργαστείτε τα διαπιστευτήρια** —
   για παρόχους OAuth, εκτελέστε ξανά τη ροή σύνδεσης / ανανέωσης· οι διαδρομές
   δημιουργίας/εισαγωγής παρόχων ορίζουν `isActive = true`.
3. **Ενεργοποιήστε ξανά τη σύνδεση** — αν η αυτόματη απενεργοποίηση έθεσε
   `isActive = false` (πεδίο εφαρμογής `all` ή `subscription` για σύνδεση
   OAuth/cookie/session), ενεργοποιήστε την ξανά αφού διορθώσετε τον λογαριασμό.

Δεν υπάρχει ξεχωριστό κουμπί «εκκαθάρισης σημαίας αποκλεισμού» — η ανάκτηση
πραγματοποιείται με επανέλεγχο, νέο έλεγχο ταυτότητας ή επανενεργοποίηση,
σύμφωνα με τον γενικό κανόνα τελικής κατάστασης στο
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Απομόνωση ελέγχων (έλεγχος όλων των μοντέλων)

Μια **αποτυχία που προέρχεται από έλεγχο** (αποστολές ελέγχου όλων των μοντέλων /
ελέγχου υγείας που εκτελούνται μέσα στη `runAsProbe`) δεν αφαιρεί ποτέ μια
σύνδεση από τη δεξαμενή (#9817): **καταγράφεται για λόγους ορατότητας**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`), αλλά παραλείπει
**κάθε** μεταβολή δρομολόγησης — περιόδους αναμονής, τελική κατάσταση
(`banned` / `deactivated` / `credits_exhausted`), αποκλεισμούς ανά μοντέλο,
τον διακόπτη κυκλώματος του παρόχου, την πεντάλεπτη κρυφή μνήμη quota,
την ανανέωση token OAuth και την αυτόματη απενεργοποίηση. Μόνο μια αποτυχία
στην πραγματική διαδρομή αιτήματος προκαλεί απενεργοποίηση. Το καταγεγραμμένο
σφάλμα είναι αυτό που καθιστά έναν επισημασμένο λογαριασμό ορατό στον πίνακα
ελέγχου, ενώ συνεχίζει να εξυπηρετεί κίνηση.

Το μοναδικό σημείο λήψης απόφασης είναι η `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), την οποία συμβουλεύεται **κάθε** σημείο που
θα μπορούσε να μεταβάλει την κατάσταση δρομολόγησης λόγω αποτυχίας προερχόμενης
από έλεγχο:

- `markAccountUnavailable` (`auth.ts`) — μόνο καταγραφή (το ακατέργαστο κείμενο
  στο `lastError`, `lastErrorType`, `errorCode`, `lastErrorAt`· σκοπίμως **χωρίς**
  `backoffLevel`, το οποίο θα ενεργοποιούσε την αυτόματη εξασθένηση κατά την
  επιλογή και θα διέγραφε την καταγραφή)
- `maybeAutoDisableBannedAccount` — χωρίς αυτόματη απενεργοποίηση
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (μόνο καταγραφή,
  χωρίς τελική κατάσταση `credits_exhausted`), GEO_BLOCKED (χωρίς αποκλεισμό
  24 ωρών), MODEL_NOT_FOUND (χωρίς `lockModel`), η εναλλαγή λογαριασμού κατά
  την ανακατεύθυνση λόγω codex 429 (χωρίς `markCodexScopeRateLimited`, χωρίς
  μόνιμη αποθήκευση του `rate_limited_until`, χωρίς εκκαθάριση συσχέτισης
  συνεδρίας), `persistCodexQuotaState` (χωρίς εγγραφή κατάστασης quota,
  χωρίς ακύρωση κρυφής μνήμης), `recordKeyHealthStatus` (ο μηχανισμός εναλλαγής
  κατάστασης υγείας κλειδιών παραμένει ανέπαφος)
- Ανανέωση OAuth — τόσο η προληπτική ανανέωση στη βασική κλάση του executor
  (`base.ts` `execute()`, χωρίς κατανάλωση εναλλαγής refresh token) όσο και η
  αντιδραστική διαδρομή 401/403 στο `chatCore` (χωρίς απενεργοποίηση `expired`)
- `chat.ts` — ο διακόπτης κυκλώματος του παρόχου και η πεντάλεπτη κρυφή μνήμη
  quota (`markAccountExhaustedFrom429`) δεν υποβαθμίζονται ποτέ

Το καταγεγραμμένο σφάλμα είναι αυτό που καθιστά έναν επισημασμένο λογαριασμό
ορατό στον πίνακα ελέγχου, ενώ συνεχίζει να εξυπηρετεί κίνηση. Σημείωση: η
καταγραφή του ελέγχου αποθηκεύει το **ακατέργαστο** (μη περικομμένο) κείμενο
σφάλματος, σε αντίθεση με την περικοπή `slice(0,100)` της πραγματικής διαδρομής.

Οι χειριστές που χρησιμοποιούν τον έλεγχο όλων ως εργαλείο συντήρησης μπορούν
να επαναφέρουν την ιστορική συμπεριφορά (ο έλεγχος υπολογίζεται ως πραγματική
δημιουργία) με έναν από τους εξής τρόπους:

- τη ρύθμιση `probeCanDisable` (`POST /api/settings` με
  `{"probeCanDisable": true}` ή απευθείας επεξεργασία της βάσης δεδομένων
  `key_value`), ή
- τη σημαία δυνατότητας **`PROBE_CAN_DISABLE=true`** (παράκαμψη μέσω env ή βάσης
  δεδομένων· υπερισχύει της ρύθμισης).

Μηχανισμός ασφαλούς αστοχίας: αν η αναζήτηση της σημαίας ή των ρυθμίσεων
προκαλέσει εξαίρεση, η απομόνωση παραμένει ΕΝΕΡΓΗ.

## Αρχεία προέλευσης

| Αντικείμενο                                              | Αρχείο                                                                                                        |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Πίνακες σημάτων + αντιστοίχιση                           | `open-sse/services/accountFallback.ts`                                                                        |
| Τερματισμός / αποθήκευση                                 | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Εμβέλεια αυτόματης απενεργοποίησης                       | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Ενσωματωμένη ταξινόμηση                                  | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Εξαίρεση ανάκτησης κατάστασης τερματισμού                | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Φόρτωση προσαρμοσμένων λέξεων-κλειδιών κατά την εκτέλεση | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Περιβάλλον χρήστη ρυθμίσεων                              | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
