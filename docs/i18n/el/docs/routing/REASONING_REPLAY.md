# REASONING_REPLAY (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_REPLAY.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_REPLAY.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_REPLAY.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_REPLAY.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_REPLAY.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_REPLAY.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_REPLAY.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_REPLAY.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_REPLAY.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_REPLAY.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_REPLAY.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_REPLAY.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_REPLAY.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_REPLAY.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_REPLAY.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_REPLAY.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_REPLAY.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_REPLAY.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_REPLAY.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_REPLAY.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_REPLAY.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_REPLAY.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_REPLAY.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_REPLAY.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_REPLAY.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_REPLAY.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_REPLAY.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_REPLAY.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_REPLAY.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_REPLAY.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_REPLAY.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_REPLAY.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_REPLAY.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_REPLAY.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_REPLAY.md) · 🇵🇱 [pl](../../../pl/docs/routing/REASONING_REPLAY.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_REPLAY.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_REPLAY.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_REPLAY.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_REPLAY.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_REPLAY.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_REPLAY.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_REPLAY.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_REPLAY.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_REPLAY.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_REPLAY.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_REPLAY.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_REPLAY.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_REPLAY.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_REPLAY.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_REPLAY.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_REPLAY.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_REPLAY.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_REPLAY.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_REPLAY.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_REPLAY.md)

---

> **Πηγή αλήθειας:** `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`

OmniRoute καταγράφει τον βοηθό `reasoning_content` που παράγεται από μοντέλα με λειτουργία σκέψης και τον επαναλαμβάνει με διαφάνεια σε αιτήματα πολλαπλών στροφών όταν το απαιτεί ο πάροχος ανάντη. Αυτό εξαλείφει τα σφάλματα HTTP 400 που εγείρουν οι αυστηροί πάροχοι όταν το ιστορικό συνομιλιών ενός πελάτη λείπει το σκεπτικό της προηγούμενης σειράς.

## Γιατί υπάρχει αυτό

Αρκετοί πάροχοι τρόπου σκέψης απορρίπτουν μια σειρά παρακολούθησης, εκτός εάν το** Το προηγούμενο μήνυμα βοηθού περιλαμβάνει το αρχικό `reasoning_content`** . Το upstream επιστρέφει 400 με μηνύματα όπως:

```
Param Incorrect: The reasoning_content in the thinking mode must be passed back to the API.
```

Αλλά οι τυπικοί πελάτες (Cursor, Cline, Roo Code, OpenAI SDK) αφαιρούν `reasoning_content` από το ιστορικό που αναπαράγουν. OmniRoute το επαναφέρει από μια κρυφή μνήμη διακομιστή, έτσι ώστε το αίτημα που βλέπει το upstream να είναι συνεπές. Το τεύχος #1628 εισήγαγε την υβριδική επιμονή memory/SQLite έτσι ώστε η κρυφή μνήμη να επιβιώνει από την επανεκκίνηση της διαδικασίας.

## Αρχιτεκτονική

```
Turn N (assistant generates):
  → response contains reasoning_content + tool_calls
  → if requiresReasoningReplay(provider, model): cacheReasoningFromAssistantMessage()
      writes (memory + DB), one entry per tool_call.id within the request scope
  → forward response to client (which may or may not retain reasoning)

Turn N+1 (client sends follow-up):
  → translator detects: requiresReasoningReplay(provider, model) === true
  → for each assistant message with tool_calls and no reasoning_content:
      lookupReasoning(buildToolCallCacheKey(scope, toolCalls[0].id, provider, model), provider, model) → memory → DB
      hit  → msg.reasoning_content = cached; recordReplay()
      miss → msg.reasoning_content = "" (legacy fallback for older DeepSeek)
  → upstream sees consistent history → no 400
```

