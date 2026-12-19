# RTK Compression (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇫🇷 [fr](../../../fr/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

Compresia RTK este motorul OmniRoute de compresie adaptată comenzilor pentru ieșirea terminalului și a instrumentelor. Este
concepută pentru sesiuni cu agenți de programare, în care cea mai mare parte a creșterii contextului provine din jurnalele testelor, ieșirea proceselor de compilare,
mesajele redundante ale managerelor de pachete, transcrierile shell, ieșirea Docker, ieșirea git și urmele de stivă.

RTK poate rula direct cu `defaultMode: "rtk"` sau ca prim pas într-un pipeline compus, de obicei:

```txt
rtk -> caveman
```

Această ordine comprimă mai întâi ieșirea automată redundantă, apoi permite Caveman să condenseze textul rămas.

Proiectul RTK din amonte raportează economii de `60-90%` pentru ieșirea comenzilor. Sesiunea demonstrativă din README-ul său scade de la
`~118,000` de tokenuri standard la `~23,900` de tokenuri RTK, ceea ce înseamnă o economie de `79.7%` (`~80%`). OmniRoute folosește
această medie din amonte pentru calcularea economiilor compuse împreună cu compresia intrării Caveman:

```txt
Media RTK:       80% economisit
Intrare Caveman: 46% economisit
Compus:          1 - (1 - 0.80) * (1 - 0.46) = 89.2% economisit
Interval:        1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Ce Comprimă

Catalogul integrat include în prezent 56 de filtre, distribuite în următoarele categorii:

| Categorie | Exemple                                                                             |
| --------- | ----------------------------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`                                   |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, teste Cargo                          |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx                       |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler                       |
| `shell`   | `ls`, `find`, `grep`, jurnale shell generice                                        |
| `docker`  | `docker ps`, jurnale Docker                                                         |
| `infra`   | Terraform, OpenTofu, `systemctl status`                                             |
| `generic` | ieșire JSON, urme de stivă (stack traces), filtru de rezervă pentru ieșire generică |

Detectorul din `open-sse/services/compression/engines/rtk/commandDetector.ts` clasifică ieșirea
înainte de selectarea filtrului. Filtrele pot, de asemenea, să se potrivească pe baza unui șablon
de comandă sau a unei expresii regulate aplicate ieșirii, atunci când o clasă de comandă nu este
suficientă.

## Rezolvarea filtrelor

RTK încarcă filtrele în această ordine:

1. Filtrele proiectului din `.rtk/filters.toml` și `.rtk/filters.json`, numai atunci când sunt de încredere.
2. Filtrele globale din `DATA_DIR/rtk/filters.toml` și `DATA_DIR/rtk/filters.json`.
3. Filtrele încorporate din `open-sse/services/compression/engines/rtk/filters/`.

În cadrul aceluiași domeniu, filtrele RTK cu schema TOML v1 au prioritate față de filtrele JSON OmniRoute. Expresiile TOML
`match_command` sunt verificate înaintea potrivirii după tipul comenzii, astfel încât un filtru importat, specific unei comenzi,
să poată suprascrie un filtru mai general din domeniul respectiv. Domeniul proiectului are în continuare prioritate față de domeniul global,
indiferent de formatul fișierului.

Filtrele proiectului sunt restricționate în mod intenționat în funcție de nivelul de încredere, deoarece filtrele bazate pe expresii regulate pot schimba modul în care ieșirea instrumentelor este
afișată agenților. Un fișier de filtre al proiectului este acceptat atunci când una dintre următoarele condiții este adevărată:

- `rtkConfig.trustProjectFilters` este `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` este setată.
- `.rtk/trust.json` conține hash-ul SHA-256 corespunzător fișierului de filtre al proiectului.

Exemplu de fișier de încredere:

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Hash-urile sunt separate: `filtersSha256` acordă încredere fișierului `.rtk/filters.json`, iar `filtersTomlSha256`
acordă încredere fișierului `.rtk/filters.toml`. Editarea oricăruia dintre fișiere invalidează numai propria intrare de încredere. Fișierele globale
sunt instalate de administrator și utilizează comportamentul existent privind încrederea în filtrele globale.

Filtrele personalizate pot fi un singur obiect de filtru sau o matrice de obiecte de filtru. Filtrele personalizate nevalide sunt
omise și raportate de diagnosticele `/api/context/rtk/filters`. Filtrele încorporate nevalide provoacă imediat o eroare.

## Compatibilitate cu schema RTK TOML v1

OmniRoute poate analiza, valida, testa și instala fișiere de filtre declarative utilizând schema RTK TOML v1.
Câmpurile acceptate sunt `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` și testele inline `[[tests.<filter>]]`.
Câmpurile necunoscute, expresiile regulate nevalide sau nesigure, regulile simultane de eliminare/păstrare, fișierele de peste
1 MiB și referințele la filtre necunoscute sunt respinse. Un fișier ale cărui teste inline eșuează poate fi
validat pentru examinare, dar nu poate fi instalat sau încărcat. Erorile la încărcarea fișierelor personalizate rămân
de tip fail-open: fișierul nevalid este omis, iar filtrele rămase continuă să funcționeze.

