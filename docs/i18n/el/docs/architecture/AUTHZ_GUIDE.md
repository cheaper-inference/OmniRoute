# Authorization Guide (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/AUTHZ_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/AUTHZ_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/AUTHZ_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/AUTHZ_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/AUTHZ_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/AUTHZ_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/AUTHZ_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/AUTHZ_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/AUTHZ_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/AUTHZ_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/AUTHZ_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/AUTHZ_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/AUTHZ_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/AUTHZ_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/AUTHZ_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/AUTHZ_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/AUTHZ_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/AUTHZ_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/AUTHZ_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/AUTHZ_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/AUTHZ_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/AUTHZ_GUIDE.md)

---

> **Πηγή αλήθειας:** `src/server/authz/`, `src/shared/constants/publicApiRoutes.ts`, `src/lib/api/requireManagementAuth.ts`, `src/shared/utils/apiAuth.ts`

OmniRoute διαθέτει έναν αγωγό εξουσιοδότησης που γνωρίζει τη διαδρομή που καλύπτει κάθε αίτημα API. Ταξινόμηση είναι** ντετερμινιστική** και** αποτυχία-κλειστό** — οτιδήποτε δεν μπορεί να ταξινομηθεί καταλήγει ως `MANAGEMENT` και απαιτεί μια περίοδο λειτουργίας ή διακριτικό βαθμού διαχείρισης. Αυτή η σελίδα εξηγεί το μοντέλο για μηχανικούς που διατηρούν διαδρομές ή σχεδιάζουν νέα τελικά σημεία.

![AuthZ pipeline (3 route classes + policy evaluation)](../diagrams/exported/authz-pipeline.svg)

> Πηγή: [diagrams/authz-pipeline.mmd](../diagrams/authz-pipeline.mmd)

## Δύο λειτουργίες Auth

### 1. Κλειδί API (Φορέας)

Χρησιμοποιείται για τον πελάτη OpenAI/Anthropic/Gemini-compatible APIs και μερικές διαδρομές διαχείρισης όταν το κλειδί έχει το εύρος `manage`.

```
Authorization: Bearer <api-key>
```