Η λήψη γίνεται σε `open-sse/handlers/chatCore.ts` (δύο τοποθεσίες, στις δύο τοποθεσίες κλήσης `cacheReasoningFromAssistantMessage` ). Η επανάληψη πραγματοποιείται στο `open-sse/translator/index.ts` μετά από εξαναγκασμό σχήματος αλλά πριν από την αποστολή.

Οι καταχωρήσεις κλήσης εργαλείου αποθηκεύονται στο `buildToolCallCacheKey()`, μια σύνοψη του εύρους αιτήματος, του παρόχου και του μοντέλου και στο αναγνωριστικό κλήσης εργαλείου, επομένως το ίδιο αναγνωριστικό που χρησιμοποιείται από άλλο κλειδί, περίοδο λειτουργίας ή στόχο API δεν επιλέγει ή αντικαθιστά την καταχώριση. Το εύρος προέρχεται από `buildReasoningCacheScope()`: το αναγνωριστικό κλειδιού API, συν το κλειδί συνεδρίας όταν το αίτημα έχει ένα. Επομένως, η στήλη `tool_call_id` και ο πίνακας εργαλείων εμφανίζουν αυτήν τη σύνοψη για αυτές τις καταχωρίσεις. Η λήψη και η αναπαραγωγή και οι δύο χρησιμοποιούν την απαιτούμενη ταυτότητα provider/model, πριν τα ψευδώνυμα κύκλου ζωής ή η κανονικοποίηση της παραλλαγής προσπάθειας αλλάξουν το μοντέλο ανάντη, ώστε και οι δύο πλευρές να πληκτρολογήσουν και να επικυρώσουν την ίδια καταχώρηση.

Οι απλές στροφές βοηθού (χωρίς εργαλειακή κλήση) πληκτρολογούνται διαφορετικά: `buildAssistantMessageCacheKey()` αφομοιώνει το εύρος της περιόδου σύνδεσης, τον πάροχο και το μοντέλο, καθώς και την κανονικοποιημένη μεταγραφή σε μορφή OpenAI μέχρι εκείνη τη στροφή, επειδή DeepSeek απαιτεί τη συλλογιστική της _κάθε_ προηγούμενης στροφής όταν υπάρχει `tools`. Για τους στόχους Responses-API (για παράδειγμα `opencode-go/deepseek-v4-flash`, δρομολογημένο σε `/responses`) το upstream body φέρει `input`, όχι `messages`, επομένως `translateRequest()` (`open-sse/translator/index.ts`) αναφέρει τη συγκεντρωτική μεταγραφή που αφομοιώθηκε μέσω μιας επιλογής επανάκλησης και οι ιστότοποι λήψης χωνεύουν την ίδια μεταγραφή. Το πάσο επανάληψης Responses εκτελείται στον άξονα OpenAI για κάθε μορφή πηγής, επομένως οι πελάτες μηνυμάτων Anthropic (Claude → OpenAI → Responses) αναπαράγονται επίσης.

## Αποθήκευση — Hybrid Memory + SQLite

Η hot διαδρομή χρησιμοποιεί ένα `Map` στη μνήμη (LRU-by-creation) που υποστηρίζεται από έναν πίνακα SQLite για ανάκτηση σφαλμάτων και ορατότητα πίνακα εργαλείων.

| Στρώμα | Εκτέλεση                                       | Σκοπός                                             |
| ------ | ---------------------------------------------- | -------------------------------------------------- |
| Μνήμη  | `Map` σε `open-sse/services/reasoningCache.ts` | Γρήγορες αναζητήσεις, έξωση ο μεγαλύτερος στα 200  |
| DB     | τραπέζι `reasoning_cache` (`src/lib/db/`)      | Επιμένει στις επανεκκινήσεις, οδηγεί τα στατιστικά |

Τα γραπτά πηγαίνουν και στα δύο. Οι αναγνώσεις συμβουλεύονται τη μνήμη πρώτα και μετά επιστρέφουν στο DB (οι επιτυχίες DB προωθούνται ξανά στη μνήμη). Οι αποτυχίες DB δεν είναι μοιραίες — η κρυφή μνήμη της μνήμης συνεχίζει να εξυπηρετεί την hot διαδρομή.