OmniRoute primește rezultatul instrumentului după ce clientul l-a capturat deja, astfel încât `filter_stderr = true`
nu poate modifica procesul de capturare. Câmpul este acceptat ca operație fără efect, iar validarea returnează un avertisment.
Acest lucru este descris în mod intenționat drept **compatibilitate cu schema RTK TOML v1**, nu compatibilitate deplină
cu executabilul RTK, hook-urile shell, implementările comenzilor Rust sau structura depozitului său de încredere.

Vizualizarea RTK avansată din tabloul de bord acceptă conținut TOML lipit sau încărcat. Validarea este doar în citire.
Instalarea scrie atomic `DATA_DIR/rtk/filters.toml`, cu permisiuni restrictive, și actualizează
catalogul activ de filtre fără repornire. Înlocuirea unui fișier existent necesită confirmarea explicită `overwrite`
și creează mai întâi `DATA_DIR/rtk/filters.toml.bak`.

## DSL pentru filtre

Filtrele utilizează schema JSON descrisă în [Formatul regulilor de compresie](./COMPRESSION_RULES_FORMAT.md).
La rulare, aceste etape sunt aplicate în ordine:

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> eliminare/includere linii
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Câmpuri importante:

| Câmp                         | Scop                                                                             |
| ---------------------------- | -------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Elimină secvențele de culoare/control ale terminalului înainte de potrivire      |
| `rules.filterStderr`         | Normalizează prefixele stderr uzuale înainte de potrivire/filtrare               |
| `rules.replace`              | Aplică în ordine înlocuirile bazate pe expresii regulate                         |
| `rules.matchOutput`          | Returnează un rezumat compact când rezultatul corespunde unei condiții cunoscute |
| `rules.matchOutput[].unless` | Omite scurtătura când este prezent un tipar de eroare/eșec                       |
| `rules.dropPatterns`         | Elimină liniile redundante                                                       |
| `rules.includePatterns`      | Acordă prioritate liniilor utile                                                 |
| `rules.collapsePatterns`     | Comasează liniile repetate care corespund tiparului                              |
| `rules.deduplicate`          | Activare per filtru: comasează liniile duplicate consecutive                     |
| `rules.truncateLineAt`       | Trunchiere per linie, sigură pentru Unicode                                      |
| `rules.onEmpty`              | Mesaj de rezervă dacă toate liniile sunt eliminate prin filtrare                 |
| `tests[]`                    | Exemple inline utilizate de mecanismul de verificare                             |

Se așteaptă ca filtrele încorporate să includă exemple inline în `tests[]`. Și filtrele personalizate ar trebui să le includă,
mai ales atunci când sunt partajate între proiecte.

## Deduplicarea liniilor (două niveluri)

RTK restrânge liniile duplicate la două niveluri independente:

1. **`deduplicate` per filtru (opțional, implicit `false`).** Un filtru poate seta `rules.deduplicate: true`
   pentru a restrânge liniile duplicate consecutive _din rezultatul corespunzător filtrului respectiv_, înainte de trunchiere.
   Această operație se execută în `lineFilter.ts`. Pentru filtrele vechi, este activată automat atunci când filtrul definește
   `collapsePatterns`. Schemă: `deduplicate: z.boolean().default(false)` în
   `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` la nivelul motorului (implicit `3`).** După executarea tuturor filtrelor, motorul restrânge
   orice secvență de `>= deduplicateThreshold` linii consecutive identice din întregul rezultat
   (`deduplicateRepeatedLines`, aplicat în `engines/rtk/index.ts`). La normalizare, valoarea este limitată la intervalul 2–100.

Etapa per filtru se execută prima (în interiorul filtrului), iar etapa la nivelul motorului se execută ultima (asupra rezultatului
îmbinat), astfel încât cele două se combină fără numărare dublă.

## Gruparea liniilor (`enableGrouping`)

Când `rtkConfig.enableGrouping` este `true` (implicit `false`), RTK execută o etapă suplimentară `groupSimilarLines`
asupra rezultatului de după deduplicare, care restrânge secvențele de linii consecutive _aproape echivalente_ (nu identice la nivel de octet).
`rtkConfig.groupingThreshold` (implicit `3`) reprezintă lungimea minimă a secvenței care declanșează
gruparea. Aceasta este contrapartea structurală a `deduplicateThreshold`: deduplicarea gestionează repetările exacte,
iar gruparea gestionează „aceeași structură, cu mici diferențe”. Ambele opțiuni fac parte din obiectul JSON `rtkConfig`
stocat în tabelul `key_value` (consultați secțiunea Configurare de mai sus), astfel încât setarea persistă după reporniri.

## Rendere structurale (înscriere)

Rezultatul unui instrument poate fi rezumat prin formatul său în loc să fie tăiat de filtre. Acest lucru este dezactivat în mod implicit și are nevoie de toate: marcatorul de caracteristică `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (consultați [Indicatorii de caracteristică](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` și o solicitare a cărei politică de compresie permite RTK (o solicitare `safe` nu rulează niciodată RTK, deci nu ajunge niciodată la această cale). Cu oricare dintre ele dezactivate, ieșirea este identică în octet cu conducta moștenită. Steagul este citit o dată pe cerere la punctul de intrare al compresiei și se deplasează cu cererea la cheia de memorare și la lucrătorul de compresie; nu poate fi setat din `stepConfig`.