Επικυρώθηκε από `isValidApiKey()` / `extractApiKey()` σε `src/sse/services/auth.ts` και επανεξάχθηκε μέσω `src/shared/utils/apiAuth.ts`. Ο επικυρωτής δέχεται επίσης τα `OMNIROUTE_API_KEY` / `ROUTER_API_KEY` env vars ως μόνιμα κλειδιά διέλευσης (έκδοση #1350).

### 2. Συνεδρία πίνακα ελέγχου (cookie auth_token )

Για σελίδες πίνακα ελέγχου και λειτουργίες διαχειριστή.

```
Cookie: auth_token=<JWT signed with JWT_SECRET>
```

Ένα cookie είναι μια περίοδος λειτουργίας μόνο όταν το JWT επαληθεύει** και** φέρει `authenticated: true` (`src/shared/utils/dashboardSessionToken.ts` → `verifyDashboardSessionToken`). Κάθε καταναλωτής του cookie (προφύλαξη διαδρομής πίνακα οργάνων (`isDashboardSessionAuthenticated()`), ανανέωση αγωγού authz, χειραψία WebSocket, ζωντανός διακομιστής, `/api/settings/require-login`, `/api/auth/status`) περνά από αυτόν τον βοηθό. Άλλα JWTs υπογεγραμμένα με `JWT_SECRET` υπάρχουν — η διέλευση Cursor CLI νομίζει `iss "omniroute" / aud "cursor-cli"` tokens για κατόχους κλειδιών — και δεν είναι ποτέ περίοδοι σύνδεσης (#13298).

Επαληθεύτηκε από `isDashboardSessionAuthenticated()` στο `src/shared/utils/apiAuth.ts`. Ο αγωγός ανανεώνει αυτόματα το JWT όταν απομένουν λιγότερες από 7 ημέρες στη διάρκεια ζωής του 30 ημερών.

Μια περίοδος σύνδεσης μπορεί επίσης να τελειώσει πριν από τη λήξη των 30 ημερών της, επειδή κάθε minter περνάει από `mintDashboardSessionToken` (έναν χρόνο έκδοσης `iat` και ένα id `jti`) και ο επαληθευτής ελέγχει δύο ρυθμίσεις: `sessionsValidAfter`, που ορίζεται από μια αλλαγή κωδικού πρόσβασης, ώστε κάθε περίοδος λειτουργίας να εκδίδεται πριν σταματήσει η επαλήθευση (το πρόγραμμα περιήγησης που άλλαξε τον κωδικό πρόσβασης λαμβάνει ένα νέο cookie) και `revokedDashboardSessions`, στην οποία `POST /api/auth/logout`-out προσθέτει την περίοδο `jti`. Οι περίοδοι σύνδεσης που κόπηκαν από μια παλαιότερη έκδοση δεν έχουν καμία αξίωση και παραμένουν έγκυρες μέχρι την πρώτη αλλαγή κωδικού πρόσβασης. Εάν δεν είναι δυνατή η ανάγνωση των ρυθμίσεων, η συνεδρία δεν είναι αξιόπιστη.

Ορισμένες διαδρομές διαχείρισης δέχονται** είτε** λειτουργία: cookie OR `Bearer <key>` όταν το κλειδί API έχει το εύρος `manage` (ή `admin`). Αυτό είναι που επιτρέπει τη ροή εργασίας "με δυνατότητα διαμόρφωσης μέσω κλήσεων API " που προστέθηκε στην έκδοση 3.8.

#### Προαιρετική πύλη σύνδεσης OIDC (#6973)

Η σύνδεση διαχειριστή του πίνακα ελέγχου υποστηρίζει επίσης ένα** συμμετοχή** Η ροή OIDC (OpenID Connect) παράλληλα με την προεπιλεγμένη σύνδεση με κωδικό πρόσβασης Η σύνδεση με κωδικό πρόσβασης — δεν αφαιρείται ποτέ, αλλά συμπληρώνεται:

- Απενεργοποιημένο εκτός εάν `settings.oidcEnabled === true`** και** `oidcIssuer` / `oidcClientId` / `oidcClientSecret` έχουν ρυθμιστεί όλα (Ρυθμίσεις → Auth). `GET /api/auth/oidc/login` επιστρέφει `400` διαφορετικά.
- Το `GET /api/auth/oidc/login` ανακαλύπτει το `authorization_endpoint` από το `/.well-known/openid-configuration` του εκδότη (επιστρέφει στο `<issuer>/authorize`), δημιουργεί την ανακατεύθυνση URI από το εισερχόμενο αίτημα (`x-forwarded-proto` -aware) και ανακατευθύνει στο IdP με ένα τυχαίο `state` που είναι αποθηκευμένο σε ένα cookie `httpOnly` `oidc_state`.
- `GET /api/auth/oidc/callback` επικυρώνει `state`, ανταλλάσσει τον κωδικό εξουσιοδότησης και επαληθεύει την υπογραφή του διακριτικού ID μέσω του JWKS του εκδότη (`jose`'s `createRemoteJWKSet`, προσωρινά αποθηκευμένο ανά JWKS URI) με επιταγές `issuer`/`audience`. Η είσοδος στον πίνακα ελέγχου απαιτεί μια μη κενή λίστα `oidcAllowedSubjects`, μια πολιτική `oidcAdmissionClaim` ή και τα δύο. Η λίστα θεμάτων ταιριάζει `sub` ή `email` μόνο όταν `email_verified === true`. Η προαιρετική πολιτική αξίωσης παίρνει μια διαδρομή αξίωσης διακριτικού αναγνωριστικού διαχωρισμένη με κουκκίδες (για παράδειγμα, `realm_access.roles`) και μια σειρά αποδεκτών τιμών. η επιλυθείσα αξίωση πρέπει να είναι ένας πίνακας συμβολοσειρών που περιέχει τουλάχιστον μία αποδεκτή τιμή. Εάν έχουν διαμορφωθεί και οι δύο πολιτικές, πρέπει να περάσουν και οι δύο. Οι αξιώσεις Missing/malformed αποτυγχάνουν να κλείσουν και χωρίς καμία από τις δύο πολιτικές, η επιστροφή κλήσης αρνείται τη σύνδεση (`not_configured`). Οι υπάρχουσες διαμορφώσεις μόνο για θέματα συνεχίζουν να παραμένουν αμετάβλητες.
- Το Keycloak συνήθως αντιστοιχίζει τους ρόλους του βασιλείου σε διακριτικά πρόσβασης, όχι απαραίτητα σε διακριτικά ID. Για να απαιτήσετε τον ρόλο σφαίρας `admin`, διαμορφώστε έναν αντιστοιχιστή πρωτοκόλλου για αυτόν τον πελάτη που περιλαμβάνει `realm_access.roles` στο**ID token** και μετά ορίστε `oidcAdmissionClaim` σε `{ "path": "realm_access.roles", "values": ["admin"] }`. Ελέγξτε την πραγματική αξίωση αναγνωριστικού για αυτόν τον πελάτη πριν ενεργοποιήσετε την αποδοχή μόνο για ρόλους. η εφαρμογή δεν διαβάζει ρόλους με διακριτικό πρόσβασης. Η άρνηση διακριτικού από την πλευρά IdP μπορεί να συμπληρώσει, αλλά δεν αντικαθιστά αυτόν τον έλεγχο από την πλευρά της εφαρμογής.
- Σε περίπτωση επιτυχίας, δημιουργεί τα ίδια ζητήματα σύνδεσης με τον κωδικό πρόσβασης `auth_token` JWT 30 ημερών (`src/app/api/auth/login/route.ts`), καθώς και έναν ισχυρισμό `oidc: true` που επισημαίνει τον τρόπο με τον οποίο άνοιξε η περίοδος λειτουργίας. Η υπόλοιπη διοχέτευση της περιόδου λειτουργίας του πίνακα εργαλείων (αυτόματη ανανέωση, επισημάνσεις cookie) είναι αμετάβλητη — OIDC αντικαθιστά μόνο τον τρόπο κοπής του cookie, όχι αυτό που χορηγεί. Από προεπιλογή, οι αλλαγές στο IdP roles/groups δεν ακυρώνουν τις υπάρχουσες συνεδρίες OmniRoute. η αποσύνδεση, η εναλλαγή κωδικού πρόσβασης ή η λήξη της περιόδου λειτουργίας εξακολουθούν να διέπουν τη διάρκεια ζωής τους. Δείτε [την επανεπικύρωση περιόδου λειτουργίας OIDC](#oidc-session-revalidation) για να το αλλάξετε.
- Κάθε ρύθμιση `oidc*` (`oidcEnabled`, `oidcDisablePasswordLogin`, `oidcIssuer`, `oidcClientId`, `oidcClientSecret`, `oidcAllowedSubjects`, `oidcAdmissionClaim`, `oidcRedirectPath`, `oidcScopes`, `oidcSessionRevalidationMinutes`) είναι σε `SECURITY_IMPACTING_SETTINGS_KEYS` (`src/shared/constants/securityImpactingSettings.ts`): `PATCH /api/settings` απαντά `400 PASSWORD_REQUIRED` εκτός εάν το σώμα φέρει τον κωδικό πρόσβασης διαχείρισης ως `currentPassword` (`401 PASSWORD_MISMATCH` όταν είναι λάθος). `oidcDisablePasswordLogin` αρνείται τον κωδικό πρόσβασης _login_ (`POST /api/auth/login`) αλλά διατηρεί τον αποθηκευμένο κατακερματισμό του κωδικού πρόσβασης και η επανεξέταση εξακολουθεί να ελέγχει `currentPassword` έναντι αυτού.
- `corsOrigins` και `bruteForceProtection` είναι επίσης στο `SECURITY_IMPACTING_SETTINGS_KEYS` : η χαλάρωση είτε αποδυναμώνει τις άμυνες σύνδεσης, οπότε παίρνουν την ίδια επανεξέταση `currentPassword` (το ζητά η καρτέλα Security) και η εισαγωγή JSON τα απορρίπτει.
- Κάθε κλειδί πολιτικής ασφαλείας — οι εγγραφές `SECURITY_IMPACTING_SETTINGS_KEYS`, κάθε κλειδί `oidc*` και η κατάσταση περιόδου λειτουργίας πίνακα ελέγχου — είναι** μόνο για χειριστή** στο `PATCH /api/settings`: ένα κλειδί API με διαχείριση εύρους ή ένα διακριτικό πρόσβασης `oma_` απορρίπτεται με `403` ακόμα και όταν στέλνει το σωστό `currentPassword` και η άρνηση ελέγχεται ως `settings.update_failed` με `reason: OPERATOR_REQUIRED` (`requireOperatorCredential()` σε `src/lib/api/operatorCredential.ts`). Οι συνηθισμένες ρυθμίσεις (θέμα, προτιμήσεις οθόνης) παραμένουν εγγράψιμες για ένα κλειδί `manage` ή ένα διακριτικό πρόσβασης `admin`. Κάθε μετάλλαξη του ίδιου του `/api/settings` (και του `/api/settings/require-login`) χρειάζεται επίσης το εύρος διακριτικού πρόσβασης `admin` (`ADMIN_MUTATION_EXACT_PATHS` σε `src/server/authz/accessScopes.ts`, ακριβής αντιστοίχιση διαδρομής). `GET` παραμένει `read` και οι άλλες δευτερεύουσες διαδρομές `/api/settings/*` (διακομιστές μεσολάβησης, σύνθετες προεπιλογές, ψευδώνυμα μοντέλων, συμπίεση, εκκαθαρίσεις…) διατηρούν το εύρος `write` που προκύπτει από τη μέθοδο, εκτός από έναν διακομιστή μεσολάβησης που λαμβάνει μια νέα διεύθυνση και διατηρεί τα αποθηκευμένα διαπιστευτήριά του (`src/lib/api/savedCredentialAddress.ts`), που χρειάζεται `admin`.
- `POST /api/settings/import-json` παραλείπει την επανεξέταση, επομένως ρίχνει κάθε κλειδί στο `IMPORT_STRIPPED_SETTINGS_KEYS` (ίδιο αρχείο) πριν γράψει: τον κωδικό πρόσβασης και `currentPassword`, κάθε καταχώρηση `SECURITY_IMPACTING_SETTINGS_KEYS` και την κατάσταση περιόδου λειτουργίας του πίνακα εργαλείων (`sessionsValidAfter`, `oidcSessionsValidAfter`, `revokedDashboardSessions`). Επομένως, η εισαγωγή ενός παλαιότερου αντιγράφου ασφαλείας δεν μπορεί να αναβιώσει μια περίοδο λειτουργίας όπου μια αλλαγή κωδικού πρόσβασης ή μια αποσύνδεση έχει ήδη τελειώσει.

#### επανεπικύρωση συνεδρίας OIDC

`oidcSessionRevalidationMinutes` (προεπιλεγμένο `0` = απενεργοποιημένο, το πολύ `1440`) κάνει OmniRoute να ρωτήσει ξανά τον πάροχο ταυτότητας εάν μπορεί να συνεχιστεί μια περίοδος λειτουργίας πίνακα ελέγχου OIDC. `15` είναι μια λογική αρχή. Ρυθμίστε το με `PATCH /api/settings`. Χρειάζεται `STORAGE_ENCRYPTION_KEY`? χωρίς ένα το αίτημα αποτυγχάνει με `OIDC_REVALIDATION_ENCRYPTION_REQUIRED`. Οι συνεδρίες κωδικού πρόσβασης και κλειδιού πρόσβασης και τα διακριτικά OIDC στο `/v1/*` δεν επηρεάζονται.

**Πώς λειτουργεί.** Κατά την είσοδο, το διακριτικό ανανέωσης αποθηκεύεται στον διακομιστή, κρυπτογραφημένο, στο αρχείο αυτής της περιόδου λειτουργίας. Δεν τοποθετείται ποτέ σε ένα cookie, ένα αρχείο καταγραφής ή μια απάντηση API. Μόλις περάσει το διάστημα, το επόμενο αίτημα από ένα άτομο που χρησιμοποιεί τον πίνακα εργαλείων ενεργοποιεί μια τυπική κλήση `grant_type=refresh_token` (`src/lib/auth/oidcSessionRevalidation.ts`). Τα παράλληλα αιτήματα μοιράζονται μία κλήση και ένα διακριτικό ανανέωσης που περιστρέφεται αποθηκεύεται πριν συνεχιστεί η περίοδος λειτουργίας.

| Απάντηση παρόχου                                                                                         | Αποτέλεσμα                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Επιτυχία, με ένα διακριτικό ID για το ίδιο `iss` και `sub` που περνάει τους κανόνες εισδοχής             | Η συνεδρία συνεχίζεται                                                                                                                                                                   |
| Επιτυχία χωρίς διακριτικό ID                                                                             | Η συνεδρία συνεχίζεται εάν η τρέχουσα λίστα επιτρεπόμενων εξακολουθεί να ταιριάζει με το θέμα ή το επαληθευμένο email που αποθηκεύτηκε κατά τη σύνδεση.** οι ρόλοι δεν ελέγχονται ξανά** |
| Ένα μη έγκυρο διακριτικό ID, ένας άλλος χρήστης ή ένας χρήστης που δεν περνάει πλέον την είσοδο          | Η συνεδρία τελειώνει                                                                                                                                                                     |
| `invalid_grant`                                                                                          | Η συνεδρία τελειώνει                                                                                                                                                                     |
| Λήξη χρονικού ορίου, σφάλμα δικτύου, 5xx ή άλλο σφάλμα όπως `invalid_client` (λανθασμένο μυστικό πελάτη) | Επανάληψη κάθε λεπτό. η συνεδρία τελειώνει μετά από 10 λεπτά ακόμη                                                                                                                       |

Μια τερματισμένη περίοδος λειτουργίας απορρίπτεται παντού όπου γίνεται αποδεκτό το cookie και ελέγχεται ως `auth.oidc.session_ended` με `reason` και `sessionFingerprint`. Όταν μια αλλαγή ρυθμίσεων τελειώνει πολλές περιόδους σύνδεσης ταυτόχρονα, μια σειρά φέρει `count` της αντί για ένα δακτυλικό αποτύπωμα.

**Καθυστέρηση ανάκλησης.** Ένας χρήστης που έχει αφαιρεθεί από τον πάροχο μπορεί να συνεχίσει να χρησιμοποιεί τον πίνακα εργαλείων μέχρι τον επόμενο έλεγχο, άρα μέχρι το διάστημα. Εάν δεν είναι δυνατή η επικοινωνία με τον πάροχο ή η καρτέλα είναι μόνο ψηφοφορία, το όριο είναι το διάστημα συν 10 λεπτά. Η κανονική διάρκεια ζωής της περιόδου λειτουργίας εξακολουθεί να ισχύει: αυτή η λειτουργία μπορεί να τερματίσει μόνο μια περίοδο λειτουργίας νωρίτερα.

**Όρια και παρενέργειες:**

- **Απαιτείται διακριτικό ανανέωσης.** Εάν ο πάροχος δεν επιστρέψει κανένα, η είσοδος αποτυγχάνει με `oidc_error=no_refresh_token` αντί να ανοίξει μια περίοδος λειτουργίας που δεν μπορεί να ελεγχθεί. Ορισμένοι πάροχοι χρειάζονται `offline_access` σε `oidcScopes`. Ένα τέτοιο διακριτικό μπορεί να ξεπεράσει τη συνεδρία SSO του παρόχου, επομένως η αποσύνδεση εκεί μπορεί να μην τερματίσει τη συνεδρία OmniRoute. Ορίστε `oidcSessionRevalidationMinutes` μικρότερο από τη διάρκεια ζωής του διακριτικού ανανέωσης του παρόχου. Διαφορετικά, κάθε επιταγή συναντά ένα διακριτικό που έχει λήξει και τερματίζει τη συνεδρία.
- **Οι ρόλοι χρειάζονται ένα ανανεωμένο διακριτικό ID.** OpenID Connect επιτρέπει σε έναν πάροχο να το παραλείψει. Στη συνέχεια, το τέλος της επιχορήγησης εξακολουθεί να ελέγχεται και η τρέχουσα λίστα επιτρεπόμενων subject/verified-email εφαρμόζεται στο θέμα και το επαληθευμένο email αποθηκεύεται κατά τη σύνδεση, αλλά ο ρόλος που έχει αφαιρεθεί δεν παρατηρείται. Ένα ανανεωμένο διακριτικό ID που δεν έχει την αξίωση ή το επαληθευμένο μήνυμα ηλεκτρονικού ταχυδρομείου που διαβάζει ο κανόνας αποδοχής σας δεν περνά και η περίοδος σύνδεσης τελειώνει.
- **Καρτέλες σε αδράνεια.** Μια ανανέωση μπορεί να μετρηθεί ως δραστηριότητα στον πάροχο. Μόνο το άνοιγμα μιας σελίδας ή ενός αιτήματος εντός ενός λεπτού από την εισαγωγή δείκτη ή πληκτρολογίου, ενεργοποιεί ένα. Το ταμπλό σηματοδοτεί την είσοδο με το βραχύβιο cookie `omniroute_active`, το οποίο δεν παρέχει τίποτα. Μια καρτέλα που μένει ανοιχτή συνεχίζει να ψηφίζει, αλλά απορρίπτεται μετά το διάστημα συν 10 λεπτά. Όταν το άτομο επιστρέψει, τότε γίνεται ο έλεγχος και η συνεδρία συνεχίζεται αν περάσει. Μετά από έναν αποτυχημένο έλεγχο, η προθεσμία είναι οριστική.
- **Ενεργοποίηση της λειτουργίας** τερματίζει τις υπάρχουσες περιόδους σύνδεσης OIDC, επειδή δεν έχουν αποθηκευμένο διακριτικό ανανέωσης. Οι περίοδοι σύνδεσης που ανοίγουν από μια έκδοση χωρίς αυτήν τη δυνατότητα δεν έχουν σήμα `oidc` και δεν μπορούν να διαχωριστούν από περιόδους σύνδεσης με κωδικό πρόσβασης: διαρκούν μέχρι την αποσύνδεση, την αλλαγή κωδικού πρόσβασης ή τη λήξη. Ενώ το ένα διατηρείται σε χρήση, η ανανέωση συρόμενης περιόδου λειτουργίας μετακινεί τη λήξη του προς τα εμπρός, εκτός εάν `DASHBOARD_SESSION_MAX_AGE_HOURS` ορίσει ένα μικρότερο απόλυτο όριο. Αλλάξτε τον κωδικό πρόσβασης διαχείρισης για να τους τερματίσετε αμέσως. Η ενεργοποίηση της λειτουργίας απορρίπτεται ενώ η σύνδεση με κωδικό πρόσβασης είναι απενεργοποιημένη, επειδή οι υπάρχουσες συνεδρίες OIDC τελειώνουν και η επόμενη σύνδεση θα εξαρτηθεί από τον πάροχο που θα επιστρέψει ένα διακριτικό ανανέωσης.
- **Απενεργοποίηση λειτουργίας** διαγράφει όλα τα αποθηκευμένα διακριτικά ανανέωσης. Η αποσύνδεση, η αλλαγή κωδικού πρόσβασης και το τέλος μιας συνεδρίας διαγράφονται επίσης. Μια εγγραφή που έχει λήξει αφαιρείται κατά την επόμενη εγγραφή ή προγραμματισμένο καθαρισμό της περιόδου λειτουργίας (κάθε 6 ώρες), όποιο από τα δύο συμβεί πρώτο.
- **Αλλαγή `oidcIssuer` ή `oidcClientId`** τερματίζει τις επηρεαζόμενες συνεδρίες στον επόμενο έλεγχο τους. Το διακριτικό δεν αποστέλλεται ποτέ στον νέο πάροχο.
- **Αλλαγή του κωδικού πρόσβασης διαχείρισης** από μια συνεδρία OIDC υπογράφει και αυτό το πρόγραμμα περιήγησης. Πρέπει να συνδεθεί ξανά μέσω του παρόχου.
- **Η αποσύνδεση είναι τοπική.** Διαγράφει το αποθηκευμένο διακριτικό αλλά δεν το ανακαλεί στον πάροχο.
- **Αντίγραφα ασφαλείας.** Ένα πλήρες αντίγραφο ασφαλείας της βάσης δεδομένων περιέχει τα κρυπτογραφημένα διακριτικά, όπως και άλλα αποθηκευμένα διαπιστευτήρια. Το JSON μέρος μιας εξαγωγής δεν το κάνει.

#### Προαιρετική σύνδεση δύο παραγόντων TOTP (#16619)

Εγγράφηκε από τις Ρυθμίσεις → Security. απενεργοποιείται μέχρι να το ενεργοποιήσει ο χειριστής (`src/server/auth/dashboardMfa.ts`).

- **Τι καλύπτει:** κωδικός σύνδεσης (`POST /api/auth/login`, που στη συνέχεια χρειάζεται `POST /api/auth/mfa/verify`) και `omniroute connect` (`POST /api/cli/connect`, που αρνείται την ανταλλαγή μόνο με κωδικό πρόσβασης και παίρνει τον κωδικό ως `totp`).
- **Τι δεν καλύπτει:** Η είσοδος OIDC / SSO (`/api/auth/oidc/callback`) δεν ζητά το OmniRoute TOTP. Βασίζεται στον δεύτερο παράγοντα του ίδιου του παρόχου ταυτότητας, επομένως επιβάλετε MFA στο IdP εάν OIDC είναι ενεργοποιημένο.
- **Ανάκτηση** (χαμένη συσκευή, δεν έχουν απομείνει κωδικοί ανάκτησης ή ένας παράγοντας που δεν μπορεί πλέον να επαληθευτεί, για παράδειγμα μετά την αλλαγή `STORAGE_ENCRYPTION_KEY` ):
  1. Κάντε επανεκκίνηση του διακομιστή με `OMNIROUTE_DISABLE_MFA=true`.
  2. Στον ίδιο τον κεντρικό υπολογιστή (loopback peer και loopback `Host`, όπως `http://localhost:20128`), συνδεθείτε με τον κωδικό πρόσβασης. Ο δεύτερος παράγοντας παραλείπεται μόνο για αυτήν την προέλευση. κάθε άλλη προέλευση χρειάζεται ακόμα τον κωδικό.
  3. Στις Ρυθμίσεις → Security → Απενεργοποίηση, πληκτρολογήστε τον κωδικό πρόσβασης και αφήστε τον κωδικό κενό. `POST /api/auth/mfa/disable` δέχεται σώμα χωρίς `code` μόνο όταν η μεταβλητή έχει οριστεί και το αίτημα προέρχεται από τον κεντρικό υπολογιστή. εξακολουθεί να απαιτεί τη συνεδρία του πίνακα εργαλείων και τον τρέχοντα κωδικό πρόσβασης και ελέγχεται ως `auth.mfa.disabled` με `secondFactor: "recovery_switch"`.
  4. Καταργήστε τη ρύθμιση `OMNIROUTE_DISABLE_MFA`, κάντε επανεκκίνηση και εγγραφείτε ξανά εάν χρειάζεται.

## Μαθήματα Διαδρομών

`src/server/authz/types.ts` ορίζει τρεις τάξεις. κάθε διαδρομή που δεν μπορεί να ταξινομηθεί ντετερμινιστικά επιστρέφει στο `MANAGEMENT`.

| Τάξη         | Περιγραφή                                                                                                                                                     | Απαιτείται πιστοποίηση                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `PUBLIC`     | Ρητά ασφαλείς διαδρομές — login, αποσύνδεση, κατάσταση, υγεία, bootstrap ενσωμάτωσης.                                                                         | Κανένας                                                                                  |
| `CLIENT_API` | Τελικά σημεία προβολής μοντέλου — `/api/v1/*`, `/api/v1beta/*`, συν ψευδώνυμα `/v1/*`, `/v1beta/*`, `/chat/completions`, `/responses`, `/models`, `/codex/*`. | Κλειδί φορέα όταν είναι ενεργοποιημένη η ενεργή σημαία χαρακτηριστικών `REQUIRE_API_KEY` |
| `MANAGEMENT` | Σελίδες πίνακα ελέγχου, ρυθμίσεις, πάροχοι, κλειδιά, διαχειριστές και τελικά σημεία διάγνωσης.                                                                | Φορέας OR περιόδου λειτουργίας ταμπλό με εύρος `manage`                                  |

Μερικές ενέργειες `MANAGEMENT` είναι** μόνο για χειριστή** : ένα κλειδί `manage` δεν είναι αρκετό. Εξαγωγή αποθηκευμένων διαπιστευτηρίων (`GET /api/settings/export-json`, `GET /api/db-backups/export`, `GET /api/db-backups/exportAll`), επαναφορά αντιγράφου ασφαλείας στα ζωντανά δεδομένα (`POST /api/db-backups/import` συμπεριλαμβανομένου `dryRun=true`, `POST /api/db-backups` restore by id, `POST /api/settings/import-json`), καταστροφή σημείων επαναφοράς (`DELETE /api/db-backups` εκκαθάριση και `PATCH /api/db-backups` επειδή η διατήρηση που επιμένει οδηγεί το αυτόματο κλάδεμα με δυνατότητα κλάδεμα μετά από κάθε περίοδο λειτουργίας αντιγράφου ασφαλείας CLI, τοπικό θέμα αποσύνδεσης του πίνακα. Η έκδοση ενός διακριτικού συγχρονισμού (`POST /api/sync/tokens`) και η κοπή ενός διακριτικού πρόσβασης `admin` CLI (`POST /api/cli/tokens`) απαιτούν μια περίοδο λειτουργίας πίνακα εργαλείων ή το τοπικό θέμα CLI σε κάθε λειτουργία σύνδεσης. Τα κλειδιά API οποιασδήποτε εμβέλειας και τα διακριτικά πρόσβασης `oma_` δεν είναι διαπιστευτήρια χειριστή: λαμβάνουν `403` όποτε απαιτείται. Η επιταγή ζει σε `src/lib/api/operatorCredential.ts` (`resolveOperatorCredential()` / `requireOperatorCredential()`). Η αλλαγή των ρυθμίσεων σύνδεσης είναι επίσης μόνο για τελεστή: `POST /api/settings/require-login` (ορίστε τον κωδικό πρόσβασης διαχείρισης / εναλλαγή `requireLogin`) αποδέχεται μόνο αυτά τα διαπιστευτήρια όταν υπάρχει κωδικός πρόσβασης — το παράθυρο εκκίνησης πρώτης εκτέλεσης (δεν υπάρχει ακόμη κωδικός πρόσβασης) παραμένει αμετάβλητο — και μια περίοδος λειτουργίας πίνακα εργαλείων πρέπει να στείλει `currentPassword` για να αντικαταστήσει τον κωδικό πρόσβασης ή για να απενεργοποιήσει τη `403` όταν ο έλεγχος είναι λάθος ή `settings.update_failed`. Το τοπικό CLI και ένα στιγμιότυπο με απενεργοποιημένη σύνδεση διατηρούν τη διαδρομή ανάκτησης και ενδέχεται να ορίσουν έναν κωδικό πρόσβασης χωρίς αυτόν, καθώς και τα δύο συνδέονται με τον κεντρικό υπολογιστή που κατέχει τον κατάλογο δεδομένων.

Ένας νέος κωδικός πρόσβασης τερματίζει τις περιόδους λειτουργίας του πίνακα εργαλείων και τα διακριτικά συγχρονισμού που εκδόθηκαν πριν από αυτόν. Η επαναφορά ενός παλαιότερου αντιγράφου ασφαλείας επαναφέρει τον κωδικό πρόσβασης, τις περιόδους σύνδεσης και τα διακριτικά συγχρονισμού όπως ήταν όταν δημιουργήθηκαν.

## Γραμμή σωλήνων

```
Incoming request → src/proxy.ts
  → runAuthzPipeline() in src/server/authz/pipeline.ts
    1. Strip trusted internal headers (x-omniroute-auth-*, x-omniroute-route-class)
    2. Generate request id, classify route via classifyRoute()
    3. If pathname == "/" → redirect /dashboard
    4. If draining (graceful shutdown) and /api/* → 503
    5. If non-GET /api/* → checkBodySize() guard
    6. If OPTIONS → CORS preflight 204
    7. If options.enforce == false → pass-through with route-class headers
    8. Otherwise: POLICIES[routeClass].evaluate(ctx)
       - allow  → stamp x-omniroute-auth-{kind,id,label,scopes} → NextResponse.next()
       - reject → JSON error w/ correlation_id (dashboard pages → 302 /login)
```

Οι αξιόπιστες εσωτερικές κεφαλίδες (που ορίζονται στο `src/server/authz/headers.ts`) είναι** απογυμνωθεί από εισερχόμενα αιτήματα** πριν από την ταξινόμηση, οι πελάτες — δεν μπορούν να συμπληρώσουν εκ των προτέρων `x-omniroute-auth-*` για να μιμηθούν ένα θέμα.

### Συμβάσεις πολιτικής

Κάθε κατηγορία διαδρομής έχει μια πολιτική στο `src/server/authz/policies/`:

- **`publicPolicy`** (`policies/public.ts`) — επιστρέφει πάντα `allow({ kind: "anonymous", id: "anonymous" })`.
- **`clientApiPolicy`** (`policies/clientApi.ts`) — αποσπάσματα Bearer, επικυρώνει μέσω `validateApiKey()`. Πέφτει σε ανώνυμη μόνο όταν η ενεργή σημαία χαρακτηριστικών `REQUIRE_API_KEY` είναι απενεργοποιημένη. Η αποτελεσματική επισήμανση επιλύεται μέσω `isRequireApiKeyEnabled()` (`DB feature flag override > process.env.REQUIRE_API_KEY > default`), επομένως οι σημαίες χαρακτηριστικών του πίνακα ελέγχου και οι μεταβλητές περιβάλλοντος διέπουν με συνέπεια `/api/v1/*`, `/api/v1beta/*` και ψευδώνυμα. οι αποτυχίες του επιλύτη αποτυγχάνουν να κλείσουν. Επιτρέπει αιτήματα συνεδρίας πίνακα εργαλείων σε διαδρομές πελάτη API (συμπεριλαμβανομένου του `/api/v1/models`, που χρησιμοποιείται από τον κατάλογο μοντέλων του πίνακα εργαλείων). Όταν το Entra ID SSO είναι ενεργοποιημένο, ένας φορέας που είναι δομικά ένα διακριτικό Entra (τρία τμήματα base64url, `RS*` alg, `kid`) αντιμετωπίζεται από τον κλάδο SSO** προτού** `validateApiKey()` και η ετυμηγορία του είναι οριστική — δεν περνά ποτέ στη διαδρομή κλειδιού API ή στον κλάδο υποβάθμισης σε ανώνυμο, επομένως μια διακοπή παροχής ταυτότητας δεν μπορεί να γίνει ανοιχτή πρόσβαση. Τα στατικά κλειδιά API δεν επηρεάζονται. Δείτε [Entra ID SSO](../security/ENTRA_SSO.md).
- **`managementPolicy`** (`policies/management.ts`) — αποδέχεται περίοδο λειτουργίας πίνακα εργαλείων, εσωτερικά αιτήματα συγχρονισμού μοντέλου (αντιστοιχίζονται σε `/api/providers/[name]/(sync-models|models)`) ή παρακάμπτει εντελώς εάν `isAuthRequired()` επιστρέψει false. Επιστρέφει 403 (`AUTH_001`) όταν υπάρχει ένα διακριτικό φορέα αλλά δεν είναι έγκυρο, 401 διαφορετικά. Επίσης, επιβάλλει τις βαθμίδες προστασίας διαδρομής (LOCAL_ONLY / ALWAYS_PROTECTED) πριν από οποιονδήποτε κλάδο εξουσιοδότησης — ανατρέξτε στο [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md). Οι διαδρομές LOCAL_ONLY στο `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` (σήμερα: `/api/mcp/`) μπορούν να προσπελαστούν από μη επαναφορά όταν το κλειδί φέροντος φέρει το εύρος `manage`/`admin` ή το στενό εύρος `mcp:connect` (`hasMcpConnectOrManageScope`) ή με μια επαληθευμένη περίοδο λειτουργίας πίνακα εργαλείων. όλα τα άλλα μονοπάτια LOCAL_ONLY παραμένουν αυστηρά-loopback ανεξάρτητα από το εύρος.

Μια επιτυχημένη πολιτική επιστρέφει `AuthSubject` με `kind ∈ { client_api_key, dashboard_session, management_key, anonymous, sso_user }`. Οι μεταγενέστεροι χειριστές μπορούν να το διαβάσουν μέσω `assertAuth(request, "CLIENT_API")` σε `src/server/authz/assertAuth.ts` αντί να εκτελούν ξανά τη λογική εξουσιοδότησης.

## Λίστα δημόσιων διαδρομών

`src/shared/constants/publicApiRoutes.ts` είναι η ρητή λίστα επιτρεπόμενων:

Η λίστα χωρίζεται κατά** σχήμα** , και η διάσπαση είναι φέρουσα (GHSA-74g9-q8f6-793h): ένα πρόθεμα αντιστοιχίζεται με `startsWith()`, επομένως ταιριάζει επίσης με κάθε γειτονικό μονοπάτι που μοιράζεται τους κύριους χαρακτήρες του. `/api/usage/om-usage` ως πρόθεμα σημείωσε `/api/usage/om-usage<anything>` PUBLIC και το Next επιλύει ότι για να `/api/usage/[connectionId]` — ένα πρόγραμμα χειρισμού χωρίς δική του ταυτότητα.

```ts
// Genuine subtrees. Every entry MUST end in "/" (asserted by a unit test).
PUBLIC_API_ROUTE_PREFIXES = [
  "/api/auth/oidc/",
  "/api/v1/", // treated as CLIENT_API in classify, not as "no-auth public"
  "/api/oauth/",
  "/api/codex/connect/",
  "/api/telegram/",
  "/api/cursor-cli/",
];

// Single routes, matched EXACTLY (with or without a trailing slash).
PUBLIC_API_ROUTES_EXACT = new Set([
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/status",
  "/api/auth/mfa/verify", // login step 2 for opt-in TOTP; needs the MFA-pending cookie
  "/api/sync/bundle",
  "/api/cli/connect",
  "/api/usage/om-usage",
  "/api/skills/collect/chaos",
]);

// Read-only single routes that also take the CORS origin relaxation.
PUBLIC_READONLY_CORS_API_ROUTES = [
  "/api/health/ping",
  "/api/monitoring/health",
  "/api/settings/require-login",
];

// Read-only single route WITHOUT the CORS relaxation.
PUBLIC_READONLY_API_ROUTES_EXACT = new Set(["/api/health"]);

PUBLIC_READONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
```

Οι διαδρομές μόνο για ανάγνωση είναι δημόσιες** μόνο** για ασφαλείς μεθόδους. Σημείωση: `classifyRoute()` εξαιρεί `/api/v1/*` και `/api/v1beta/*` από το PUBLIC fall-through — αυτά είναι πάντα `CLIENT_API` επομένως η πολιτική Bearer-key εξακολουθεί να ισχύει.

## Προσθήκη νέας διαδρομής

### Μοτίβο 1 — Δημόσιο τελικό σημείο API πελάτη (ταυτοποίηση Bearer)

Οι διαδρομές κάτω από τα `/api/v1/` και `/api/v1beta/` ταξινομούνται αυτόματα ως `CLIENT_API`. Το middleware επιβάλλει τον έλεγχο Bearer· οι χειριστές διαδρομών δεν χρειάζεται να τον επαναλάβουν, αλλά μπορούν να διαβάσουν το υποκείμενο εάν αυτό είναι χρήσιμο.

```typescript
// src/app/api/v1/your-route/route.ts
import { NextRequest, NextResponse } from "next/server";
import { assertAuth } from "@/server/authz/assertAuth";

export async function POST(req: NextRequest) {
  const subject = assertAuth(req, "CLIENT_API");
  // subject.kind === "client_api_key" | "anonymous" | "dashboard_session"
  // ... λογική χειριστή
}
```

### Μοτίβο 2 — Τελικό σημείο διαχείρισης (συνεδρία ή Bearer + manage)

Χρησιμοποιήστε τη `requireManagementAuth()` από το `src/lib/api/requireManagementAuth.ts`:

```typescript
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function POST(request: Request) {
  const rejection = await requireManagementAuth(request);
  if (rejection) return rejection;
  // ... λογική χειριστή
}
```

Η `requireManagementAuth()` επιστρέφει `null` σε περίπτωση επιτυχίας ή ένα σφάλμα JSON τύπου `Response`:

- 401 `AUTH_001` "Απαιτείται ταυτοποίηση" — δεν υπάρχουν καθόλου διαπιστευτήρια
- 403 — μη έγκυρο Bearer **ή** υπάρχει Bearer, αλλά το κλειδί δεν διαθέτει το πεδίο εφαρμογής `manage` / `admin`

Η `hasManageScope(scopes)` επιστρέφει true για `"manage"` ή `"admin"`.

### Μοτίβο 3 — Προσθήκη στη δημόσια λίστα επιτρεπόμενων διαδρομών

Επιλέξτε το σύνολο βάσει μορφής και όχι βάσει ευκολίας. Μία διαδρομή τοποθετείται στο `PUBLIC_API_ROUTES_EXACT` (ή στο `PUBLIC_READONLY_CORS_API_ROUTES` αν είναι μόνο για GET)· μόνο ένα πραγματικό υποδέντρο τοποθετείται στο `PUBLIC_API_ROUTE_PREFIXES` και **πρέπει να τελειώνει σε `/`**. Η τοποθέτηση μιας μεμονωμένης διαδρομής στη λίστα προθεμάτων δημοσιοποιεί επίσης κάθε γειτονική διαδρομή που έχει τους ίδιους αρχικούς χαρακτήρες — συμπεριλαμβανομένων συγγενικών διαδρομών με δυναμικά τμήματα που θα προστεθούν αργότερα (GHSA-74g9-q8f6-793h). Ενημερώστε τις δοκιμές μονάδας στα `tests/unit/public-api-routes.test.ts`, `tests/unit/authz/public-route-exact-match.test.ts` και `tests/unit/authz/classify.test.ts`.

## Πεδίο εφαρμογής

Τρεις χώροι ονομάτων. Κάθε πούλι διαβάζει μόνο τις δικές του χορδές. Το side-by-side, συμπεριλαμβανομένου του γιατί `manage` αποτυγχάνει `scopeMatches` για `read:compression` και το γιατί ένα διακριτικό πρόσβασης `read` δεν μπορεί `PATCH /api/keys/{id}`, είναι [οι τρεις χώροι ονομάτων εύρους](../frameworks/MCP-SERVER.md#three-scope-namespaces).

Τα κλειδιά API φέρουν έναν πίνακα `scopes` (αποθηκευμένο ως JSON στο `api_keys.scopes`, βλέπε `src/lib/db/apiKeys.ts`).

### Πεδίο διαχείρισης

- `manage` / `admin` — `hasManageScope`. Πρόσβαση φορέα σε διαδρομές διαχείρισης API.
- `mcp:connect`, `self:usage`, `self:account-quota` και `policy:bypass-provider-quota` είναι προσθετικά πεδία ακριβούς αντιστοίχισης. Κάθονται έξω `MANAGEMENT_API_KEY_SCOPES`. `mcp:connect` ανοίγει μόνο το `/api/mcp/` non-loopback carve-out.

### πεδία εργαλείων MCP

Κατάλογος και κανόνες αντιστοίχισης (πανομοιότυπη συμβολοσειρά ή παραχωρημένο εύρος που τελειώνει σε `*`): [πεδία εργαλείων MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes). `MCP_SCOPE_LIST` στο `src/shared/constants/mcpScopes.ts` είναι το αρχικό πληκτρολόγιο υποσύνολο, όχι ο πλήρης κατάλογος. Η επιβολή εκτελείται στο `open-sse/mcp-server/scopeEnforcement.ts` αφού `resolveCallerScopeContext()` επιλύει πεδία από πληροφορίες εξουσιοδότησης MCP, μεταδεδομένα αιτήματος ή `OMNIROUTE_MCP_SCOPES`. `OMNIROUTE_MCP_ENFORCE_SCOPES=true` το ενεργοποιεί καθολικά (προεπιλογή `false`), αλλά επιβάλλεται πάντα για έναν καλούντα HTTP/SSE του οποίου το κλειδί API δεν έχει `manage`/`admin` (βλ. `shouldForceScopeEnforcement()` στο `open-sse/mcp-server/scopeEnforcement.ts`), ανεξάρτητα από τη σημαία.

### Πεδία με διακριτικό πρόσβασης

`read` / `write` / `admin` σε μάρκες `oma_live_…`, κατάταξη κατά `scopeSatisfies` (`src/lib/accessTokens/scopes.ts`). Αυτή η κατάταξη ισχύει μόνο για τα διαπιστευτήρια διακριτικού πρόσβασης. Δείτε [Έλεγχος ταυτότητας διαχείρισης](../guides/MANAGEMENT-AUTH.md).

## Απαιτείται Auth Εναλλαγή

`isAuthRequired()` στο `src/shared/utils/apiAuth.ts` αποφασίζει αν** κάθε** auth επιβάλλεται για ένα αίτημα:

- `settings.requireLogin === false` → auth είναι παγκοσμίως απενεργοποιημένο, εκτός από το πάντα προστατευμένο επίπεδο (βλ. [Route Guard Tiers](../security/ROUTE_GUARD_TIERS.md) ) και τις κλήσεις που μεταδίδουν ένα διαπιστευτήριο που δέχεται, οι οποίες χρειάζονται τα ίδια διαπιστευτήρια όπως και με τη σύνδεση κατά τη σύνδεση: έκδοση διακριτικών συγχρονισμού, κοπή κουπονιών πρόσβασης CLI σε οποιοδήποτε εύρος και δημιουργία του κλειδιού API to `manage`,`admin` κλειδί, ή αναγέννηση ή αποκάλυψη ενός τέτοιου κλειδιού (`requireCredentialForManagementScopedKey()` σε `src/lib/api/requireManagementAuth.ts`). Τα κλειδιά μόνο για συμπεράσματα παραμένουν ανοιχτά. Η σύνταξη μιας σημαίας προστατευμένης λειτουργίας (`REQUIRE_API_KEY`, οι άλλες σημαίες ασφαλείας και οι σημαίες SSRF / TLS / MCP-scope / sandbox που αναφέρονται στις [σημαίες λειτουργιών](../reference/FEATURE_FLAGS.md#rest-api) ) και η αποθήκευση των ρυθμίσεων κάλυψης PII (`PUT /api/settings/pii`) συνεχίζει επίσης να χρειάζεται διαπιστευτήριο.
- Δεν έχει διαμορφωθεί κωδικός πρόσβασης** και** Η λειτουργία εκκίνησης χωρίς `INITIAL_PASSWORD` env var → επιτρέπει τον οδηγό ενσωμάτωσης και τα αιτήματα επιστροφής βρόχου, αλλά τα εκτεθειμένα αιτήματα δικτύου εξακολουθούν να χρειάζονται διαπιστευτήρια. Εξαίρεση: η σύνταξη μιας σημαίας προστατευμένου χαρακτηριστικού και η αποθήκευση των ρυθμίσεων κάλυψης PII (`PUT /api/settings/pii`) χρειάζονται διαπιστευτήρια ακόμη και από το loopback, επομένως το loopback από μόνο του δεν αρκεί εκεί.
- Οποιοδήποτε σφάλμα DB → αποτυγχάνει να κλείσει (ασφαλές από προεπιλογή).

Η επιβολή κλειδιού API πελάτη χρησιμοποιεί `isRequireApiKeyEnabled()` στο `src/shared/utils/featureFlags.ts`, όχι άμεση ανάγνωση `process.env.REQUIRE_API_KEY`. Αυτό έχει σημασία για αναπτυγμένες παρουσίες: η εναλλαγή `REQUIRE_API_KEY` στο Dashboard → Feature Flags αποθηκεύει μια παράκαμψη DB και επηρεάζει αμέσως `/v1/*`, `/v1beta/*`, `/models`, `/responses`, `/chat/completions`, `/codex/*` και άλλους ελέγχους ταυτότητας πελάτη-API που μοιράζονται αυτόν τον βοηθό. Εάν δεν είναι δυνατή η ανάγνωση του χώρου αποθήκευσης σημαιών χαρακτηριστικών, ο πελάτης API auth αποτυγχάνει να κλείσει και απαιτεί κλειδί.

## Μη συμβατή αλλαγή — v3.8.0

Τα τελικά σημεία `/api/v1/agents/tasks/*` και `/api/resilience/model-cooldowns` **απαιτούν πλέον έλεγχο ταυτότητας διαχείρισης** (commit `588a0333`). Οι πελάτες που προηγουμένως έστελναν ένα κανονικό κλειδί API χωρίς το πεδίο εφαρμογής `manage` λαμβάνουν `403`. Μετεγκατάσταση: είτε εκχωρήστε στο κλειδί το πεδίο εφαρμογής `manage` από τον πίνακα ελέγχου API Keys είτε χρησιμοποιήστε μια συνδεδεμένη περίοδο λειτουργίας του πίνακα ελέγχου.

## Αλλαγή συμπεριφοράς — v3.8.2

Το `/api/mcp/*` (ο απομακρυσμένος διακομιστής MCP) εξακολουθεί να είναι LOCAL_ONLY από προεπιλογή, αλλά πλέον αποδέχεται αιτήματα εκτός loopback όταν η κεφαλίδα `Authorization: Bearer <api-key>` περιλαμβάνει το πεδίο εφαρμογής `manage`. Η εξαίρεση ελέγχεται ρητά ανά διαδρομή μέσω του `LOCAL_ONLY_MANAGE_SCOPE_BYPASS_PREFIXES` στο `src/server/authz/routeGuard.ts`· η συγγενική πρόθεση LOCAL_ONLY `/api/cli-tools/runtime/*` σκόπιμα ΔΕΝ μπορεί να παρακαμφθεί, επειδή μπορεί να εκκινήσει αυθαίρετες υποδιεργασίες. Τα ανώνυμα αιτήματα προς το `/api/mcp/*` εκτός loopback εξακολουθούν να επιστρέφουν `403 LOCAL_ONLY` — η προεπιλογή για κάθε νέα διαδρομή LOCAL_ONLY παραμένει αυστηρά loopback. Βλ. [Επίπεδα προστασίας διαδρομών](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out).

## Δοκιμές

- Δοκιμές μονάδας: `tests/unit/authz/` — `classify.test.ts`, `pipeline.test.ts`, `client-api-policy.test.ts`, `management-policy.test.ts`, `public-policy.test.ts`.
- Δημόσια λίστα επιτρεπόμενων: `tests/unit/public-api-routes.test.ts`.
- Εκτέλεση εστιασμένης δοκιμής: `node --import tsx/esm --test tests/unit/authz/classify.test.ts`.

## Εντοπισμός σφαλμάτων

Ο αγωγός σφραγίζει πάντα τις απαντήσεις με:

```
x-request-id:               <correlation id, echoed in error bodies>
x-omniroute-route-class:    PUBLIC | CLIENT_API | MANAGEMENT
```

Για επικυρωμένα αιτήματα, οι κεφαλίδες αιτημάτων ανάντη (από την πλευρά του χειριστή) περιλαμβάνουν επίσης:

```
x-omniroute-auth-kind:      client_api_key | dashboard_session | management_key | anonymous | sso_user
x-omniroute-auth-id:        key_<last-4> | "dashboard" | "anonymous" | <entra-oid>
x-omniroute-auth-label:     (optional)
x-omniroute-auth-scopes:    comma-separated list
```

Χρησιμοποιήστε `assertAuth(req, expectedClass)` μέσα στους χειριστές — ρίχνει `AuthzAssertionError` με κωδικό `AUTHZ_NOT_INITIALIZED` εάν παρακαμφθεί το ενδιάμεσο λογισμικό (χρήσιμο για την καταγραφή παλινδρομήσεων διαμόρφωσης σε δοκιμές).

## Δείτε επίσης

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — ένδειξη ελέγχου ταυτότητας ανά τελικό σημείο
- [COMPLIANCE.md](../security/COMPLIANCE.md) — αρχείο καταγραφής ελέγχου για συμβάντα ελέγχου ταυτότητας
- [MCP-SERVER.md](../frameworks/MCP-SERVER.md#three-scope-namespaces) — τρεις χώροι ονομάτων εμβέλειας και κατάλογος εμβελειών εργαλείων MCP
- Πηγαίος κώδικας: `src/server/authz/`, `src/lib/api/requireManagementAuth.ts`