**Προεπιλογές:**

- TTL: `2h` (`TTL_MS = 2 * 60 * 60 * 1000`)
- Μέγιστες καταχωρήσεις μνήμης: `200` (`MAX_MEMORY_ENTRIES`)
- Έξωση: πρώτα το παλαιότερο `createdAt`

## Σχήμα βάσης δεδομένων

Μετανάστευση: `src/lib/db/migrations/033_create_reasoning_cache.sql`

```sql
CREATE TABLE IF NOT EXISTS reasoning_cache (
  tool_call_id   TEXT PRIMARY KEY,
  provider       TEXT NOT NULL,
  model          TEXT NOT NULL,
  reasoning      TEXT NOT NULL,
  char_count     INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at     INTEGER NOT NULL
);
```

Ευρετήρια: `expires_at`, `provider`, `model`, `created_at`. `expires_at` αποθηκεύεται ως δευτερόλεπτα εποχής Unix. το επίπεδο SELECT κανονικοποιεί τις τιμές κειμένου παλαιού τύπου μέσω `EXPIRES_AT_EPOCH_SQL`.

## Πάροχος / Ανίχνευση μοντέλου

Η επανάληψη είναι ενεργοποιημένη όταν `requiresReasoningReplay(provider, model)` επιστρέφει `true`. Η συνάρτηση ελέγχει δύο λίστες στο `open-sse/services/reasoningCache.ts`.

**Πάροχος IDs (ακριβής αντιστοίχιση, χωρίς διάκριση πεζών-κεφαλαίων):**

- `deepseek`
- `opencode-go`
- `siliconflow`
- `nebius`
- `deepinfra`
- `sambanova`
- `fireworks`
- `together`
- `kimi-coding`
- `kimi-coding-apikey`
- `xiaomi-mimo`

**Μοντέλα regex μοτίβων (χωρίς διάκριση πεζών-κεφαλαίων):**

- `/deepseek-r1/i`
- `/deepseek-reasoner/i`
- `/deepseek-chat/i`
- `/deepseek[-/]?v4[-.]flash/i` και `/deepseek[-/]?v4[-.]pro/i` (V4 Flash / Pro, προαιρετικό επίθημα `-free` )
- `/(deepseek|zen\/deepseek)-v4/i`
- `/kimi[-/]k\d/i`
- `/qwq/i`
- `/qwen.*think/i`
- `/glm.*think/i`
- `/^mimo[-.]?v\d/i`

Η προσθήκη ενός νέου αυστηρού provider/model σημαίνει την προσθήκη σε μία από αυτές τις λίστες και τη σύνταξη μιας δοκιμής μονάδας που βεβαιώνει την επανάληψη της ένεσης. Η περιγραφή PR θα πρέπει να αναφέρει την ακριβή ανοδική συμβολοσειρά 400 που προκάλεσε την αλλαγή.

## REST API

Η κρυφή μνήμη εκθέτει δύο τελικά σημεία κάτω από `src/app/api/cache/reasoning/route.ts`. Και τα δύο απαιτούν έλεγχο ταυτότητας διαχείρισης (`isAuthenticated` από `@/shared/utils/apiAuth`).

| Μέθοδος | Τελικό σημείο                                             | Περιγραφή                                                              |
| ------- | --------------------------------------------------------- | ---------------------------------------------------------------------- |
| GET     | `/api/cache/reasoning`                                    | Στατιστικά στοιχεία + σελιδωμένες καταχωρήσεις                         |
| GET     | `/api/cache/reasoning?provider=deepseek&model=...&limit=` | Φιλτραρισμένη καταχώριση (`limit` συσφίγγεται σε `[1, 200]`)           |
| DELETE  | `/api/cache/reasoning`                                    | Διαγράψτε τα πάντα (μνήμη + DB) και επαναφέρετε τις μετρήσεις hit/miss |
| DELETE  | `/api/cache/reasoning?provider=deepseek`                  | Διαγραφή καταχωρήσεων μόνο για έναν πάροχο                             |
| DELETE  | `/api/cache/reasoning?toolCallId=call_abc`                | Διαγράψτε μια μεμονωμένη καταχώρηση                                    |