Primul format este un `git diff` unificat (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Păstrează fiecare antet de fișier, metadate semnificative (fișiere create, șterse, redenumite, copiate și modificate în mod), fiecare antet de bucată și fiecare linie modificată, adaugă un număr `# +N -M` per fișier calculat din întreaga intrare și elimină ID-urile blob și contextul neschimbat. Dispatch locuiește în `engines/rtk/renderers/structural.ts`:

- Se rulează pe ieșirea originală, înainte de orice filtru, dedup sau trunchiere. Un rezumat acceptat merge direct la contabilizarea simbolurilor și la reținerea producției brute.
- Formatul provine din comanda shell corelată (`git diff` / `git show`) când există una, altfel dintr-o semnătură diff pe prima linie. Instrumentele non-shell, blocurile de text și codul asistent nu sunt niciodată direcționate aici, cu o singură excepție: instrumentul nativ `Grep` (vezi „Căutare potriviri” de mai jos), selectat după numele instrumentului; într-un corp de răspunsuri este doar un `local_shell_call_output` eligibil. Blocurile Anthropic `tool_result` marcate `is_error: true` sau care poartă `cache_control` sunt returnate neatinse, ca înainte.
- O diferență recunoscută care nu poate fi rezumată fidel este returnată** neschimbat** : diferențe combinate (imbinare), marcatori de conflict, secțiuni binare (`Binary files … differ`, `GIT binary patch`), fragmente ale căror număr de linii declarate nu se potrivesc, ieșire cu diferență de cuvinte (`--word-diff`, `--color-words`, sau o bucată fără linie modificată), secțiuni trunchiate sau text final. Același lucru se aplică atunci când rezumatul depășește `maxLinesPerResult` / `maxCharsPerResult` (după scalarea intensității a `effectiveMaxLines`, care nu coboară niciodată sub o linie, deci un `maxLinesPerResult` de `0` este un buget pe o linie aici exact ca pe calea moștenită) sau nu este mai mic în jetoane.
- Plafon de analiză: introducerea peste 512 KiB, 8.192 linii sau 16 KiB (UTF-8 octeți) pe o linie omite parserul și utilizează RTK moștenit ; se înregistrează regula `rtk:structural:over-budget` astfel încât incidența să poată fi măsurată.
- Un proiect sau un filtru global care se potrivește cu comanda, orice filtru activat în mod explicit sau filtrul potrivit care este dezactivat în mod explicit păstrează calea moștenită. Lista de permisiuni `rtkConfig.renderers` se potrivește cu numele formatului (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, un nume de rulare pentru rezultatul de testare și formatele de listare de mai jos).

### Liste de fișiere

`engines/rtk/renderers/fileListing.ts` rezumă listele de directoare și fișiere. Fiecare nume și cale este păstrată; sunt eliminate numai coloanele care nu conțin informații despre cale. Nume permise în paranteze.

| Sursa (numele `rtkConfig.renderers` )                    | Recunoscut de                                                                                                                                                              | Rezumat                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                     | comandă corelată cu un cluster de opțiuni scurte care conține `l`                                                                                                          | linie `total`, apoi `mode size name` per intrare (legăturile simbolice păstrează `name -> target`). Numărul de linkuri și datele sunt eliminate; un owner/group identic pe fiecare linie devine o linie `owner:group`, altfel rămâne pe intrare.                                                                          |
| `find` (`shell-find`)                                    | comanda corelată                                                                                                                                                           | Căile grupate după director ca `dir/ (N)` plus N nume indentate, în ordinea primei apariții. Un director cu mai puțin de 3 intrări își păstrează căile complete.                                                                                                                                                          |
| `tree` (`shell-tree`)                                    | comandă corelată sau (fără comandă) o linie rădăcină, un conector pe linia 2 și un subsol ale cărui număruri se potrivesc                                                  | Două spații pe nivel în loc de desene de caractere (Unicode, ASCII și aspect non-breaking-space), `/` după un director care are copii, subsol păstrat literal.                                                                                                                                                            |
| `Glob` nativ și listări de directoare (`native-listing`) | numele instrumentului `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` sau `dir` (orice caz) | O cale pe linie, opțional în spatele unui antet `Found N files` al cărui număr trebuie să se potrivească. Grupat ca pentru `find`, dar o serie de căi se termină când directorul se schimbă, deoarece ordinea unui rezultat Glob este semnificativă. Plicul mesajului `tool_result` / instrument nu este niciodată atins. |

A listing is returned **unchanged** when any line is not classified: a diagnostic (`find: …: Permission denied`, `ls: cannot open …`), a truncation note, search matches (`path:12:text`), a wrong `Found N` or tree footer count, mixed CRLF/LF endings (a lone CR may be part of a name), or an option that changes the layout (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). CRLF listings are read and summarised with LF. `ls` without `-l`, a pipe into anything but `head`/`tail`/`sort`/`uniq`/`cat` and a `find` or `ls` result with no correlated command stay on the legacy path. Without a saving in tokens, or above the RTK line and character limits, the original is kept as well.

### Potriviri de căutare (`rg`, `grep`, `ag`, `Grep` nativ )

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) rezumă rezultatele căutării în modul conținut, unde fiecare linie este `path:line:text` (`rg -n`, `grep -rn`). Per fișier, în ordinea primei vederi, păstrează calea, numărul total de potriviri, primele cinci potriviri textual (numărul rândului inclus) și un număr `(+N omitted)` ; un antet `N matches in M files` de o linie deschide rezumatul. Comanda este recunoscută din apelul shell corelat (`rg`, `grep`, `ag`) și ieșirea trebuie să se deschidă, de asemenea, ca o listă de potriviri, altfel rulează calea moștenită. Pentru `rg` și `grep` comanda trebuie să ceară și numere de linie (`-n`, `--line-number`, `--vimgrep`; ultimul dintre `-n` / `-N` / `--no-line-number` câștigă): fără ele un prefix numeric este conținutul fișierului, nu o locație, astfel încât rezultatul revine neschimbat.

