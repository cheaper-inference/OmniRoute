# Skills Framework (Ελληνικά)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Πηγή της αλήθειας:** `src/lib/skills/` και `src/app/api/skills/`

OmniRoute εκθέτει ένα επεκτάσιμο πλαίσιο Δεξιοτήτων που επιτρέπει σε μοντέλα γλώσσας (και χειριστές) να συνθέτουν επαναχρησιμοποιήσιμες δυνατότητες — από αναγνώσεις συστήματος αρχείων και αιτήματα HTTP σε εκτέλεση κώδικα σε περιβάλλον δοκιμών και δεξιότητες επιμελημένης αγοράς.

Μια ικανότητα είναι μια εκδοτική, καθορισμένη από σχήμα μονάδα εργασίας. OmniRoute μπορεί να εισάγει δεξιότητες ως ορισμούς εργαλείων σε εξερχόμενα αιτήματα, να υποκλέψει κλήσεις εργαλείων που επιστρέφουν από το μοντέλο, να εκτελέσει τον χειριστή αντιστοίχισης και, σε αιτήματα μη ροής με ενεργοποιημένο τον βρόχο εργαλείων που ανήκει στον διακομιστή, να τροφοδοτήσει το αποτέλεσμα πίσω στο [μοντέλο](#streaming-and-the-server-owned-tool-loop), ώστε η συνομιλία να συνεχιστεί (βλ. Το μοντέλο δεν βλέπει ποτέ την υλοποίηση — μόνο τη διεπαφή εργαλείου.

---

## Agent Skills vs Omni Skills

OmniRoute έχει δύο διαφορετικά αλλά συμπληρωματικά συστήματα δεξιοτήτων:

| Διάσταση                    | **Omni Skills** (αυτό το έγγραφο)                                           | **Δεξιότητες πράκτορα**                                                               |
| :-------------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| Σκοπός                      | LLM tool injection + sandboxed execution                                    | Κατάλογος SKILL.md για εξωτερικούς παράγοντες προς ανακάλυψη και κατανάλωση           |
| Πηγή αλήθειας               | αγορά `src/lib/skills/` +                                                   | Κατάλογος `src/lib/agentSkills/` + `skills/`                                          |
| Λειτουργία χρόνου εκτέλεσης | Έγχυση σε εξερχόμενα αιτήματα, που εκτελούνται σε συμβάντα κλήσης εργαλείων | Στατικός κατάλογος επισήμανσης τερματικά σημεία ανακάλυψης + REST/MCP/A2A             |
| Ποιος το χρησιμοποιεί       | Το ίδιο το OmniRoute (σύνθετη δρομολόγηση, εισερχόμενες κλήσεις LLM )       | Εξωτερικοί πράκτορες, πελάτες MCP, ενορχηστρωτές A2A                                  |
| Κόμης                       | Μεταβλητή (με γνώμονα την αγορά)                                            | 45 καταχωρήσεις καταλόγου (23 API + 21 CLI + 1 διαμόρφωση)                            |
| Σχήμα και διάταξις βιβλίου  | `SkillDefinition` με εργαλείο χειριστή + σχήματος                           | `SKILL.md` frontmatter + markdown body                                                |
| Ανακάλυψη                   | `/api/skills/*` REST + `omniroute_skills_*` MCP                             | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**Omni Skills** είναι η μηχανή εκτέλεσης — που ορίζουν τι μπορεί να κάνει OmniRoute όταν ένα LLM καλεί ένα εργαλείο.

**Δεξιότητες πράκτορα** είναι ο κατάλογος τεκμηρίωσης — που εξηγούν σε εξωτερικούς πράκτορες _πώς να χρησιμοποιούν_ τα REST API και CLI του OmniRoute, με δομημένα αρχεία SKILL.md που μπορούν να τροφοδοτηθούν απευθείας σε προτροπές πρακτόρων.

Για τον κατάλογο Agent Skills, τη γεννήτρια, τα εργαλεία MCP και την ικανότητα A2A, ανατρέξτε [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Έννοιες

### Πηγές δεξιοτήτων

Τρεις πηγές δεξιοτήτων συνυπάρχουν στο ίδιο μητρώο:

1. **Ενσωματωμένες δεξιότητες** (`src/lib/skills/builtins.ts`) — αποστέλλεται με OmniRoute. Καλύψτε τις κοινές περιπτώσεις:
   - `file_read`, `file_write` — χώρο εργασίας sandbox ανά κλειδί API κάτω από `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — εξερχόμενο HTTP μέσω `safeOutboundFetch` με `guard: "public-only"`
   - `web_search` — συνδεόμενος πάροχος αναζήτησης με προσωρινή αποθήκευση (`executeWebSearch`)
   - `eval_code` — Docker-sandboxed `node` ή `python` εκτέλεση
   - Εντολή κελύφους `execute_command` — Docker-sandbox
2. **SkillsMP** (το OmniRoute Marketplace) — ελήφθη από `https://skillsmp.com/api/v1/skills/search`. Απαιτεί `skillsmpApiKey` στις Ρυθμίσεις.
3. **SkillsSH** (κατάλογος κοινότητας `skills.sh` ) — ελήφθη από `https://skills.sh/api/search`. Δεν απαιτείται εξουσιοδότηση. SKILL.md περιεχόμενο που προέρχεται από GitHub ακατέργαστο.

Ένας μεμονωμένος "ενεργός πάροχος" ελέγχει ποιος κατάλογος εγκαθιστά τον πίνακα εργαλείων από (`src/lib/skills/providerSettings.ts`). Εναλλάξτε το από κάτω** Ρυθμίσεις → Μνήμη & Δεξιότητες** . Προεπιλογή: `skillsmp`.

### Ταυτότητα δεξιοτήτων

Οι δεξιότητες πληκτρολογούνται από το `name@version` στο μητρώο της μνήμης (`src/lib/skills/registry.ts`). Η έκδοση πρέπει να είναι semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` κατανοεί `^`, `~`, `>`, `>=`, `<`, `<=`, `==` και περιορισμούς ακριβούς αντιστοίχισης.

### Λειτουργία δεξιοτήτων

Κάθε δεξιότητα έχει μια λειτουργία χρόνου εκτέλεσης που ελέγχει πότε γίνεται έγχυση:

| Τρόπος | Συμπεριφορά                                                                                                   |
| ------ | ------------------------------------------------------------------------------------------------------------- |
| `on`   | Πάντα με ένεση ως ορισμός εργαλείου                                                                           |
| `off`  | Ποτέ με ένεση, ποτέ εκτελέσιμο                                                                                |
| `auto` | Βαθμολογήθηκε έναντι του εισερχόμενου αιτήματος. εγχύεται μόνο εάν σκοράρει ≥ `AUTO_MIN_SCORE` (προεπιλογή 3) |

`auto` είναι η προεπιλογή για δεξιότητες που έχουν εγκατασταθεί στο marketplace. `enabled=true` και `mode="off"` μαζί σημαίνουν "εγγεγραμμένο αλλά ανενεργό" — η εναλλαγή `enabled` μέσω της στήλης παλαιού τύπου προσκρούει επίσης `mode`, ώστε οι παλαιότερες διαδρομές κωδικού να παραμένουν συνεπείς (`src/app/api/skills/[id]/route.ts`).

Οι δεξιότητες εισάγονται μόνο σε αιτήματα που OmniRoute εκτελεί χωρίς ροή, επομένως ένα αίτημα με `"stream": true` κανονικά δεν λαμβάνει κανένα, ανεξάρτητα από τη λειτουργία. Ανατρέξτε [στη Ροή και τον βρόχο εργαλείων που ανήκουν στον διακομιστή](#streaming-and-the-server-owned-tool-loop).

### Κατάσταση (εκτελέσεις)

Οι εκτελέσεις δεξιοτήτων παρακολουθούνται στον πίνακα `skill_executions` με τις ακόλουθες καταστάσεις (`src/lib/skills/types.ts`):

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Registry Cache

`SkillRegistry` είναι ένα singleton με κρυφή μνήμη TTL 60 δευτερολέπτων (`registry.ts:14`). `loadFromDatabase()` είναι ανίκανο και αποκλείει τις ταυτόχρονες κλήσεις μέσω `pendingLoad`. Οποιαδήποτε εγγραφή (`register`/`unregister`/`unregisterById`) ακυρώνει την κρυφή μνήμη. Αναζητήστε εκδόσεις μέσω `getSkillVersions(name)` και `resolveVersion(name, constraint)`.

### Έγχυση με επίγνωση του παρόχου

`injectSkills()` στο `src/lib/skills/injection.ts` είναι το σημείο εισόδου που μετατρέπει τις καταχωρημένες δεξιότητες σε ορισμούς εργαλείων για συγκεκριμένους παρόχους:

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Το όνομα του εργαλείου κωδικοποιείται ως `name@version`, ώστε ο χειριστής να μπορεί να επιλέξει τη σωστή έκδοση όταν το μοντέλο την καλέσει ξανά.

### σκοράρισμα AUTO

Όταν `mode="auto"`, κάθε υποψήφια ικανότητα βαθμολογείται στο πλαίσιο του αιτήματος (`scoreAutoSkill()` σε `injection.ts`):

| Σύνθημα                                                            | Πόντοι          |
| ------------------------------------------------------------------ | --------------- |
| Το όνομα δεξιότητας εμφανίζεται αυτολεξεί στο πλαίσιο              | +6              |
| Κάθε διακριτικό ονόματος ταιριάζει με ένα διακριτικό περιβάλλοντος | +2              |
| Κάθε υποσυμβολοσειρά ετικέτας ταιριάζει με το περιβάλλον           | +3              |
| Κάθε διακριτικό περιγραφής ταιριάζει με το περιβάλλον              | +1              |
| Ο λόγος φόντου ταιριάζει με ένα διακριτικό ονόματος                | + 2 ανά κουπόνι |
| Ο λόγος παρασκηνίου αντιστοιχεί σε μια ετικέτα                     | + 2 ανά κουπόνι |
| Υπόδειξη παρόχου στις ετικέτες αντιστοιχεί στον πάροχο αιτημάτων   | +2 / −2         |

Οι κορυφαίες δεξιότητες `AUTO_MAX_SKILLS = 5` με `score >= AUTO_MIN_SCORE = 3` γίνονται με ένεση. Οι δεσμοί σπάνε με `installCount` (dec) και μετά αλφαβητικό όνομα (`injection.ts:225-235`).

### Παρακολούθηση κλήσης εργαλείου

`handleToolCallExecution()` στο `src/lib/skills/interception.ts` καλείται από τον χειριστή συνομιλίας αφού το upstream επιστρέψει μια απόκριση κλήσης εργαλείου:

1. `extractToolCalls()` διαβάζει σχήματα ειδικά για τον πάροχο (OpenAI `tool_calls` / Απαντήσεις `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Τα ενσωματωμένα ψευδώνυμα εργαλείου (π.χ. `omniroute_web_search` → `web_search`) επιλύονται πρώτα. Οι ενσωματωμένοι χειριστές λειτουργούν ενσωματωμένα.
3. Οτιδήποτε άλλο περνάει μέσω `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Τα αποτελέσματα ενώνονται ξανά στην απάντηση: ένας πίνακας `tool_results` στις Ολοκληρώσεις συνομιλίας, στοιχεία `function_call_output` στις Απαντήσεις API και μπλοκ απλού κειμένου βοηθού στα μηνύματα Anthropic, επειδή Anthropic δέχεται αποκλεισμούς `tool_result` μόνο σε μηνύματα χρήστη. Η εξαίρεση είναι `omniroute_web_search`, το οποίο γίνεται ένα ζεύγος `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` στο πλαίσιο εκτέλεσης μπορεί να οριστεί σε `false` για να επιτρέπεται μόνο η ενσωματωμένη παρακολούθηση (χρησιμοποιείται από διαδρομές αιτημάτων που απενεργοποιούν ρητά τους χειριστές που ορίζονται από το χρήστη).

### Η ροή και ο βρόχος εργαλείων που ανήκουν στον διακομιστή

Οι δεξιότητες και τα ενσωματωμένα εργαλεία μνήμης εισάγονται μόνο σε αιτήματα που OmniRoute εκτελεί χωρίς ροή (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute παρεμποδίζει τις κλήσεις εργαλείων μόνο στη διαδρομή μη ροής και ένας πελάτης ροής εκτελεί μόνος του τα εργαλεία του, επομένως ένα αίτημα με `"stream": true` δεν λαμβάνει εργαλεία εισαγωγής και δεν του παραδίδεται ποτέ ένα εργαλείο που δεν έχει δηλώσει. Η εξαίρεση είναι ένας πελάτης API Responses ροής ή ένας πελάτης Claude που δρομολογείται στο Cursor, που δηλώνει ότι ένα εργαλείο `web_search` αντικαθιστά OmniRoute με το δικό του εναλλακτικό: OmniRoute εκτελεί που ζητά μη ροή και αναπαράγει την τελική απάντηση ως SSE (`open-sse/handlers/chatCore.ts`), επομένως ακολουθεί τους παρακάτω κανόνες μη ροής. Ένας πράκτορας ροής που χρειάζεται δεξιότητες ή μνήμη μπορεί να τα καλέσει μέσω MCP, με τα εργαλεία `omniroute_skills_*` (βλ. [MCP Tools](#mcp-tools) ) και τα εργαλεία `omniroute_memory_*`.

Σε ένα αίτημα μη ροής, αυτό που συμβαίνει αφού το μοντέλο καλέσει μια ικανότητα με ένεση εξαρτάται από τη σημαία χαρακτηριστικών `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), η οποία είναι απενεργοποιημένη από προεπιλογή:

- **Επισήμανση (προεπιλογή).** OmniRoute εκτελεί το skill και προσθέτει το αποτέλεσμα στην απόκριση, όπως περιγράφεται στο [Tool Call Interception](#tool-call-interception), αλλά δεν καλεί ξανά το μοντέλο, επομένως το μοντέλο δεν βλέπει ποτέ το αποτέλεσμα. Στις Ολοκληρώσεις συνομιλίας η απόκριση εξακολουθεί να τελειώνει με την κλήση εργαλείου του μοντέλου (`finish_reason: "tool_calls"`) και μεταφέρει την έξοδο σε `tool_results`. Για να συνεχίσει, ο πελάτης πρέπει να στείλει ο ίδιος το αποτέλεσμα.
- **Σημαία αναμμένη.** Για Ολοκληρώσεις συνομιλίας (`/v1/chat/completions`) και μηνύματα Anthropic (`/v1/messages`), OmniRoute στέλνει τα αποτελέσματα δεξιοτήτων πίσω στο μοντέλο και επιστρέφει την επόμενη απάντηση του μοντέλου (`src/lib/skills/serverOwnedToolLoop.ts`). Πραγματοποιεί το πολύ 3 επακόλουθες κλήσεις (`MAX_FOLLOW_UPS`) εντός προϋπολογισμού 120 δευτερολέπτων (`LOOP_BUDGET_MS`). Ο βρόχος σταματά νωρίς και η απόκριση μεταφέρει τα αποτελέσματα δεξιοτήτων που έχουν συγκεντρωθεί μέχρι τώρα, όταν το μοντέλο καλεί επίσης ένα εργαλείο που δήλωσε ο πελάτης, όταν η έξοδος του εργαλείου φτάσει στο όριο μεγέθους ή όταν εξαντληθεί ο αριθμός παρακολούθησης ή ο προϋπολογισμός χρόνου.

Ο βρόχος τρέχει μόνο για αυτά τα δύο APIs. Δεν εκτελείται ποτέ για αιτήματα ροής ή για τις Απαντήσεις API (`/v1/responses`), ό,τι κι αν λέει η σημαία (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Η εκτέλεση του σε αιτήματα ροής παρακολουθείται στο [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Απομονωμένο περιβάλλον Docker

Οι διαδρομές κώδικα που δεν είναι ενσωματωμένες (`eval_code`, `execute_command`) εκτελούνται μέσα στο Docker μέσω του `SandboxRunner` (`src/lib/skills/sandbox.ts`). Κάθε container εκκινείται με:

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (όταν readOnly=true)
```

Προεπιλογές (`SandboxRunner.DEFAULT_CONFIG`):

| Πεδίο            | Προεπιλογή      | Σημειώσεις                                                                   |
| ---------------- | --------------- | ---------------------------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | Διαιρείται με το 1000 πριν μεταβιβαστεί στο `--cpus`                         |
| `memoryLimit`    | 256 MB          | Αυστηρό όριο                                                                 |
| `timeout`        | 30000 ms        | Ομαλός τερματισμός μέσω `SIGTERM` + `docker kill`                            |
| `networkEnabled` | `false`         | Μετατρέπεται σε `--network none`                                             |
| `readOnly`       | `true`          | Το ριζικό FS είναι μόνο για ανάγνωση· τα `/tmp` και `/workspace` είναι tmpfs |

Τα `SandboxRunner.kill(id)` και `killAll()` εκτίθενται για τερματισμό λειτουργίας· τα εκτελούμενα container παρακολουθούνται στο `runningContainers: Map<string, ChildProcess>`.

### Μεταβλητές περιβάλλοντος του απομονωμένου περιβάλλοντος

Ρυθμίζονται μέσω του `process.env` στο `src/lib/skills/builtins.ts`:

| Μεταβλητή περιβάλλοντος           | Προεπιλογή       | Σκοπός                                                                                                     |
| --------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | Όριο για τα `file_read` και `file_write`                                                                   |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | Όριο για το σώμα απόκρισης του `http_request`                                                              |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | Όριο για τα stdout/stderr που επιστρέφονται στον καλούντα                                                  |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | Προεπιλεγμένο χρονικό όριο για εντολές στο απομονωμένο περιβάλλον· μέγιστο 60 s                            |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | Κεντρικός διακόπτης για εξερχόμενη κίνηση. Ορίστε `1` ή `true` για να επιτρέπεται η ενεργοποίηση ανά κλήση |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (δείτε παρακάτω) | Λίστα επιτρεπόμενων εικόνων Docker, διαχωρισμένων με κόμματα                                               |

Προεπιλεγμένες επιτρεπόμενες εικόνες: `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Τυχόν προσθήκες μέσω του `SKILLS_ALLOWED_SANDBOX_IMAGES` συγχωνεύονται με τις προεπιλογές· οι άγνωστες εικόνες απορρίπτονται από το `normalizeImage()`.

> Σημείωση: δεν υπάρχει ξεχωριστή μεταβλητή περιβάλλοντος `SKILLS_EXECUTION_TIMEOUT_MS`. Το χρονικό όριο του χειριστή εκτός απομονωμένου περιβάλλοντος είναι κωδικοποιημένο σταθερά στα 30 s στο `SkillExecutor` (`executor.ts:13`), αλλά μπορεί να παρακαμφθεί κατά την εκτέλεση μέσω του `skillExecutor.setTimeout(ms)`.

### Απομόνωση χώρου εργασίας

Τα `file_read` και `file_write` επιλύουν κάθε διαδρομή σε σχέση με έναν χώρο εργασίας ανά κλειδί API στη θέση `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. Η διάσχιση διαδρομής (`..`) και τα απαγορευμένα τμήματα (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) απορρίπτονται πριν από οποιαδήποτε είσοδο/έξοδο στον δίσκο.

### Ενίσχυση ασφάλειας HTTP

`http_request` (`builtins.ts:257`):

- Λίστα επιτρεπόμενων μεθόδων: `GET, HEAD, POST, PUT, PATCH, DELETE`
- Αποκλεισμένες εξερχόμενες κεφαλίδες: `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Οι ανακατευθύνσεις είναι απενεργοποιημένες (`allowRedirect: false`)
- Δρομολογείται μέσω του `safeOutboundFetch` με `guard: "public-only"` (οι ιδιωτικές περιοχές διευθύνσεων και οι περιοχές loopback αποκλείονται)
- Η απόκριση περικόπτεται στο `SKILLS_MAX_HTTP_RESPONSE_BYTES`· ο client βλέπει `truncated: true`

---

## Αποθήκευση

Το σχήμα βρίσκεται σε δύο μεταναστεύσεις:

- `src/lib/db/migrations/016_create_skills.sql` — βασικοί πίνακες `skills` και `skill_executions`, με ευρετήρια στα `(api_key_id, name)` και `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — προσθέτει τα `mode`, `source_provider`, `tags` (JSON), `install_count` στον πίνακα `skills`.

Το `skill_executions.status` περιορίζεται σε επίπεδο βάσης δεδομένων: `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Όλα τα τελικά σημεία βρίσκονται κάτω από `src/app/api/skills/`. Απαιτούνται τελικά σημεία διαχείρισης (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`).** διαχείριση αυθ** μέσω `requireManagementAuth()`. Οι ροές marketplace/install χρησιμοποιούν το ελαφρύτερο `isAuthenticated()` (πλήκτρο συνεδρίας ή API ).

| Τελικό σημείο | Μέθοδος | Σκοπός |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Καταγράψτε τις καταχωρημένες δεξιότητες. Υποστηρίζει `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, σελιδοποίηση |
| `/api/skills/[id]` | PUT | Ενημέρωση `enabled` ή `mode` |
| `/api/skills/[id]` | DELETE | Κατάργηση εγγραφής με αναγνωριστικό |
| `/api/skills/install` | POST | Εγκαταστήστε μια προσαρμοσμένη ικανότητα (σχήμα κώδικα χειριστή + ) |
| `/api/skills/marketplace` | GET | Αναζήτηση στον κατάλογο SkillsMP (επιστρέφει δημοφιλείς προεπιλογές όταν `q` είναι κενό) |
| `/api/skills/marketplace/install` | POST | Εγκαταστήστε μια δεξιότητα SkillsMP (απαιτείται ενεργός πάροχος = `skillsmp`) |
| `/api/skills/skillssh` | GET | Αναζήτηση στον κατάλογο skills.sh (`?q=&limit=`, περιορισμένος στα 100) |
| `/api/skills/skillssh/install` | POST | Εγκαταστήστε μια δεξιότητα skills.sh (απαιτείται ενεργός πάροχος = `skillssh`) |
| `/api/skills/executions` | GET | Σελιδωτό ιστορικό εκτέλεσης (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Εκτελέστε μια εγγεγραμμένη ικανότητα ad-hoc |

Το τελικό σημείο `POST /api/skills/executions` επιστρέφει HTTP `503` με `{ error: "Skills execution is disabled..." }` όταν `settings.skillsEnabled === false` (`executor.ts:42-45`). Οι χειριστές μπορούν να γυρίσουν τον κύριο διακόπτη από** Ρυθμίσεις → AI** .

### Παράδειγμα: εγκαταστήστε μια προσαρμοσμένη ικανότητα

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

Η χορδή `handlerCode` είναι α** αναζήτηση ονόματος χειριστή** — μη εκτελέσιμος κώδικας. Ο εκτελεστής το αντιστοιχίζει μέσω `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Αντίθετα, οι εγκαταστάσεις του Marketplace αποθηκεύουν το κείμενο `SKILL.md` σε αυτό το πεδίο: όταν το μοντέλο καλεί ένα τέτοιο εργαλείο, OmniRoute επιστρέφει αυτό το κείμενο ως αποτέλεσμα του εργαλείου, έως και 32.000 χαρακτήρες και με μια ειδοποίηση πότε περικόπηκε. Η αυθαίρετη πηγή που παρέχεται από τον χρήστη δεν αξιολογείται και δεν εκτελείται κώδικας από μια αγορά.

---

## Εργαλεία MCP

Τέσσερα εργαλεία MCP περιβάλλουν την επιφάνεια δεξιοτήτων (`open-sse/mcp-server/tools/skillTools.ts`). Καταχωρίζονται αυτόματα κατά την εκκίνηση του διακομιστή MCP.

| Εργαλείο                      | Περιγραφή                                                                  |
| ----------------------------- | -------------------------------------------------------------------------- |
| `omniroute_skills_list`       | Παραθέτει δεξιότητες, με προαιρετικά φίλτρα: `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Ενεργοποιεί/απενεργοποιεί μια δεξιότητα μέσω `skillId`                     |
| `omniroute_skills_execute`    | Εκτελεί μια δεξιότητα με ωφέλιμο φορτίο εισόδου                            |
| `omniroute_skills_executions` | Πρόσφατο ιστορικό εκτελέσεων (προεπιλογή 50, μέγιστο 100)                  |

Δείτε το [MCP-SERVER.md](./MCP-SERVER.md) για τη ρύθμιση μεταφοράς και τις αναθέσεις εύρους.

---

## Προσθήκη νέας ενσωματωμένης ικανότητας

1. **Ορίστε τον χειριστή** σε `src/lib/skills/builtins.ts`. Υπογραφή: `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Διαδρομή κώδικα σε περιβάλλον δοκιμών;** Καλέστε `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Χρησιμοποιήστε `normalizeImage()` ενάντια στη λίστα επιτρεπόμενων.
3. **Διαδρομή συστήματος αρχείων;** Πάντα να περνάτε από `resolveWorkspacePath(input, context)` πριν αγγίξετε το δίσκο.
4. **Κλήση δικτύου;** Χρησιμοποιήστε `safeOutboundFetch` με `guard: "public-only"`; απολυμάνετε τις κεφαλίδες μέσω `sanitizeHeaders()`.
5. **Μητρώο** προσθέτοντας την καταχώρηση στο `builtinSkills`.
6. **Ενσωματωμένα ψευδώνυμα εργαλείων με σύρμα** (προαιρετικό) σε `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) εάν το ανοδικό μοντέλο εκπέμπει διαφορετικό όνομα.
7. **Δοκιμές** σε `src/lib/skills/__tests__/` (Vitest).

---

## Προσθήκη μιας προσαρμοσμένης (μη ενσωματωμένης) δεξιότητας

1. Καταχωρίστε τον χειριστή κατά την εκκίνηση της διεργασίας:
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Εισαγάγετε τη δεξιότητα μέσω `POST /api/skills/install` (το πεδίο `handlerCode` πρέπει να αντιστοιχεί στο όνομα του καταχωρισμένου χειριστή).
3. Αλλάξτε το `mode` σε `on` ή `auto` μέσω `PUT /api/skills/[id]`.

---

## Συμβουλές λειτουργίας

- **Κεντρικός διακόπτης:** το `settings.skillsEnabled = false` αποκλείει κάθε εκτέλεση και επιστρέφει HTTP `503` στο `/api/skills/executions`. Το μητρώο συνεχίζει να φορτώνεται.
- **Περιορισμός εξερχόμενης κίνησης:** διατηρήστε το `SKILLS_SANDBOX_NETWORK_ENABLED` μη ορισμένο (προεπιλογή) για πλήρως απομονωμένο sandbox χωρίς πρόσβαση σε δίκτυο. Το `networkEnabled: true` ανά κλήση εξακολουθεί να απαιτεί την κεντρική πύλη.
- **Επιτρέψτε συγκεκριμένες εικόνες:** ορίστε `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` για να επεκτείνετε τη λίστα επιτρεπόμενων.
- **Έλεγχος εκτελέσεων:** τόσο το `/dashboard/skills/executions` όσο και το `omniroute_skills_executions` υποβάλλουν ερωτήματα στο `skill_executions`. Οι επιτυχείς εκτελέσεις περιλαμβάνουν `durationMs`· οι αποτυχίες περιλαμβάνουν `errorMessage`.
- **Ακύρωση κρυφής μνήμης:** καλέστε `skillRegistry.invalidateCache()` μετά από χειροκίνητες αλλαγές στη βάση δεδομένων· διαφορετικά, περιμένετε 60 s.
- **Ανώνυμος χώρος εργασίας:** όταν το `apiKeyId` είναι κενό, όλες οι κλήσεις κατακερματίζονται στον ίδιο χώρο εργασίας `"anonymous"` — ο κώδικας που λαμβάνει υπόψη την κοινή χρήση πρέπει πάντα να διαβιβάζει ένα πραγματικό κλειδί.

---

## Κύκλος ζωής εκτέλεσης (v3.8.16 +)

Το `SkillExecutor` (`src/lib/skills/executor.ts`) είναι α** μοναδικό χαρτί** που διαχειρίζεται κάθε επίκληση δεξιοτήτων. Η κατανόηση του κύκλου ζωής του είναι κρίσιμη για τον εντοπισμό σφαλμάτων χρονικών ορίων, των επαναλήψεων και της κατάστασης εκτέλεσης.

### Ο κύκλος ζωής 5 σταδίων

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Προεπιλεγμένη διαμόρφωση

| Σύνθεση   | Αθέτηση                | Με δυνατότητα διαμόρφωσης μέσω |
| --------- | ---------------------- | ------------------------------ |
| `timeout` | `30000` (δεκαετίες 30) | `skillExecutor.setTimeout(ms)` |

> **Σπουδαίος** : Ο εκτελεστής είναι ένα μονότονο — που καλεί `setTimeout()` επηρεάζει όλες τις επόμενες κλήσεις παγκοσμίως. Τα χρονικά όρια ανά δεξιότητα δεν υποστηρίζονται αυτήν τη στιγμή. εάν χρειάζεστε διαφορετικά χρονικά όρια ανά δεξιότητα, υποβάλετε ξεχωριστές διεργασίες ή διαχωρίστε τον εκτελεστή.

### Τιμές κατάστασης

Από `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Σημείωμα** : Η κατάσταση `TIMEOUT` ορίζεται στο enum αλλά είναι** στην πραγματικότητα δεν είναι γραμμένο στο DB** από την τρέχουσα υλοποίηση του εκτελεστή — το χρονικό όριο εμφανίζεται ως `ERROR` με το μήνυμα `"Skill execution timed out"`. Το status enum είναι δεσμευμένο για μελλοντική χρήση.

### Επιθεώρηση εκτελέσεων

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Δοκιμάστε ξανά τη συμπεριφορά

Ο εκτελεστής δεν επιχειρεί ξανά. Η μέθοδος `execute()` του κάνει μια μόνο προσπάθεια. `maxRetries` εξακολουθεί να είναι ένα πεδίο της διαμόρφωσης δεξιοτήτων (`SkillConfigSchema` στο `src/lib/skills/schemas.ts`, προεπιλεγμένο `3`), αλλά ο εκτελεστής δεν το διαβάζει.

Προς το παρόν, οι επαναλήψεις πρέπει να υλοποιηθούν μέσα στον ίδιο τον χειριστή δεξιοτήτων. Οι ενσωματωμένες δεξιότητες καταγράφονται έναντι του εκτελεστή (π.χ. `registerBuiltinSkills(executor)`). όποιος χειριστής καταχωρείτε μπορεί να τυλίξει τον δικό του βρόχο επανάληψης:

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## Το SkillMode Αναλυτικά

Το enum `SkillMode` (`src/lib/skills/types.ts`) ελέγχει **πότε και πώς** καλούνται οι δεξιότητες:

```ts
enum SkillMode {
  AUTO = "auto", // Το LLM αποφασίζει πότε θα καλέσει τη δεξιότητα
  MANUAL = "manual", // Καλείται μόνο κατόπιν ρητού αιτήματος του χρήστη
  HYBRID = "hybrid", // Βαθμολόγηση AUTO + χειροκίνητη παράκαμψη
}
```

> **Σημείωση**: Η βάση κώδικα ορίζει το `SkillMode` (AUTO/MANUAL/HYBRID), ενώ το πεδίο `Skill.mode` χρησιμοποιεί διαφορετική μορφή (`"on" | "off" | "auto"`). Σχετίζονται, αλλά δεν είναι πανομοιότυπα — το `SkillMode` αφορά την πολιτική εκτέλεσης, ενώ το `Skill.mode` αφορά την ενεργοποίηση κάθε επιμέρους δεξιότητας.

### Πότε να Χρησιμοποιείτε Κάθε Λειτουργία

| Λειτουργία | Συμπεριφορά του LLM                                                                               | Περίπτωση χρήσης                                              |
| ---------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `AUTO`     | Το LLM μπορεί να καλέσει τη δεξιότητα όταν το κρίνει απαραίτητο                                   | Δεξιότητες γενικού σκοπού (ανάγνωση αρχείων, αιτήματα HTTP)   |
| `MANUAL`   | Το LLM δεν μπορεί να καλέσει τη δεξιότητα· καλείται μόνο μέσω ρητής κλήσης του API `executeSkill` | Ευαίσθητες λειτουργίες (εγγραφές σε βάση δεδομένων, πληρωμές) |
| `HYBRID`   | Το LLM μπορεί να προτείνει τη δεξιότητα· ο χρήστης πρέπει να την επιβεβαιώσει                     | Δεξιότητες που έχουν παρενέργειες αλλά δεν είναι επικίνδυνες  |

### Βαθμολόγηση AUTO

Όταν είναι ενεργή η λειτουργία `AUTO`, κάθε υποψήφια δεξιότητα βαθμολογείται με βάση το
πλαίσιο του αιτήματος από τη `scoreAutoSkill()` στο `src/lib/skills/injection.ts` — ένα προσθετικό
σύστημα ακέραιων βαθμών (αντιστοίχιση ονόματος δεξιότητας, επικάλυψη διακριτικών ονόματος/ετικετών/περιγραφής,
ενδείξεις λόγου παρασκηνίου, μπόνους/ποινή ένδειξης παρόχου). Οι κορυφαίες
`AUTO_MAX_SKILLS = 5` δεξιότητες με `score >= AUTO_MIN_SCORE = 3` εισάγονται ως
εργαλεία που μπορούν να κληθούν, ενώ οι ισοβαθμίες επιλύονται πρώτα βάσει `installCount` και έπειτα βάσει ονόματος. Δείτε τον πλήρη πίνακα βαθμών
στην ενότητα [**Δημιουργία Σχήματος Εργαλείων → Βαθμολόγηση AUTO**](#auto-scoring) νωρίτερα σε αυτό το
έγγραφο· δεν υπάρχει κατώφλι τύπου `0.6` με κινητή υποδιαστολή ούτε βαθμολόγηση στο `registry.ts`.

---

## Ενσωματωμένος Κατάλογος Δεξιοτήτων

OmniRoute αποστέλλεται με ένα επιμελημένο σύνολο ενσωματωμένων δεξιοτήτων (`src/lib/skills/builtins.ts`). Τα πιο συνηθισμένα:

### Άλλες ενσωματωμένες κατηγορίες

| Κατηγορία            | Δεξιότητες                                             | Τρόπος |
| -------------------- | ------------------------------------------------------ | ------ |
| Αρχείο I/O           | `file_read`, `file_write`                              | AUTO   |
| HTTP                 | `http_request`                                         | AUTO   |
| Ερευνα               | `web_search`                                           | AUTO   |
| Εκτελεστικός Κώδικας | `eval_code` (sandboxed JavaScript/Python)              | HYBRID |
| Σύστημα              | `execute_command` (εκτέλεση CLI σε περιβάλλον δοκιμών) | MANUAL |

### Προσθήκη προσαρμοσμένης ικανότητας

Δείτε το [Plugin SDK & Skills Integration](./PLUGIN_SDK.md) για τον τρόπο προσθήκης μιας προσαρμοσμένης ικανότητας μέσω του συστήματος προσθηκών.

---

## Δείτε επίσης

- [MCP-SERVER.md](./MCP-SERVER.md) — καταχώριση εργαλείων MCP και τρόποι μεταφοράς
- [A2A-SERVER.md](./A2A-SERVER.md) — κύκλος ζωής εργασιών A2A και δρομολόγηση δεξιοτήτων
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — εισαγωγή για τους χρήστες
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — διοχέτευση αιτημάτων και χάρτης στοιχείων
- Πηγαίος κώδικας: `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Δοκιμές: `src/lib/skills/__tests__/integration.test.ts`