**σχήμα απόκρισης GET :**

```json
{
  "stats": {
    "memoryEntries": 12,
    "dbEntries": 47,
    "totalEntries": 47,
    "totalChars": 138291,
    "hits": 84,
    "misses": 6,
    "replays": 81,
    "replayRate": "90.0%",
    "byProvider": { "deepseek": { "entries": 32, "chars": 98412 } },
    "byModel": { "deepseek-reasoner": { "entries": 32, "chars": 98412 } },
    "oldestEntry": "2026-05-13T10:00:00.000Z",
    "newestEntry": "2026-05-13T11:42:11.000Z"
  },
  "entries": [
    {
      "toolCallId": "call_abc",
      "provider": "deepseek",
      "model": "deepseek-reasoner",
      "reasoning": "...",
      "charCount": 3128,
      "createdAt": "...",
      "expiresAt": "..."
    }
  ]
}
```

## Λειτουργικές Σημειώσεις

- **Εκκαθάριση:** `cleanupReasoningCache()` εκκαθαρίζει τις καταχωρήσεις μνήμης που έχουν λήξει και εκτελεί `DELETE FROM reasoning_cache WHERE expires_at <= unixepoch('now')`. Οι υπάλληλοι του υγειονομικού ελέγχου καλούν αυτό περιοδικά.
- **Ανάκτηση σύγκρουσης:** Μετά από επανεκκίνηση, η μνήμη είναι άδεια, αλλά το DB εξακολουθεί να διατηρεί καταχωρήσεις που δεν έχουν λήξει. Η πρώτη αναζήτηση για ένα δεδομένο `tool_call_id` είναι ένα χτύπημα DB. Οι επόμενες αναζητήσεις είναι επιτυχίες μνήμης.
- **Σημείωση αναβάθμισης:** Οι καταχωρήσεις παρέμειναν πριν από την αλλαγή του χώρου ονομάτων provider/model χρησιμοποιούν την προηγούμενη σύνοψη και δεν ταιριάζουν πλέον. παραμένουν στο SQLite μέχρι να λήξουν οι 2 ώρες TTL τους και στη συνέχεια καθαρίζονται.
- **Χωρίς συλλογισμό, χωρίς κρυφή μνήμη:** `cacheReasoningFromAssistantMessage` επιστρέφει `0` όταν το μήνυμα του βοηθού δεν έχει πεδίο `reasoning_content` / `reasoning`, επομένως οι μη σκεπτόμενες απαντήσεις δεν κοστίζουν τίποτα.
- **Το γράψιμο είναι επίσης περιφραγμένο:** Και οι δύο τοποθεσίες κλήσεων στο `chatCore.ts` (χωρίς ροή και ροή) καλούν μόνο `cacheReasoningFromAssistantMessage()` όταν `requiresReasoningReplay(provider, model)` είναι `true` — το ίδιο κατηγόρημα ελέγχει την πλευρά ανάγνωσης. Οι εγκαταστάσεις που δεν αγγίζουν ποτέ έναν πάροχο επανάληψης σταματούν να πληρώνουν για την εγγραφή, την ενημέρωση ευρετηρίου και το try/catch σε κάθε απάντηση που φέρει αιτιολογία.
- **Μη αυστηροί πάροχοι:** Όταν `requiresReasoningReplay` είναι `false` και η μορφή προορισμού είναι OpenAI, ο μεταφραστής** λωρίδες** οποιοδήποτε πεδίο `reasoning_content` από εξερχόμενα μηνύματα — OpenAI Ολοκληρώσεις συνομιλίας δεν το δέχεται.