Instrumentul nativ `Grep` este direcționat după numele instrumentului (insensibil la majuscule și minuscule) prin `NATIVE_TOOL_ROUTES` în `structural.ts`, deoarece RTK nu rulează niciodată filtre shell pe instrumente non-shell. Ieșirea în modul conținut este rezumată în același mod; un antet opțional `Found N matches` și un subsol `[Showing results with pagination = …]` sunt păstrate literal, astfel încât plicul să supraviețuiască. Ieșirile `files_with_matches`, count și „no matchs” nu se deschid ca o listă de potriviri și rămân pe calea moștenită.

Randerul validează întreaga listă și refuză pe prima linie care nu se potrivește: o linie de context (`path-12-text`) sau un separator `--`, o notificare `Binary file … matches`, o eroare I/O, cum ar fi `rg: … No such file or directory`, o linie goală, un câmp de linie nenumerică sau o cale cu două puncte ambigue (o cale de unitate Windows ). O listă care începe valabilă și se termină cu o linie necunoscută este, prin urmare, returnată în întregime, niciodată cu o numărare parțială.

### Stare Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) acceptă doar forma textuală v1: o linie `## branch` opțională, apoi intrări `XY path`. Păstrează ramificația textului și împarte intrările în `staged`, `unstaged`, `unmerged`, `untracked` și `ignored`, fiecare cu totalul său. Un fișier modificat pe ambele axe (`MM`) apare sub ambele, cu litera fiecărei axe; redenumirea și copiile păstrează ambele părți (`R old.ts -> new.ts`). Intrările în etape, neînscenate și necombinate sunt listate în întregime; fișierele neurmărite și ignorate sunt grupate pe director, cu un total și primele trei nume. Căile citate (nume cu spații sau octeți speciali) sunt listate așa cum sunt scrise, niciodată regrupate.

Comanda trebuie să ceară acest format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`); `git status` -ul care poate fi citit de om rămâne pe calea moștenită. Ieșire `-z` (separat NUL ), porțelan v2, coduri de culoare, litere de stare necunoscute, o redenumire fără ambele părți, o linie `##` după prima sau orice linie rătăcită sunt returnate complet: `-z` și v2 sunt recunoscute numai din comandă, astfel încât nu ajung niciodată la un filtru trunchiat.

### Ieșirea runnerului de testare (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) rezumă o rulare de testare care a trecut probabil. Formatul este denumit prin comanda corelată (`vitest`, `jest`, `pytest`, tot în spatele `npx`, `pnpm exec`, `yarn`, `python -m` și `uv run`); un script de pachet, cum ar fi `npm test` rutează numai atunci când rezultatul în sine identifică runnerul. Fără o comandă nimic nu este ghicit. Numele listei de permise `rtkConfig.renderers` sunt `test-vitest`, `test-jest` și `test-pytest`, iar un rezumat acceptat este etichetat `rtk-render:test-summary`.