## Muse Αδιαφανής-Συλλογισμός Ιδιοκτησία

Το Muse (`muse-code`) επιστρέφει αδιαφανή συλλογισμό συνδεδεμένο με τον καλούντα (`encrypted_content`). Η επανάληψη της αναπαραγωγής με διαφορετικό λογαριασμό ή διαπιστευτήριο που υπενθύμισε αποτυγχάνει στην ανάντη, επομένως τα εγγενή αιτήματα OAuth χρησιμοποιούν ιδιοκτησία σε επίπεδο περιόδου σύνδεσης αντί για εναλλαγή ανά αίτημα (`src/sse/services/museSessionOwnership.ts`, επιβάλλεται σε `src/sse/handlers/chat.ts`). Οι ρητά επιλεγμένες συνδέσεις κλειδιού API και οι διαμορφώσεις μόνο με κλειδί API διατηρούν την υπάρχουσα δρομολόγηση χωρίς αυτήν τη λειτουργία ιδιοκτησίας.

- Παρέχετε μια σταθερή συνεδρία ID σε κάθε στροφή: `x-omniroute-session-id`, `x-omniroute-session`, `x-session-id` ή `x-codex-session-id`; εναλλακτικά χρησιμοποιήστε `prompt_cache_key`, `session_id`, `conversation_id` ή `metadata.session_id` στο σώμα (με αυτή τη σειρά προτεραιότητας). Λείπει ή είναι κενό IDs επιστροφή 400 όταν δύο ή περισσότεροι εγγενείς λογαριασμοί OAuth είναι ενεργοί. με έναν μόνο λογαριασμό OAuth δεν υπάρχει τίποτα για εναλλαγή, επομένως ένα τέτοιο αίτημα συνεχίζει να ξεκαρφιτσώνεται η δρομολόγηση. Το εύρος περιλαμβάνει το κλειδί OmniRoute API του καλούντος ID.
- Οι νέες ανεξάρτητες περίοδοι σύνδεσης κυκλοφόρησαν σε όλους τους ενεργούς εγγενείς λογαριασμούς OAuth που επιτρέπονται από την πολιτική σύνδεσης κλειδιού API, κατά σειρά σύνδεσης ID. Το Round-robin παρακάμπτει λογαριασμούς στο cooldown σύνδεσης, με κατάσταση τερματικού (`banned`, `expired`, `credits_exhausted`) ή κλειδωμένο μοντέλο για το ζητούμενο μοντέλο. Οι αποτυχίες του Muse upstream καταγράφουν το cooldown και την κατάσταση διακοπής όπως και άλλοι πάροχοι. Μια ρητά αναγκαστική σύνδεση παρακάμπτει το round-robin για μια νέα περίοδο λειτουργίας, αλλά δεν μπορεί να παρακάμψει έναν υπάρχοντα κάτοχο.
- Μέχρι ο κάτοχος να εμφανίσει μια επιτυχημένη απόκριση, μια περίοδος σύνδεσης της οποίας ο κάτοχος δεν είναι διαθέσιμος διεκδικείται εκ νέου σε έναν υγιή λογαριασμό. Μετά την πρώτη επιτυχημένη απόκριση, η περίοδος σύνδεσης παραμένει καρφιτσωμένη σε αυτόν τον κάτοχο έως ότου παραμείνει αδρανής για 30 ημέρες (`MUSE_SESSION_IDLE_TTL_MS`).
- Κάθε στροφή συνέχειας και αποτελέσματος εργαλείου παραμένει καρφιτσωμένη στον κάτοχο της περιόδου σύνδεσης: σύνδεση, ταυτότητα λογαριασμού και δημιουργία διαπιστευτηρίων συμπερασμάτων, ελέγχονται ξανά πριν από προσπάθειες ανάντη, συμπεριλαμβανομένων των επαναλήψεων ανανέωσης διαπιστευτηρίων. Οι απαντήσεις καλούν αναφορές IDs/item και το εργαλείο Ολοκληρώσεις συνομιλίας-κλήση IDs πρέπει να έχουν καταγραφεί για αυτήν την περίοδο σύνδεσης και τη δημιουργία.
- Οι εγγραφές SQLite `key_value` στον χώρο ονομάτων `muse_session_ownership` (`src/lib/db/museSessionOwnership.ts`) εξακολουθούν να είναι ιδιοκτησία και ο δρομέας περιστροφής κατά τις επανεκκινήσεις. Κάθε απάντηση αξίωσης και προβολής ανανεώνει τη σφραγίδα δραστηριότητας της περιόδου σύνδεσης. μια περίοδος αδράνειας μεγαλύτερης διάρκειας από `MUSE_SESSION_IDLE_TTL_MS` κλαδεύεται (καρφίτσα κατόχου, σημαία σερβιρίσματος και κατακερματισμένοι κατακερματισμοί opaque/reference ), το πολύ μία φορά κάθε 10 λεπτά και σε περιορισμένες παρτίδες, επομένως μια μεταγενέστερη επανάληψη του ιστορικού της αποτυγχάνει να κλείσει ως άγνωστος κάτοχος. Οι εγγραφές περιέχουν IDs σύνδεσης και κατακερματισμούς ταυτότητας λογαριασμού, διαπιστευτήρια, αδιαφανές περιεχόμενο και αναφορές συνέχειας, όχι μυστικά ή ιστορικό συνομιλιών. Οι πελάτες πρέπει να διατηρούν και να αποστέλλουν το πλήρες ιστορικό και το αδιαφανές σκεπτικό τους.
- Η άγνωστη ή ξένη αδιαφανής συλλογιστική, ένας κάτοχος που λείπει, ένας μη διαθέσιμος λογαριασμός κατόχου ή μια αλλαγή γενιάς με καταγεγραμμένο ιστορικό αποτυγχάνει να κλείσει με μια ρητή ανακατεύθυνση μεταξύ λογαριασμών 4xx/503 — ποτέ σιωπηλή και ποτέ μη συλλογιστική.
- Ένα κλειδί ίδιου λογαριασμού που υπενθύμισε υιοθετείται μόνο όταν η περίοδος λειτουργίας δεν κατέγραψε ιστορικό με δυνατότητα επανάληψης αναπαραγωγής. Οι καταγεγραμμένες συνεδρίες συνεχίζουν να αποτυγχάνουν κλειστές έως ότου ξεκινήσουν νέες.
- Μια κενή απόκριση ανάντη (`upstream_empty_response` / `empty_response`, τίποτα δεν εκπέμπεται στον καλούντα) δοκιμάζεται ξανά το πολύ δύο φορές στον ίδιο κάτοχο, μετά από 0,5 δευτ. και μετά 1,5 δευτ. (`MUSE_EMPTY_RESPONSE_RETRY_DELAYS_MS`). Εάν όλες οι προσπάθειες είναι κενές, το αρχικό 502 επιστρέφεται χωρίς σήμανση ψύξης ή διακοπής, οπότε μια ξεφλουδισμένη απάντηση δεν κλειδώνει ποτέ τον ιδιοκτήτη.
- Όλα τα αιτήματα `muse-code` παρακάμπτουν τις αναγνώσεις και τις εγγραφές στη σημασιολογική κρυφή μνήμη, συμπεριλαμβανομένων των εγγραφών ροής, επομένως η αδιαφανής έξοδος στην κρυφή μνήμη δεν μπορεί να αποκτήσει διαφορετικό κάτοχο περιόδου λειτουργίας.