- **Păstrat:** totalurile proprii ale alergătorului (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` și linia finală `N passed, M skipped in Xs` ), în spatele unei note de o linie cu numărul de linii de progres omise. Trecerea per-fișier, per-test și linii de punct de progres sunt eliminate.
- **Clasificarea este strictă.** Ieșirea este citită cu codurile ANSI eliminate (rezumatul nu conține niciunul) și fiecare linie care nu este goală trebuie să fie una pe care alergătorul o imprimă pentru o rulare care trece. Numărările alergătorului trebuie să fie de acord între ele (totalurile declarate sunt egale cu rezultatele) și cu liniile de progres (punctele pytest și liniile `PASSED` față de numărările finale, liniile Vitest și Jest per fișier față de numărul de fișiere și suită), iar rezumatul final trebuie să fie prezent. `failed: 0` / `0 failed` este acceptat; orice număr de erori sau erori peste zero nu este. Gărzile de eșec ale `renderTestGreen` (`hasFailureSignal`) trec peste liniile care sunt păstrate.
- **Orice altceva este returnat întreg** , care nu sunt transmise filtrelor moștenite: un eșec, un snapshot diff sau o urmărire a stivei, o consolă sau un bloc `stdout |`, avertismente pytest, tabele de acoperire, un rezumat lipsă sau trunchiat, titluri Jest verbose, ieșire xdist sau în modul de urmărire, coduri de redesenare a terminalului (mișcarea cursorului, linia de ștergere), un format de runner mixt sau care nu adaugă.
- Intrarea peste plafonul de analiză de mai sus utilizează în continuare RTK moștenit (o comandă de testare peste plafonul înregistrează `rtk:structural:over-budget`).

**Jurnalele repetate** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nume format `docker-logs`). Formatul provine numai din comanda corelată. Rendererul restrânge o serie de linii `>= 3` care sunt identice la octeți, consecutive și de rutină (nivelurile `TRACE`, `DEBUG`, `INFO`, `NOTICE`, cu un prefix de compunere opțional și marca temporală) în prima linie plus `[N repetições omitidas]`, unde `N` este numărul de linii aruncate. Acesta numără rulările cu același ajutor pe care îl folosește deduplicatorul moștenit (`identicalRunLength`), a cărui ieșire este neschimbată. Orice altceva este copiat literal și în ordine: niveluri de diagnostic (`WARN`, `ERROR`, `FATAL`, ...) chiar și atunci când sunt repetate, rânduri de rutină care menționează un cuvânt de eșec din vocabularul de severitate partajat sau poartă un rezultat (`started`, `finished`, `listening`, ...), linii de continuare (stiva cadre, linii libere care înregistrează continuarea rutinei, liniile libere care înregistrează o rutină. Două rafale separate de orice altă linie sunt numărate separat. O intrare care conține deja o linie în formă de marker de omisiune este ambiguă și este returnată neschimbată, la fel ca orice text fără rulare de colaps.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compacts one indented JSON document. It validates the whole text with `JSON.parse` and then removes only the whitespace between tokens (space, tab, CR, LF) with a linear string-aware scan, so the output is not a re-serialisation: key order, duplicate keys, number lexemes (`9007199254740993`, `1.50`, `1E+400`) and string escapes come out byte-for-byte as they went in, and whitespace inside strings is kept.

- Rutare: comanda corelată trebuie să fie `jq`, `cat <file>.json` sau `aws` fără semnalizare `--output` sau `--output json` (orice alt `--output` rămâne pe calea moștenită). Textul trebuie să înceapă cu `{` sau `[`. Un apel fără comandă nu este niciodată direcționat către JSON. Lista de permisiuni `rtkConfig.renderers` se potrivește cu `json-output` pentru `jq`/`cat` și `aws` pentru `aws`, aceleași nume pe care le folosește detectorul vechi.
- Este returnat deja JSON compact sau un document fără spații albe de eliminat** neschimbat** . Nu există un mod de eșantionare sau omisiune.
- Textul care nu este exact un document valid (trunchiat, virgulă finală, mai multe documente concatenate, cuvinte finale) este returnat neschimbat.
- Un document compactat care nu se potrivește `maxCharsPerResult` este returnat neschimbat, ca pentru orice alt format.
- Intrarea peste plafonul de analiză (512 KiB, 8.192 linii, 16 KiB pe o linie) merge la RTK moștenit fără ca analizatorul să fie apelat (`rtk:structural:over-budget`).
- Cu calea structurală activată, un apel direcționat către JSON nu mai ajunge la redarea `structured-table` moștenită: o matrice JSON de obiecte este compactată cu fiecare rând și coloană, sau păstrată intactă, în loc să fie tăiată într-un tabel. Randamentul tabelului este neschimbat și încă servește orice alte cazuri (semnal dezactivat, introducere peste buget, o comandă diferită).

## Eliminarea comentariilor din cod (`stripCodeComments` / `preserveDocstrings`)

Când `rtkConfig.applyToCodeBlocks` este activat, RTK poate elimina și comentariile din blocurile de cod delimitate:

- `stripCodeComments` (implicit `false`) — opțional. Când este `true`, RTK elimină comentariile din blocurile delimitate
  JavaScript și TypeScript. În trecut, opțiunea era citită, dar nu era aplicată niciodată, astfel încât valoarea implicită rămâne
  „păstrează”, pentru a evita o modificare silențioasă în producție.
- `preserveDocstrings` (implicit `true`) — la eliminarea comentariilor, comentariile de tip bloc JSDoc/`/** … */` sunt
  păstrate (acestea conțin documentație API care valorează mai mult decât octeții pe care îi ocupă). Setați la `false` pentru a le elimina
  și pe acestea.

Eliminarea comentariilor este implementată în `open-sse/services/compression/engines/rtk/codeStripper.ts`. Aceasta utilizează
**parserul TypeScript** (nu o expresie regulată), astfel încât literalii șir, șablon și expresie regulată să nu fie niciodată confundați
cu comentarii, iar procesarea este abandonată complet atunci când este detectat JSX (astfel încât comentariile din containerele de expresii JSX
să nu fie niciodată corupte). În prezent, eliminarea comentariilor se aplică **doar pentru JavaScript și TypeScript** — celelalte
limbaje din setul `CodeLanguage` al procesorului (Python, Rust, Go, Ruby, Java) beneficiază de restrângerea liniilor goale și
a spațiilor albe, dar nu și de eliminarea comentariilor. Procesarea blocului curățat este etichetată cu `rtk:code-strip` în
`rulesApplied`.

> **Notă — codificarea GCF/tabelară este un motor separat.** RTK **nu** conține codificatorul JSON tabelar/pe coloane „GCF”
> (Graph Compact Format). Acel codificator — care a înlocuit un codificator mai vechi,
> `omni-tabular` — se află în motorul **headroom**
> (`open-sse/services/compression/engines/headroom/`, iar codecul inclus se află în
> `headroom/gcf/`). Acesta nu are legătură cu fluxul de filtre RTK documentat aici.

## Configurare

Setările globale sunt disponibile prin `/api/settings/compression`. Setările specifice RTK sunt, de asemenea,
disponibile prin `/api/context/rtk/config`.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` și `disabledFilters` utilizează ID-uri de filtre, de exemplu `test-vitest` sau `git-diff`.

Structura completă `rtkConfig` este definită de `RtkConfig` / `DEFAULT_RTK_CONFIG` în
`open-sse/services/compression/types.ts`. Întregul obiect este stocat ca o singură valoare JSON în
tabelul SQLite `key_value`, sub `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), și este normalizat la citire de `normalizeRtkConfig`. Prin urmare, fiecare câmp de mai jos
— inclusiv `enableGrouping`, `groupingThreshold`, `stripCodeComments` și `preserveDocstrings` —
este stocat și recuperat prin același mecanism și persistă după o repornire.

| Cheie                  | Valoare implicită | Scop                                                                                          |
| ---------------------- | ----------------- | --------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`               | La nivelul motorului: numărul minim de linii consecutive identice pentru restrângere (2–100)  |
| `enableGrouping`       | `false`           | Opțional: restrânge secvențele de linii consecutive aproape echivalente                       |
| `groupingThreshold`    | `3`               | Numărul minim de linii similare consecutive care declanșează gruparea                         |
| `stripCodeComments`    | `false`           | Opțional: elimină comentariile din blocurile de cod delimitate (necesită `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`            | La eliminarea comentariilor, păstrează blocurile JSDoc/`/** … */`                             |

## API

| Rută                               | Metodă | Scop                                                       |
| ---------------------------------- | ------ | ---------------------------------------------------------- |
| `/api/context/rtk/config`          | GET    | Citește configurația RTK                                   |
| `/api/context/rtk/config`          | PUT    | Actualizează configurația RTK                              |
| `/api/context/rtk/filters`         | GET    | Listează catalogul de filtre și diagnosticele de încărcare |
| `/api/context/rtk/import`          | POST   | Validează sau instalează fișiere de schemă RTK TOML v1     |
| `/api/context/rtk/test`            | POST   | Previzualizează compresia RTK pentru un text               |
| `/api/context/rtk/raw-output/[id]` | GET    | Citește rezultatul brut redactat și păstrat                |
| `/api/compression/preview`         | POST   | Previzualizează orice mod de compresie                     |

Sarcină utilă pentru testarea RTK:

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Sarcină utilă pentru previzualizarea compresiei:

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

Rutele de administrare necesită autentificare pentru administrarea panoului de control sau politica aferentă cheii API.

Sarcină utilă pentru validarea RTK TOML:

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Utilizați `"action": "install"` pentru a instala global fișierul validat. Adăugați `"overwrite": true` numai
după examinarea și confirmarea înlocuirii unui fișier global existent.

## Recuperarea rezultatului brut

În mod normal, RTK returnează doar text comprimat. Pentru depanare, `rawOutputRetention` poate păstra rezultatul brut cu informațiile sensibile eliminate:

| Valoare    | Comportament                                                                              |
| ---------- | ----------------------------------------------------------------------------------------- |
| `never`    | Nu păstrează rezultatul brut                                                              |
| `failures` | Păstrează doar rezultatele care indică probabil un eșec                                   |
| `always`   | Păstrează fiecare rezultat brut comprimat de RTK, după eliminarea informațiilor sensibile |

Fișierele păstrate sunt scrise în:

```txt
DATA_DIR/rtk/raw-output/
```

Informațiile secrete sunt eliminate înainte de stocare, inclusiv tokenurile bearer uzuale, cheile API, tokenurile Slack, cheile de acces AWS și valorile de tip atribuire `token=...`, `secret=...`, `password=...`. Datele analitice stochează doar identificatorul indicatorului, dimensiunea și metadatele hash.

## Poarta de verificare

Poarta de verificare focalizată rulează testele integrate ale filtrelor inline fără a invoca comenzi externe prin shell:

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

Poarta RTK mai amplă este:

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Rulați poarta amplă de compresie înainte de lansare:

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Extinderea RTK

1. Adăugați sau actualizați un fișier JSON de filtrare.
2. Includeți cel puțin un exemplu `tests[]` care demonstrează comportamentul important.
3. Adăugați o mostră în `tests/unit/compression/fixtures/rtk/` pentru familiile noi de comenzi.
4. Adăugați acoperire pentru detectarea comenzilor când introduceți o nouă clasă de rezultate.
5. Rulați porțile de verificare și RTK amplă.
6. Dacă filtrul este local proiectului, includeți `.rtk/filters.json` în commit și reîmprospătați `.rtk/trust.json` numai după revizuire.

---

## Niveluri de intensitate (v3.8.16 +)

RTK suportă** 3 niveluri de intensitate** care schimbul între** agresivitatea compresiei** şi** siguranţă** . Nivelul este setat prin `config.intensity` în configurația motorului.

### Cele 3 Nivele

| Nivel                 | Bugetul de linie (`maxLinesPerResult` x) | Capul/coada păstrat | Economii de jetoane | Risc          | Cel mai bun pentru             |
| --------------------- | ---------------------------------------- | ------------------- | ------------------- | ------------- | ------------------------------ |
| `minimal`             | x1.5 (180 de linii la 120 implicit)      | 24 / 24             | ~20-40%             | Foarte scăzut | Producție cu context critic    |
| `standard` (implicit) | x1 (120 de linii)                        | 24 / 24             | ~50-70%             | Scăzut        | Sesiuni zilnice de codare      |
| `aggressive`          | x0,5 (60 de linii)                       | 16 / 16             | ~70-90%             | Mediu         | Sesiuni lungi, economii maxime |

Intensitatea doar scalează** buget line/char** . Nu este un comutator de siguranță: fiecare treaptă a filtrului rulează la fiecare nivel, așa că `minimal` totuși scade liniile cu potrivirea `dropPatterns` a filtrului și își aplică în continuare `includePatterns`.

### Unde se întâmplă trunchierea

Bugetul este calculat în `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), scalat pe `maxLinesPerResult` / `maxCharsPerResult` la locul apelului (`index.ts:369-374`) și aplicat prin `smartTruncate()` (`engines/rtk/smartTruncate.ts`):

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Atât cele** cap** şi** coadă** ale fiecărei secțiuni sunt păstrate; conținutul de mijloc este eliminat atunci când trunchierea începe. Liniile de severitate și liniile care se potrivesc cu `preserve.*Patterns` ale filtrului sunt păstrate în afara acestor felii, iar marcatorul `[rtk:truncated N lines]` este renumărat după trecerea caracterului, astfel încât numărul din text se potrivește întotdeauna cu ceea ce lipsește.

### Ce rămâne vs. Ce este tăiat

| Conţinut                                | minim         | standard      | agresiv       |
| --------------------------------------- | ------------- | ------------- | ------------- |
| Erori/urme de stivă                     | ✅ conservat  | ✅ conservat  | ✅ conservat  |
| Eșecuri de testare                      | ✅ conservat  | ✅ conservat  | ✅ conservat  |
| Erori de construcție                    | ✅ conservat  | ✅ conservat  | ✅ conservat  |
| Admite test (verbos)                    | ✅ conservat  | 🟡 a prăbușit | 🟡 a prăbușit |
| Ieșire de rutină (jurnal de informații) | 🟡 a prăbușit | 🟡 a prăbușit | ❌ a scăzut   |
| Bare de progres                         | 🟡 a prăbușit | ❌ a scăzut   | ❌ a scăzut   |
| Banner / ASCII art                      | 🟡 a prăbușit | ❌ a scăzut   | ❌ a scăzut   |

### Garantii ale treptelor de linie

- **Liniile de rezultat supraviețuiesc.** O linie de stare de ieșire (`exit code 0` / `exit code 1`), un simbol de stare majuscule, cum ar fi cele care sunt scripturile tipărite pe o verificare de trecere, și markerii proprii `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` ai conductei sunt scutiți de `dropPatterns`, păstrați întotdeauna de `includePatterns`, și niciodată restrânși de la `severityVocabulary.ts:isOutcomeLine`, apelați `lineFilter.ts`). Liniile per-test detaliate (o linie per-test care se termină în `ok`, sau o linie `PASS` care denumește un fișier de testare) sunt încă droppable: pentru asta sunt listele de includere jest/cargo.
- **Un filtru poate șterge linii numai atunci când comanda sa este confirmată.** Selecția filtrului revine, de asemenea, la propriul `match.patterns` al filtrului, iar o accesare a conținutului este încrederea `0.25`. Etapele de ștergere a liniilor (`includePatterns` / `dropPatterns` / `collapsePatterns`) necesită, prin urmare, încrederea detectorului `>= 0.5` sau propriul model `commands` al filtrului care se potrivește cu comanda detectată (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Pe dovezi mai slabe, filtrul încă contribuie cu modelele sale preserve/priority, pur și simplu nu poate șterge nimic.
- **Rezultatele cu mai multe fișiere sunt eliminate pe fișier.** Un rezultat al instrumentului care concatenează mai multe fișiere (`--- path ---`, `=== path ===`, `<file path=...>`) este împărțit în segmente și fiecare își păstrează propriul antet plus o porțiune din propriul conținut, fiecare cu propriul număr de picături (`smartTruncate.ts:splitFileSegments`). Mai puțin de două anteturi înseamnă că nu este împărțit, astfel încât o citire într-un singur fișier nu este niciodată remodelată.
- **O citire non-shell nu este limitată la o accesare a detectorului de conținut.** Pentru instrumentele de stil `read`/`glob`/`grep`, o clasificare necesită două modele de conținut aliniate înainte de a se aplica limita generică line/char (`index.ts:isDocumentLikeRead`).

### Alegerea intensității potrivite

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Configurarea intensității

**Per-combo** (în configurația combo):

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**Din punct de vedere programatic** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) este un `CompressionEngine` și nu are nicio metodă `updateConfig`. În schimb, actualizați configurația unui motor prin ajutorul de registry:

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Verificarea efectului

Utilizați** Verificați poarta** (vezi mai jos) pentru a confirma că filtrul tău este sigur la intensitatea aleasă:

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Dezvoltare de filtre personalizate (v3.8.16 +)

Directorul `engines/rtk/filters/` conține** 49 de fișiere JSON cu filtru încorporat +** . Puteți adăuga propria dvs. pentru a comprima rezultatul din instrumente personalizate care nu sunt acoperite de valorile implicite.

### Schema de filtrare (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### Exemplu: filtru Python Traceback

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### Se încarcă filtre personalizate

Plasați fișierul într-o locație recunoscută:

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Filtrele sunt încărcate automat la pornire prin `loadRtkFilters()` în `open-sse/services/compression/engines/rtk/filterLoader.ts`. Încărcătorul descoperă filtre din:

- Catalog încorporat: `open-sse/services/compression/engines/rtk/filters/`
- Director de utilizatori: `~/.omniroute/rtk/filters/`
- Directorul proiectului: `<project>/.rtk/filters/`

Pentru a încărca filtrele în mod programat:

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validare

Filtrele sunt validate în funcție de schema Zod la încărcare. Un filtru cu structură proastă nu se va încărca și va înregistra o eroare:

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Pentru a valida toate filtrele instalate, apelați `runRtkFilterTests()` care este exportat din `open-sse/services/compression/engines/rtk/verify.ts`.

### Cele mai bune practici

1. **Includeți întotdeauna `tests[]`** — demonstrează că filtrul tău funcționează și previne regresiile
2. **Utilizați `matchOutput` pentru scurtcircuite** — dacă o singură linie spune povestea, înlocuiți întregul bloc
3. **Prefer `keep` peste `strip`** — regulile explicite „păstrați întotdeauna” sunt mai sigure decât „eliminați întotdeauna”
4. **Testați la toate cele 3 niveluri de intensitate** — `minimal` doar mărește bugetul de linie, așa că un filtru care șterge prea mult este la fel de vizibil acolo; `aggressive` ar trebui să păstreze în continuare erorile
5. **Utilizați câmpul `unless`** — garda scurtcircuite cu „nu declanșați dacă X este prezent”

---

## Recuperarea ieșirii brute și verificarea porții

Când RTK comprimă ieșirea în mod agresiv, poți** recuperați textul original** pentru depanare, auditare sau reluare.

### Cum funcționează Raw Output Recovery

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### Activarea stocării de ieșire brută

**La cerere** (în configurația combo):

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**Implicit** : `rawOutput.enabled: false` (economisește spațiu de stocare).

### Costul de stocare

| La cerere               | Limită de 1 MB | Limită de 10 MB |
| ----------------------- | -------------- | --------------- |
| Ieșire medie comprimată | ~ 5KB          | ~ 5KB           |
| Ieșire brută stocată    | ~ 50-500KB     | ~ 500KB-5MB     |
| Cu 1000 requests/day    | 50-500MB/day   | 500MB-5GB/day   |

> **Recomandare** : Activați numai ieșirea brută pentru** sesiuni de depanare** sau** audit eșantionat** , nu mereu-pornit.

### Recuperarea originalului

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

`pointerId` este returnat în `CompressionStats.rtkRawOutputPointers[]` după comprimare. Consultați `open-sse/services/compression/engines/rtk/rawOutput.ts:102` pentru semnătura funcției.

### Poarta de verificare

The** Verificarea filtrului RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) validează toate filtrele în raport cu `tests[]` lor și se asigură că comportamentul este corect la toate cele 3 niveluri de intensitate.

**Sună `runRtkFilterTests()`** pentru a rula verificarea:

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**Ce validează** :

1. Fiecare filtru se încarcă și trece validarea schemei
2. Fiecare intrare `tests[]` produce rezultatul așteptat
3. Intensitatea `minimal` mărește bugetul liniei (x1,5), dar aplică totuși fiecare etapă de filtru
4. Intensitatea `aggressive` păstrează erorile, eșecurile testelor și urmele stivei
5. Ieșirea comprimată nu este niciodată mai mare decât intrarea inițială

- Sursa: `open-sse/services/compression/engines/rtk/` (module motor plus `filters/`)

- **Înainte de îmbinare, o schimbare a filtrului** — asigurați-vă întotdeauna că testele trec
- **După actualizarea motorului RTK** S-ar putea ca schema — să se fi schimbat
- **Periodic în monitorizare** — protejează împotriva derivei în dispozitivele de testare
- **Când adăugați o nouă familie tool/command** — demonstrează că noul filtru funcționează

---

## Vezi De asemenea

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Prezentare completă a conductei de compresie
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) — Registrul motoarelor și motoarele încorporate
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Motoare personalizate, pachete lingvistice, conducte stivuite
- Sursa: `open-sse/services/compression/engines/rtk/` (module motor plus `filters/`)