Προστατευτικά παλινδρόμησης: `tests/unit/muse-session-ownership.test.ts`, `tests/unit/muse-session-ownership-retention.test.ts`, `tests/unit/muse-empty-response-retry.test.ts` και `tests/unit/chatcore-semantic-cache.test.ts`.

## Συνέχιση μιας περικοπής ροής στον επόμενο στόχο (opt-in)

Ένας συνδυασμός δεσμεύει έναν στόχο ροής μόλις παράγει έξοδο, επομένως μια περικοπή που έρχεται αργότερα χρησιμοποιείται για να φτάσει στον πελάτη ως αποτυχία. Για συνδυασμούς που επιλέγουν, το ίδιο το σύνθετο μπορεί να συνεχίσει την απάντηση στον επόμενο στόχο του. Αυτό είναι ξεχωριστό από την κρυφή μνήμη συλλογισμού παραπάνω (ποτέ δεν γράφει σε αυτήν) και από την ανάκτηση ίδιου στόχου στο `open-sse/services/streamRecovery.ts`.

- **Καθιστώ ικανό:** η σημαία χαρακτηριστικών `COMBO_STREAM_CHECKPOINT_ENABLED` (προεπιλογή** μακριά από** ) και, στα σύνθετα** ίδιος** config, `resumeStreamFromCheckpoint: true` συν ένα μη κενό `reasoningCheckpointProviders`. Ρυθμίσεις → Οι προεπιλογές Combo δεν χορηγούν ποτέ καμία από τις δύο.
- **Εκταση:** μια ροή, αίτημα Ολοκληρώσεων συνομιλίας μίας επιλογής με ιστορικό απλού κειμένου (χωρίς εργαλεία, αποτελέσματα εργαλείου ή μέσα), χωρίς δεσμευμένη περίοδο λειτουργίας ή καρφιτσωμένο μοντέλο, διαδοχική αποστολή (χωρίς αντιστάθμιση, χωρίς προστατευμένο στόχο προτεραιότητας) και έναν μεταγενέστερο στόχο του οποίου ο πάροχος αναφέρεται. Οτιδήποτε άλλο κρατά τη σημερινή συμπεριφορά. Οι απαντήσεις, τα μηνύματα και οι εγγενείς ροές Gemini δεν συνεχίζονται.
- **Σημείο ελέγχου:** ενώ η ροή ρέει, κάθε πλήρες συμβάν προωθείται αμετάβλητο και το κείμενο και η απλή συλλογιστική του διατηρούνται στη μνήμη (το πολύ** 64 KiB** , ποτέ δεν καταχωρήθηκε). Η υπογεγραμμένη, κρυπτογραφημένη ή κρυφή αιτιολογία επισημαίνει ότι το σημείο ελέγχου είναι ημιτελές και ένα ημιτελές σημείο ελέγχου δεν προωθείται ποτέ.
- **Η περικοπή:** το πλαίσιο `stream_error` της πύλης, ένα σφάλμα μεταφοράς ή ένα σώμα που τελειώνει χωρίς τερματικό. Αυτή η αποτυχία συγκρατείται έως ότου ο συνδυασμός γνωρίζει εάν η επανάληψη λειτούργησε. Μια κλήση εργαλείου, μια άρνηση, πολλές επιλογές, ένα νόμιμο τερματικό, μια αποσύνδεση πελάτη ή οποιοδήποτε πλαίσιο που ο συνδυασμός δεν αναγνωρίζει τερματίζει την αξίωση: η ροή συνεχίζεται ανέγγιχτη.
- **Η αντικατάσταση:** μία αποστολή, στον επόμενο αναφερόμενο στόχο που παραδέχονται οι κανονικές πύλες του συνδυασμού, χρησιμοποιώντας μία θέση του προϋπολογισμού κοινής προσπάθειας και χωρίς επανάληψη συνδυασμού, οικογένειας ή μεταφοράς. Λαμβάνει το παραδοθέν κείμενο και τη συλλογιστική ως εισηγμένα μη αξιόπιστα δεδομένα σε ένα κύριο μήνυμα συστήματος (οι συμβολοσειρές σε σχήμα διαπιστευτηρίων έχουν διαγραφεί) και ένα ακριβές** άγκυρα** : τα τελευταία 64 σημεία κωδικού του παραδοθέντος κειμένου. Εάν δεν είχε παραδοθεί κείμενο, ο αντικαταστάτης απαντά απλώς από το σκεπτικό.
- **Η ραφή:** ολόκληρη η αντικατάσταση διαβάζεται πρώτα (το πολύ** 64 KiB** και** 30 δευτ** από το κόψιμο) και πρέπει να έχει γνωστό τερματικό (`stop` ή `length`), καμία κλήση εργαλείου και μία μόνο επιλογή. Όταν το κείμενο είχε παραδοθεί, οι πρώτοι χαρακτήρες του πρέπει να ισούνται ακριβώς με την άγκυρα (χωρίς κανονικοποίηση Unicode ή κενό διάστημα). η ηχώ αφαιρείται μία φορά. Στη συνέχεια, ο πελάτης λαμβάνει μόνο τις λέξεις μετά την άγκυρα, στην ταυτότητα (`id`, `model`, `created`) της ροής που διάβαζε ήδη, ένα τμήμα τερματικού, το τρέιλερ χρήσης του αντικαταστάτη εάν έστειλε ένα και ένα μεμονωμένο `[DONE]`. Το σκεπτικό του αντικαταστάτη δεν προωθείται.
- **Όταν δεν λειτουργεί:** κανένας καταχωρημένος στόχος, μια άγκυρα που λείπει, μια αποτυχημένη ή υπερμεγέθη αντικατάσταση ή ένα ημιτελές σημείο ελέγχου. Ο πελάτης διατηρεί το πρόθεμα που έχει ήδη και λαμβάνει την αρχική, ήδη απολυμανθείσα αστοχία.
- **Προβάδισμα:** Εάν η ανάκτηση του ίδιου στόχου έχει ήδη επιλύσει την αποκοπή, ο συνδυασμός δεν βλέπει καμία περικοπή και δεν κάνει τίποτα. Για μια περικοπή, ο συνδυασμός μπορεί να συνεχιστεί, η επανάληψη του συνδυασμού έχει προτεραιότητα έναντι της συνέχειας στη μέση ροής του ίδιου στόχου (`STREAM_RECOVERY_MIDSTREAM_ENABLED`): ο συνδυασμός επισημαίνει την αποστολή με ένα εσωτερικό πεδίο σώματος που αφαιρείται πριν από το αίτημα ανάντη και ο χειριστής ανοδικής ροής παραλείπει αυτή τη συνέχεια (μια επανάληψη πριν από οποιαδήποτε έξοδο δεν επηρεαστεί).
- **Λογιστική:** κάθε πραγματική προσπάθεια, συμπεριλαμβανομένης μιας αντικατάστασης που δεν αποφέρει τίποτα για τον πελάτη, αποστέλλεται μέσω της κανονικής διαδρομής ενός μοντέλου και καταγράφεται ως αίτημα συνδυασμού.

Φρουρός παλινδρόμησης: `tests/unit/combo-stream-checkpoint.test.ts`.

## Δείτε επίσης

- Αυτόματοι διακόπτες [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) —, cooldowns, κλειδώματα μοντέλων
- [TROUBLESHOOTING.md](../guides/TROUBLESHOOTING.md) — διάγνωση upstream 400s
- Πηγή: `src/lib/db/reasoningCache.ts`, `open-sse/services/reasoningCache.ts`, `open-sse/translator/index.ts`
- Μετανάστευση: `src/lib/db/migrations/033_create_reasoning_cache.sql`
- API διαδρομή: `src/app/api/cache/reasoning/route.ts`
- Αρχικό τεύχος: #1628
