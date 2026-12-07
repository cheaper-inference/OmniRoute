# Quality Gates Reference (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Acest document este referința oficială pentru toate porțile de calitate CI din OmniRoute.
Acesta descrie fiecare poartă, ce validează, în ce job CI rulează, dacă utilizează
o referință de tip ratchet sau o politică de tip admis/respins și dacă blochează compilarea sau are rol consultativ.

Pentru un rezumat scurt și politica listei de permisiuni, consultați secțiunea „Quality Gates & Ratchets”
din `AGENTS.md`. Pentru evaluarea critică, clasificarea maturității și planul independent de instrumente
pentru reproducerea aceluiași sistem, consultați
[Manualul porților de calitate](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventarul porților și profilurile de execuție

### Admiterea candidaților

Fluxurile de lucru CI și Quality Gates emit fiecare un verdict stabil: `Gate / CI` și
`Gate / Quality`. Politica lor de admitere versionată enumeră fiecare job din amonte ca
obligatoriu sau consultativ. Un job obligatoriu aplicabil trebuie să reușească: rezultatele
lipsă, anulate, omise, în așteptare și necunoscute nu pot stabili PASS. O clasificare validă
doar pentru documentație sau doar pentru catalog poate face o pistă de cod inaplicabilă;
un PR fără cod trebuie atunci să aibă jobul `test-doc-pinned` (condiția `pr-without-code`) în schimb;
un PR schiță nu este un candidat acceptat. Eticheta `hotfix` nu dispensează de dovezi.

Ambele fluxuri acoperă PR-urile către ramurile main/release, push-urile către `main`,
declanșarea manuală și evenimentele merge-group. Push-urile, declanșările și merge-group
rulează selecția completă. Push-urile către `release/**` nu le pornesc (2026-10-18): fiecare
modificare a rulat deja matricea pe PR-ul său, iar combinația îmbinată este responsabilitatea
Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork-urile și grupurile de îmbinare
folosesc runner-e găzduite pentru joburile care selectează în mod normal runner-e auto-găzduite;
capacitatea găzduită suficientă trebuie verificată înainte de lansare.

Un PR obișnuit rulează selecția rapidă. Pistele `full-code` ale politicii de admitere
(artefactul pachetului, smoke test-ul Electron, Bun SQLite, clienții ecosistemului și ai
protocolului) rulează numai pe o schiță de coadă Mergify sau într-o rulare completă:
`gh workflow run ci.yml --ref <branch>`. Suita de integrare (`test-integration`, două
shard-uri) a fost scoasă din acele piste la 2026-11-28 și rulează pentru fiecare PR cu cod
gata de examinare: cât timp rula doar în lotul omni-queue, un PR care strica un test de
integrare apărea verde individual și roșu în lot.

E2E în browser (`test-e2e`, nouă shard-uri, condiția `e2e-surface`) a fost scoasă din ele la
2026-11-29 din același motiv: #21442 a modificat o fereastră modală din dashboard, a omis E2E
în propriul CI și a eșuat o specificație în lotul omni-queue. O rulare completă îl rulează
în continuare pentru fiecare diferență care conține cod și nu constă doar în teste.
Un PR gata de examinare îl rulează, iar `Gate / CI` îl impune, atunci când diferența atinge
suprafața E2E; celelalte PR-uri îl omit. Suprafața este rezultatul unui singur clasificator,
`e2eSurface` (`touchesE2eSurface()` în `scripts/quality/classify-pr-changes.mjs`), citit
atât de `if` al jobului, cât și de condiția de admitere. Acesta citește ceea ce modifică PR-ul
deasupra vârfului bazei: fișierele commitului de îmbinare pe care rularea îl verifică,
comparativ cu primul său părinte
(`scripts/quality/pr-merge-files.mjs`, transmis cu `--e2e-surface-from`). Celelalte
flag-uri citesc `base.sha..head.sha`, iar pentru un PR rămas în urma bazei acea diferență
enumeră, de asemenea, invers, ceea ce a modificat baza de la punctul de ramificare
(#21344, cu 103 commituri în urmă: 333 de fișiere față de 8). Atunci când lista commitului
de îmbinare nu poate fi citită, `e2eSurface` este `true`. Suprafața:

- interfața: domeniul de modificări `ui` (`src/app/(dashboard)/**` și
  `src/shared/components/**`), restul `src/app/**` fără `src/app/api/**` și fără
  gestionarele de rute (paginile din afara dashboard-ului, layout-urile, `globals.css`,
  paginile de eroare) și kitul furnizat `packages/ui-kit/**`, în fiecare caz fără testele și
  documentele acestora;
- intrările prin care trece fiecare pagină: `src/proxy.ts` și `src/server/authz/**`
  (pipeline-ul authz decide accesul la fiecare pagină, inclusiv calea către `/login`),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (o actualizare pentru `next`,
  `react` sau `@playwright/test` modifică aplicația sau propriul runner al suitei),
  `src/i18n/request.ts` și `src/i18n/routeNamespaces.generated.json`, fără testele și
  documentele acestora;
- propriile fișiere ale suitei: `tests/e2e/**` fără fișierele `*.test.*` de acolo
  (`ecosystem`, `protocol-clients` și `system-failover` aparțin altor joburi; `testMatch` al
  Playwright este `**/*.spec.ts`, deci contează specificațiile și modulele de lângă ele
  pe care le importă), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` și `scripts/dev/run-next-playwright.mjs` (serverul
  pe care îl pornește Playwright).

Lăsate intenționat în afara suprafeței, astfel încât un astfel de PR să îndeplinească în
continuare mai întâi specificațiile E2E în lotul omni-queue:

- doar `package.json`: scripturile sale se modifică frecvent și nu modifică aplicația (o
  actualizare de dependență modifică și `package-lock.json`, care contează);
- `public/**`: fișiere statice pe care serverul le livrează ca atare;
- `src/i18n/messages/**`: o diferență doar de catalog nu este cod, deci build-ul de care are
  nevoie jobul E2E nu rulează pentru aceasta, iar valul de traduceri aparține lansării;
- hook-urile și store-urile partajate din afara acelor căi: niciun prefix de cale nu le
  delimitează fără un graf de importuri;
- codul backend: `src/app/api/**` și fiecare gestionare de rută Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) din altă parte a `src/app/**`, precum
  `src/app/a2a/route.ts` și `src/app/healthz/route.ts`. O gestionare din
  `src/app/(dashboard)/**` rămâne în domeniul `ui`.

PR-urile care trebuie să ruleze cele nouă shard-uri înainte de `Gate / CI` din cauza acestei
condiții, pe lângă PR-urile de funcționalități de pe suprafață:

- PR-ul de lansare către `main`, imediat ce iese din starea de schiță: commitul său de
  îmbinare conține întregul ciclu;
- PR-urile de sincronizare inversă (`main` în următorul `release/vX.Y.Z`) a căror îmbinare
  aduce un fișier de interfață sau una dintre intrările de mai sus;
- PR-ul robotului din `chore/derived-refresh` atunci când modifică
  `config/quality/e2e-timings.json`.

Fiecare chitanță JSON identifică SHA-ul verificat, rularea fluxului de lucru și încercarea.
CLI-ul respinge o nepotrivire între SHA-ul checkout-ului și cel al evenimentului. Testele
fluxului de lucru leagă apartenența la politică de lista `needs` a jobului de verdict, astfel
încât o pistă nouă sau eliminată să nu poată dispărea în mod silențios. Chitanțele acoperă
propriul flux de lucru, nu publicarea, implementarea sau elementele interne ale unui scaner
consultativ existent. Activarea ambelor nume de verificări în regulile ramurii este o
modificare administrativă separată; adăugarea acestor joburi nu protejează de una singură o
ramură.

### Coada de îmbinare

> **2026-11-19: coada de merge Mergify este retrasă** (decizia proprietarului). `.mergify.yml` nu
> mai definește o coadă și refuză comenzile Mergify care fac merge sau rescriu un pull request.
> PR-urile de release sunt integrate manual conform regulilor repository-ului „Require green gates on the active
> release” (`Gate / CI` + `Gate / Quality`) până când omni-queue rulează în modul live, iar după aceea
> prin omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). Gestionarea de către workflow a schițelor Mergify descrisă mai jos
> se află încă în `ci.yml` și `quality.yml`, dar nu mai este deschisă nicio schiță Mergify.

Eticheta `queue` trimite un PR în coada Mergify (`.mergify.yml`). Mergify deschide un PR schiță pe
o ramură `mergify/merge-queue/`, CI rulează selecția completă acolo, iar PR-ul original este integrat
când trec `Gate / CI`, `Gate / Quality` și `Merge integrity (changelog + generated skills)`.

După scoaterea din coadă, un push nu pune întotdeauna PR-ul din nou în coadă. Comentați `@mergifyio queue` pe acesta.

### Editările titlului/corpului PR-ului și redirecționările

`ci.yml`, `quality.yml` și `api-route-typecheck.yml` ascultă evenimentul `pull_request` `edited`,
pe care GitHub îl trimite pentru două lucruri diferite:

- **O modificare a bazei** (o redirecționare, ca la fiecare înghețare a release-ului). Evenimentul conține
  `changes.base`. Rularea validează head-ul pe noua bază exact ca la un `synchronize`, în grupul de
  concurență partajat, astfel încât anulează rularea învechită de pe baza veche.
- **O editare a titlului sau corpului** (`changes.title` sau `changes.body`, fără `changes.base`). Boții fac
  mai multe astfel de editări pentru fiecare pull request: Mergify își scrie rezumatul cozii în schițele
  sale, CodeRabbit își scrie rezumatul, iar aplicația Blacksmith își adaugă subsolul. O astfel de rulare
  folosește propriul grup de concurență (`-metadata-edit-<run_id>`), astfel încât nu poate anula rularea
  reală de pe același head, iar fiecare job este omis, inclusiv `Merge integrity`. Rularea se încheie cu
  `skipped`.

Un eveniment `edited` care nu indică nicio modificare rulează totul.

Un job omis primește numele expresiei sale neevaluate `name:`, astfel încât fiecare job al cărui rezultat
este citit de un consumator după nume (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) are un nume expresiv. Jobul omis al unei rulări de editare nu primește
niciodată numele necesar, iar verificarea rulării reale rămâne cea mai recentă cu acel nume pentru ramură,
regulile ramurii, Mergify și omni-queue. O verificare omisă cu numele necesar ar fi considerată trecută de
regulile ramurii și eșuată de Mergify, ceea ce a scos #18961 din coadă într-un caz (2026-11-04).
omni-queue nu permite unei rulări încheiate cu `skipped` să înlocuiască rulările reale
de pe acel head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Contractul este fixat de `tests/unit/ci-mergify-candidate.test.mjs` și
`tests/unit/merge-queue/workflows.test.mjs`.

### Dovezi păstrate în reductorul de acceptare

`scripts/quality/validate-release-acceptance.mjs` reduce un plan furnizat și manifestele acestuia;
nu stabilește că planul acoperă întregul flux de release.
Rapoartele sale setează explicit `releaseAcceptance: false`, chiar și atunci când planul este
`VERIFIED`. Workflow-ul `release-acceptance.yml` folosește în continuare fixture-uri shadow, nu
chitanțe reale de build, pachetare, pornire sau promovare.

CLI-ul necesită `--evidence-root` pentru a verifica dovezile păstrate. Fișierele sunt rezolvate ca
`<evidence-root>/<artifact_id>/<member>` și li se calculează hash-ul SHA-256. O înregistrare PASS
fără dovezi, un fișier lipsă sau modificat, o cale nesigură ori un symlink împiedică verificarea.
Fișierele lipsă nu sunt echivalente cu jurnale goale de succes. Verificările existente ale SHA/run/attempt
rămân independente: octeții corespunzători nu pot salva o chitanță învechită. Integritatea fișierului nu
dovedește autenticitatea execuției sau promovarea artefactului.

### Inventarul scanării statice

Inventarul versionat de aliasuri npm și apartenența la scanarea statică se află în
`config/quality/gate-manifest.json`. Rulați `npm run check:gate-manifest` pentru a valida numele
scripturilor și comenzile exacte în raport cu `package.json`; adăugările, eliminările și deriva comenzilor
eșuează atât în hook-ul local, cât și în joburile de clasificare a modificărilor din CI.
Un alias nu este un job de workflow, o instanță de matrice sau un caz de test: aceste numărători nu
trebuie prezentate ca interschimbabile.

Folosiți `npm run quality:scan -- --list` sau `npm run quality:scan:fast -- --list`
pentru a inspecta aliasurile selectate fără a le executa. Runner-ul invocă entrypoint-ul npm, astfel
încât runtime-ul său (inclusiv Bun, acolo unde este configurat) este păstrat.
Manifestul înregistrează aliasurile din afara acelor profiluri ca fiind invocate separat, iar
comenzile de mentenanță sunt interzise în profilurile de scanare doar pentru citire.

Aceste profiluri acoperă doar scanarea statică. Ele nu certifică testele produsului,
acoperirea, pachetarea, verificările externe sau acceptarea completă a release-ului unui candidat.
Admiterea în workflow folosește `config/quality/admission-policy.json` asociat și
`scripts/quality/admission-verdict.mjs`. Profilurile release-observer rămân separate;
inspectați independent verificările și chitanțele aplicabile. Comenzile statice complete ale observer-ului
sunt declarate în `config/quality/release-green-static-profile.json`, inclusiv
`audit:deps`, selectarea testelor de mutație și verificările traducerilor. Loader-ul validează comenzile
npm în raport cu package.json și declarațiile CI/Quality modelate; respinge deriva în loc să execute
tokenurile shell ca argumente. Rezultatul obligatoriu SKIP/INCOMPLETE al scannerului nu poate stabili PASS.
Profilul își înregistrează excluderile externe și nu înlocuiește acoperirea găzduită, matricele de teste,
dovezile de pachetare sau de implementare. Inventarul textual de mai jos este o referință, nu o dovadă
că o poartă a rulat efectiv.

Scripturile se află în `scripts/check/` (porți de politică) și `scripts/quality/` (motorul de ratchet).
Sursa de adevăr pentru CI este `.github/workflows/ci.yml`.

### Calea rapidă pentru PR-urile de release (`quality.yml`)

`.github/workflows/quality.yml` completează CI pentru PR-urile către main/release, push-uri către `main`,
evenimente dispatch și grupuri de îmbinare. PR-urile folosesc verificări rapide filtrate după căi. Build-ul
duplicat dezactivat permanent a fost eliminat; verificările reale de build/package/boot rămân în CI.
Suita de teste unitare și vitest rulează doar în CI (`Unit Tests (N/16)` și `Vitest`).

| Job                                              | Domeniu                                                                                                                                                | Blocant                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| `Docs Gates (fast-path)`                         | PR-uri pentru documentație/cod; referințe la documentația API și docs-all                                                                              | Da                           |
| `Fast Quality Gates`                             | PR-uri pentru cod; verificările statice pe care nu le execută niciun job din ci.yml, praguri pentru cod nou, prag TS7, teste surori omise (informativ) | Da                           |
| `Impacted unit tests (TIA shadow)`               | PR-uri pentru cod; testele unitare afectate de modificare, ca dovadă pentru #8084 (în afara `Gate / Quality`)                                          | Nu                           |
| `Merge integrity (changelog + generated skills)` | PR-uri care nu sunt schițe; changelog și sincronizarea skill-urilor generate                                                                           | Da, inclusiv pentru fork-uri |

#### Raport privind testele surori omise

`npm run check:forgotten-sibling-tests` rulează ca pas informativ al `Fast Quality Gates` și reutilizează
resolverul de importuri din spatele hărții impactului testelor.
Pentru fiecare modul de producție modificat, raportează lanțuri deterministe de forma
`changed module/symbol -> static consumer -> candidate sibling test` atunci când testul candidat
lipsește din diff-ul pull request-ului. Rezumatul Markdown și rezultatul JSON sunt păstrate ca
artefact al workflow-ului `forgotten-sibling-tests` pentru calibrare înaintea oricărei activări blocante.

Reexporturile de tip barrel și importurile dinamice sunt doar diagnostice de rezoluție; acestea nu generează niciodată
o constatare blocantă. Excepțiile analizate se află în
`config/quality/forgotten-sibling-allowlist.json`. Fiecare intrare trebuie să identifice consumatorul și testul candidat,
să ofere o justificare specifică și să includă un link către o problemă sau un pull request GitHub. Intrările malformate
eșuează în mod restrictiv. Excepțiile nu pot suprima un test candidat șters sau un diff care adaugă `.skip`/`.todo`;
slăbirea aserțiunilor și alte forme de mascare rămân responsabilitatea verificării independente și blocante
`check:test-masking`.

### Job: `lint`

Rulează pentru modificările de cod din PR-urile acceptate către `main` sau `release/**`. Blochează îmbinarea la eșec.

| Script (`npm run ...`)            | Validează                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Blocant                                     |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | Versiunea Node.js se află în intervalul acceptat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Da                                          |
| `check:cycles`                    | Importuri circulare în tot `src/` + `open-sse/` (bazat pe AST, cu căile `paths` din tsconfig rezolvate). Ieșirea simplă are codul 1 ori de câte ori există orice ciclu (închidere la eroare începând cu #15281) și listează SCC-urile. `check:cycles:ratchet` (ce rulează CI) blochează atunci când numărul depășește plafonul `metrics.cycles` din `quality-baseline.json` — în prezent 14, `direction: down`, astfel încât poate doar să scadă (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da (ratchet)                                |
| `check:boundary`                  | Cuplarea `open-sse → src`: importuri unice fișier-la-fișier din motor către aplicație (`scripts/quality/measure-boundary.mjs`; lista muchiilor reprezintă lista de remediere v4 pentru separarea nucleului/modulelor). Modul simplu = raport consultativ (la fel ca `quality:boundary`). `check:boundary:ratchet` (ce rulează CI, inclusiv în bucla ratchet pentru porțile rapide din `quality.yml`) blochează atunci când numărul depășește plafonul `metrics.boundaryOpenSseToSrc` din `quality-baseline.json` — inițializat la valoarea măsurată 771, `direction: down`; `--update` îl poate doar reduce; relativ la bază în PR-uri (`--base-ref`, vezi mai jos)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da (ratchet)                                |
| `check:route-validation:t06`      | Schemele Zod sunt prezente pe toate rutele (politica de nivel 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Da                                          |
| `check:any-budget:t11`            | Numărul de `@ts-expect-error // any` nu depășește bugetul (catraca de nivel 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                          |
| `check:provider-consistency`      | Fiecare furnizor din `providers.ts` are o intrare corespondentă în `providerRegistry.ts` (și viceversa, în cadrul listei de permisiuni)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                          |
| `check:model-lifecycle`           | Cele trei tabele de rutare întreținute manual rămân consecvente cu instantaneul ciclului de viață inclus în depozit (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nu atribuie scoruri niciunui id retras pe care `REGISTRY` îl poate ruta; fiecare țintă `BUILT_IN_ALIASES` este prezentă în `REGISTRY` și absentă din instantaneul id-urilor retrase; fiecare id retras care se află încă în `REGISTRY` este redirecționat sau listat în `allowedRetiredInCatalog`; iar nicio sursă sau țintă din `DEFAULT_DEGRADATION_MAP` nu apare ca retrasă în acel instantaneu. Acest lucru nu dovedește că un model este furnizat în prezent de un upstream activ. Offline — compară cu `config/quality/model-lifecycle.json`, reîmprospătat manual cu `npm run quality:refresh-model-lifecycle` (rețea; nu este conectat la CI). `allowedRetiredInCatalog` este un mecanism de reducere progresivă: adăugați o intrare doar împreună cu un issue de urmărire.                                                                                                                                                                                                          | Da                                          |
| `check:fetch-targets`             | Fiecare `fetch("/api/...")` din `src/` de pe partea de client se rezolvă la un `route.ts` real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                          |
| `check:deps`                      | Toate dependențele care pot fi instalate cu `npm install` din fiecare `package.json` din depozit se află în `dependency-allowlist.json`; pachetele noi fără versiune fixată sau pachetele slopsquatted sunt semnalate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                          |
| `audit:deps`                      | Auditul `npm audit` al tuturor celor cinci fișiere lock independente (rădăcină, Electron, pluginurile OpenCode v1/v2 și furnizorul). Recomandările de severitate ridicată și critică blochează un pull request care modifică un `package.json` sau `package-lock.json` al acestor rădăcini, precum și fiecare rulare care nu este un pull request (execuția nocturnă Release-Green deschide base-red); celelalte pull request-uri primesc un avertisment. Excepțiile revizuite, cu expirare, din `config/quality/dependency-audit-exceptions.json` (partajate cu `check:vuln-ratchet`) pot acoperi recomandările listate, necritice, ale unui pachet utilizat exclusiv pentru dezvoltare; consultați „Excepții pentru recomandările privind dependențele” mai jos. Auditurile lipsă sau eșuate sunt INCOMPLETE și blochează. Hashurile fișierelor lock și rapoartele pentru fiecare domeniu sunt păstrate.                                                                                                                                                                                                                                                    | Da                                          |
| `check:lockfile`                  | Integritatea `package-lock.json` — registru https, hash-uri de integritate, fără suprascrieri ale gazdei                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                          |
| `check:licenses`                  | Listă de licențe SPDX permise pentru dependențele de producție                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                          |
| `check:tracked-artifacts`         | Fără artefacte de compilare / legături simbolice `node_modules` comise (rulează și în pre-commit-ul husky; pre-push este intenționat simplificat — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                          |
| `check:ai-attribution`            | Fără trailer `Co-Authored-By` generat de AI/bot sau subsol de generare AI în commit-urile PR-ului, în titlu sau în corp — Regula strictă #16 (în bucla fast-gates din `quality.yml` pentru PR→`release/**` — citește payload-ul evenimentului, nu face nimic în afara PR-urilor — și un pas destinat exclusiv PR-urilor în lint-ul din `ci.yml` pentru PR→`main`; de asemenea, hook-ul `commit-msg` al husky; coautorii umani sunt permiși; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `check:vitest-exclusions`         | Fiecare excludere Vitest indică un issue de urmărire și apare în `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                          |
| `check:file-size`                 | Fișierele sursă (`.ts`/`.tsx` din `src/`, `open-sse/`, `electron/`, `bin/`) rămân în limita `cap`, iar fișierele de test (`*.test.ts(x)`) în limita `testCap`; fișierele înghețate în `file-size-baseline.json` (`frozen` / `testFrozen`) nu trebuie să depășească dimensiunea înregistrată                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                          |
| `check:error-helper`              | Răspunsurile de eroare din executori/handleri folosesc `buildErrorBody()` / `sanitizeErrorMessage()` (Regula strictă nr. #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Da                                          |
| `check:migration-numbering`       | Numele fișierelor de migrare: seria veche `001`–`241` este înghețată, iar fișierele noi sunt `YYYYMMDDHHMMSS_<description>.sql`. Comparativ cu baza PR-ului, respinge o migrare eliminată, una redenumită fără o intrare de compatibilitate și una aflată într-o ordine incorectă sau modificată, al cărei schemă finală nu este comutativă. Rulează și în hook-ul husky pre-commit atunci când commit-ul include un fișier din `src/lib/db/migrations/` (verifică doar numele, duplicatele și seria înghețată; comparația cu baza rămâne în CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `check:public-creds`              | Niciun `client_id`/`client_secret` OAuth literal sau cheie web Firebase în afara `publicCreds.ts` (Regula strictă nr. #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da                                          |
| `check:db-rules`                  | Niciun SQL brut în afara modulelor din `src/lib/db/`; niciun import de tip barrel din `localDb.ts` (Regulile stricte nr. #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                          |
| `check:known-symbols`             | Executorii furnizorilor, strategiile de rutare și translatorii înregistrați în tabelele lor de dispatch corespund fișierelor de pe disc — fără simboluri orfane sau nedeclarate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                          |
| `check:route-guard-membership`    | Fiecare rută care lansează un proces copil este clasificată de `isLocalOnlyPath()` (Regulile stricte nr. #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                          |
| `check:test-discovery`            | Fiecare fișier `*.test.ts` / `*.spec.ts` din depozit este colectat de cel puțin un executor de teste (mecanism de restrângere: lista fișierelor orfane din `test-discovery-baseline.json` poate doar să se micșoreze)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                          |
| `check:test-tla-order`            | Niciun fișier `node:test` din `tests/unit` nu înregistrează un test, întâlnește un `await` de nivel superior, apoi înregistrează alte teste (#18045; mecanism de restrângere: `test-tla-order-allowlist.json` poate doar să se micșoreze)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                          |
| `check:agent-skills-sync`         | Artefactele generate pentru competențele agenților corespund catalogului lor sursă (fără divergențe). Modul de lansare verifică fiecare competență; un PR de funcționalitate (modul `pr`) verifică doar competențele al căror text generat este modificat — consultați [Fișiere generate și linii de bază derivate](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `check:provider-asset-provenance` | Siglele/resursele furnizorilor au o intrare de proveniență înregistrată                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `lint:json`                       | Fișierele de configurare JSON sunt analizate sintactic și respectă regulile de lintare ale depozitului                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `typecheck:core`                  | Compilarea TypeScript fără erori (doar avertismentele sunt informative)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Da                                          |
| `typecheck:noimplicit:core`       | Strict `noImplicitAny` — orientat spre viitor; multe puncte de apel preexistente au încă nevoie de adnotări                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | **Consultativ** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` limitat la `src/app/(dashboard)/**` (#7033) — lista permisă selectată de 27 de fișiere a `typecheck:core` nu include niciun TSX din dashboard, iar `next build` nu verifică niciodată tipurile acestora (`next.config.mjs` setează `ignoreBuildErrors: true`), astfel că regresiile de identificatori orfani de acolo (#6625/#6909) erau invizibile pentru CI. Compară diferențele cu o bază de referință înghețată, per fișier/cod TS (`config/quality/dashboard-typecheck-baseline.json`, folosind același tipar de aplicare a învechirii ca `check:known-symbols`) — doar erorile NOI care depășesc numărul din baza de referință eșuează verificarea; micșorează treptat numărul cu `--update` când o eroare preexistentă este remediată.                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                          |
| `check:build-typecheck`           | Verificare a tipurilor pentru producție la nivelul întregii aplicații, peste `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), suprafață pe care lista permisă de 27 de fișiere a `typecheck:core` și verificarea dashboardului nu o acoperă. Compară diferențele cu `config/quality/build-typecheck-baseline.json`; un număr per (fișier, cod) nou sau mărit eșuează, iar un număr redus îți cere să îl micșorezi treptat. `--update` refuză să ruleze cât timp execuția conține o pereche nouă sau mărită, cu excepția cazului în care este transmis `--force-regressions`, și refuză un fișier devenit recent silențios dacă nu este transmis `--force-nocheck`, astfel încât extinderea bazei de referință pentru a obține un rezultat pozitiv și acordarea unei tăceri permanente sunt două acțiuni deliberate distincte. Un simplu `--force` este respins. De asemenea, scanează domeniul buildului pentru `@ts-nocheck` în raport cu `config/quality/ts-nocheck-baseline.json`, deoarece un fișier care îl folosește nu raportează deloc diagnostice și, altfel, ar fi invizibil pentru orice verificare. | Da                                          |

#### Două programe de verificare a tipurilor oferă răspunsuri diferite

`typecheck:core` și `check:build-typecheck` compilează programe diferite, cu opțiuni
diferite, iar același fișier poate fi curat într-unul și plin de erori în celălalt.

`tsconfig.build.json` setează `"strict": false`, astfel încât `noImplicitAny` este dezactivat. Configurația core
compilează o listă permisă selectată de 27 de fișiere, cu opțiuni mai stricte, și
urmează graficul de importuri al fiecărei intrări, astfel încât fișierele care nu apar
niciodată în programul de build sunt totuși verificate acolo.

Consecința este importantă atunci când judeci dacă un fișier este tipizat: **zero diagnostice
în `check:build-typecheck` nu înseamnă zero**. Eliminarea lui `@ts-nocheck` din 26
de fișiere a arătat că 23 dintre ele erau curate în programul de build; șaisprezece
dintre acestea au scos la iveală aproximativ 120 de erori implicit-any în cel strict.
Verifică-le pe ambele înainte de a considera un fișier curat.

### Job: `quality-gate`

Rulează după `lint` (citește raportul ESLint al jobului de lint), în paralel cu fragmentele de unit
și cu `test-coverage`: nu așteaptă finalizarea acoperirii. Blochează îmbinarea la eșec.

| Script                       | Validează                                                                                                                                                                                      | Blocant                   |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Emite `quality-metrics.json` (numărul de avertismente/erori ESLint din raportul jobului de lint, acoperirea UI OpenAPI și i18n; niciun raport de acoperire în acest job)                       | Da (în amonte de ratchet) |
| `quality:ratchet`            | Fiecare metrică din `quality-baseline.json`, cu excepția `coverage.*`, nu a regresat (`--allow-missing --except coverage.`; avertismentele ESLint ≤ valoarea de bază)                          | Da                        |
| `check:duplication`          | Duplicarea codului (jscpd@4) nu depășește valoarea de bază din `quality-baseline.json`                                                                                                         | Da                        |
| `check:complexity`           | Complexitatea ciclamatică la nivel de fișier nu depășește limita (regula de bază ESLint `complexity` + `max-lines-per-function`)                                                               | Da                        |
| `check:cognitive-complexity` | Ratchet pentru complexitatea cognitivă (`eslint-plugin-sonarjs`) — o execuție ESLint separată; CI le rulează pe ambele reunite în pasul unic `check:complexity-ratchets`                       | Da                        |
| `check:dead-code`            | Ratchet-ul exporturilor/fișierelor neutilizate (knip) nu regresează față de valoarea de bază                                                                                                   | Da                        |
| `check:compression-budget`   | Bugetul benchmarkului de comprimare — pragurile minime ale economiilor de tokeni pentru fiecare motor nu trebuie să regreseze                                                                  | Da                        |
| `check:type-coverage`        | Ratchet-ul procentului de cod tipizat (`type-coverage`) nu regresează; în mare parte subsumează `typecheck:noimplicit:core`                                                                    | Da                        |
| `check:codeql-ratchet`       | Numărul alertelor CodeQL deschise nu regresează (citește prin `gh api`; omitere controlată fără token) — periodicitatea reîmprospătării și declanșatorul manual: vezi „Ratchet CodeQL” mai jos | Da                        |
| `check:type-scale-ratchet`   | Scala tipurilor Kit: dimensiunile sub 12 px și `font-bold` din `src/` doar scad (`typeScaleSubFloorSizes`, `typeScaleFontBold`); de asemenea, în hook-ul de pre-commit                         | Da                        |

#### Ratchet-ul acoperirii rulează în `test-coverage`

Metricile `coverage.*` din `quality-baseline.json` nu sunt evaluate în `quality-gate`. Jobul
`test-coverage` („Acoperire”) le evaluează singur, imediat după pasul care construiește raportul
combinat (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` păstrează metricile al căror nume începe cu prefixul, iar `--except <prefix>`
  păstrează toate celelalte metrici (`scripts/quality/lib/metric-filter.mjs`). Cu `--only coverage.`
  colectorul citește rezumatul acoperirii și nimic altceva: fără parcurgere ESLint și fără artefact
  de lint, astfel încât `test-coverage` nu depinde de `lint`.
- Execuția din `test-coverage` este strictă: nu are `--allow-missing`, astfel încât o metrică
  `coverage.*` din valoarea de bază pe care raportul nu o conține eșuează jobul. Un filtru care nu
  selectează nicio metrică din valoarea de bază (o greșeală de scriere în prefix) se încheie cu 2
  în loc să treacă cu zero metrici.
- Fiecare metrică din valoarea de bază este evaluată de exact unul dintre cele două joburi;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` citește valoarea de bază și `ci.yml` și
  eșuează când cele două secțiuni se suprapun sau lasă o metrică neacoperită.

De ce este împărțit: `quality-gate` trebuia anterior să aștepte `test-coverage` doar pentru a citi
rezumatul acoperirii, ceea ce plasa întregul job la finalul căii critice CI, iar `--allow-missing`
transforma absența raportului de acoperire într-un ratchet al acoperirii omis. Ratchet-urile
deterministe rulează acum indiferent de ceea ce se întâmplă cu shard-urile unitare sau cu jobul de
acoperire. O regresie a acoperirii eșuează jobul `test-coverage` (verificarea „Acoperire”), nu mai
eșuează „Quality Ratchet”.

#### Acoperirea unitară: combinată pentru fiecare shard

Fiecare shard `test-unit` își combină propria acoperire V8 brută, iar `test-coverage` combină cele 16
rezultate în raportul care decide. La fiecare eveniment (o cerere de modificare, un push, un
candidat omni-queue, `merge_group`, o expediere):

- fiecare shard rulează suita cu acoperire V8 brută, o sigilează (`prepare-v8-coverage.mjs pack`),
  combină artefactul sigilat într-un agregat parțial (`prepare-v8-coverage.mjs merge-shard`,
  cu admiterea, verificarea și combinarea pe care le folosește `prepare`) și îl încarcă drept
  `coverage-partial-<attempt>-<shard>`. Parțialul conține manifestul brut sigilat din care a fost
  combinat (`pack-manifest.json`, byte cu byte). Un shard reușit nu încarcă nimic altceva; un shard
  eșuat își încarcă în continuare fișierele brute ca `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` selectează producătorul fiecărui shard cu `select-v8-coverage.mjs <receipt> 16
partial` (cea mai recentă încercare a shard-ului, reușită, cu pașii de împachetare, combinare și
  încărcare finalizați: regula urmată de artefactele brute, conform propriei politici de recepție
  `v8-shard-partial-provenance-v1`), descarcă aceste 16 parțiale după ID-ul artefactului, le combină
  (`prepare-v8-coverage.mjs combine`) și generează raportul c8 cu pragurile și ratchet-ul acoperirii de mai sus.

Eșuează în mod implicit. `combine` oprește activitatea înainte ca c8 să ruleze atunci când lipsește un partial, acesta aparține unei alte încercări, rulări sau unui alt candidat, a fost modificat (hash-ul împachetat sau brut), este un artefact brut sub numele unui partial, nu este unul ales de receipt, a fost îmbinat sub o altă rădăcină de checkout decât celelalte sau declară intrări brute, octeți ori surse de candidat diferite de manifestul sigilat pe care îl conține. `prepare` și `merge-shard` refuză un partial sub numele unui artefact brut, iar fiecare shard așteptat trebuie să aducă acoperire instrumentată. Verificarea față de manifestul sigilat este declarativă: dovedește că partial-ul și manifestul pe care îl conține sunt în acord, nu că partial-ul a fost format din acele fișiere brute, astfel încât un partial falsificat și sigilat din nou cu un manifest corespunzător trece, la fel cum trecea anterior un artefact brut falsificat. `tests/unit/build/v8-shard-partials.test.mjs` și
`tests/unit/build/v8-partial-selection.test.mjs` fixează refuzurile;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fixează fluxul de lucru și își rulează pașii cap-coadă.

Măsurat în rulările reale (46251359087 și 46277472990): un partial ocupă 25–29 MB, în timp ce artefactul brut al shard-ului ocupa 2,6–2,8 GB. Un shard rulează cu 40–70 s mai mult: `merge-shard` durează
55–90 s, iar încărcarea brută pe care o înlocuiește dura 15–26 s. Cel mai lent shard măsurat cu îmbinarea inclusă a durat 27,8 minute, cu aproximativ 7 sub limita de 35 a `test-unit` (la fiecare eveniment). Pasul de îmbinare are două limite, astfel încât o îmbinare blocată eșuează pasul, iar shard-ul își păstrează în continuare fișierele brute: comanda rulează sub `timeout --kill-after=30s 300` în shell-ul activității, iar limita de 6 minute `timeout-minutes` a pasului rămâne mecanismul de rezervă al agentului executor. Doar limita agentului nu s-a declanșat când shard-ul 3 al candidatului b156 s-a blocat (activitatea 142010779551, anulată la limita activității, 30 de minute mai târziu). Heap-ul său este de 2048 MB pentru fiecare izolat V8: firul principal și până la 4 fire de verificare rămân în limita celor 16 GB ai executorului, în timp ce 8192 MB pentru fiecare permiteau 40 GB. Timpul este recuperat în `test-coverage`: acesta nu mai descarcă artefactele brute (126–259 s; 211 MB de partial-uri în loc de 21,8 GB), nu mai eliberează mai întâi discul executorului (52–147 s; un executor găzduit avea 87 GB liberi înainte de rularea acelui pas) și nu mai rulează îmbinarea brută, care făcea ca Merge + report + gate să dureze 711–764 s; `combine` a durat 26–29 s.

**O schimbare în cifre.** Îmbinarea per-shard este în acord cu îmbinarea completă a fiecărei intrări brute în privința numărului de execuții la fiecare offset al fiecărei funcții (87.079 de funcții comparate în acea rulare, niciuna cu un număr diferit), precum și în privința instrucțiunilor, liniilor și funcțiilor, care au fost identice. Nu este însă în acord în privința modului în care sunt imbricate intervalele adiacente: biblioteca de îmbinare unește intervalele adiacente cu același număr la fiecare pas, astfel încât imbricarea depinde de ordinea în care se întâlnesc eșantioanele, iar c8 numără câte o ramură pentru fiecare interval. În acea rulare, îmbinarea per-shard a numărat cu 1.360 mai multe ramuri acoperite și cu 1.359 mai multe ramuri în total: 84,86% a devenit 84,93% (+0,07 puncte). Este o deplasare unică a metodei, nu zgomot: reordonarea acelorași intrări ale îmbinării complete a modificat numărul ramurilor cu cel mult 5 din 10.838 într-un eșantion de 159 de fișiere brute. Pragul de acoperire nu se deplasează din această cauză:
`coverage.branches` (valoarea de bază 65,08, direcția în sus) eșuează doar la o scădere, iar `--require-tighten`
este consultativ în timp ce `_policy.requireTighten` este `false` (faza de viteză). Valoarea de bază este remăsurată de versiune, niciodată de această modificare.

**Cum a fost decisă schimbarea.** Până la schimbare, îmbinarea per-shard rula în umbră pe pull request-uri, alături de îmbinarea completă, iar `scripts/ci/compare-v8-coverage-shadow.mjs` le compara pe cele două
(artefactul `coverage-shadow-compare`, păstrat 14 zile). Proprietatea `acceptable` cerea, de asemenea, ca totalurile ramurilor să rămână în limitele zgomotului de ordine măsurat (0,05% din referință), pe care diferența de imbricare de mai sus o depășește prin construcție, astfel încât criteriul schimbării este `equivalent`: aceleași intrări, scripturi, funcții și hărți sursă, același număr la fiecare offset, iar instrucțiunile, liniile și funcțiile sunt identice. Îmbinarea completă
(`prepare`, pe care `select-v8-coverage.mjs` încă o furnizează când nu este numit niciun tip) și comparația rămân disponibile pentru utilizare locală: îmbinați aceleași artefacte brute sigilate în ambele moduri și comparați rezultatele.

**Limită cunoscută.** Un partial nu conține dovezi despre transformare, astfel încât `combine` nu poate proiecta dispunerea unei surse dintr-un shard peste cea a altuia: refuză din start partial-urile îmbinate sub rădăcini de checkout diferite (`partial-checkout-roots-differ`). Executorii găzduiți fac checkout într-o singură cale, astfel încât shard-urile de acolo nu diferă niciodată. Variabila de repository care trimite shard-urile de test ale unui pull request către sloturile autogăzduite (dezactivată din 2026-10-28) le rulează sub căi diferite: dacă este activată, activitatea Coverage a fiecărui astfel de pull request eșuează cu acel refuz până când partial-urile vor conține aceste dovezi (`docs/ops/RUNNER_BOX.md`).

Se cunoaște un caz care modifică numerele de execuții: un eșantion la nivel de funcție (fără detalii despre blocuri) care conține un număr. V8 raportează funcții fără detalii despre blocuri doar atunci când nu au rulat, iar în 171 de mii de eșantioane reale de funcții nu a apărut niciunul cu un număr; îmbinarea incrementală ar păstra numărul primelor două astfel de eșantioane, astfel încât rezultatul ar depinde de eșantioanele care se întâlnesc primele.

### Activitate: `quality-extended`

Activitate mixtă, fără `continue-on-error` la nivelul activității: un pas care transmite `--ratchet` eșuează activitatea la o regresie măsurată față de `quality-baseline.json`. Doar `check:circular-deps` și pasul de instalare al scannerului sunt consultative (`continue-on-error: true` la nivelul pasului). Scanerele externe se instalează prin `gh release download`; `check:secrets` se auto-omite (cod de ieșire 0) când gitleaks lipsește, în timp ce `check:vuln-ratchet`, `check:workflows` și `check:openapi-breaking` eșuează în mod implicit când măsurătoarea lor lipsește.

| Script                   | Validează                                                                                                                                                                                                                                 | Blocare                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `check:circular-deps`    | Nu există dependențe circulare (dpdm)                                                                                                                                                                                                     | **Consultativ**                                 |
| `check:bundle-size`      | Dimensiunea bundle-ului nu depășește limita; o dimensiune care nu poate fi măsurată eșuează, de asemenea                                                                                                                                  | **Blocare cu --ratchet**                        |
| `check:secrets`          | Scanarea secretelor (gitleaks) — este omisă dacă binarul lipsește                                                                                                                                                                         | **Blocare cu --ratchet**                        |
| `check:vuln-ratchet`     | Vulnerabilitățile dependențelor (osv-scanner) nu regresează — `--ratchet` eșuează ca INCOMPLETE (cod de ieșire 2) dacă nu au fost măsurate                                                                                                | **Blocare cu --ratchet**                        |
| `check:workflows`        | Lint pentru workflow-uri (actionlint + zizmor); scanerele lipsă/defecte, rapoartele nevalide sau baseline-ul ratchet lipsă eșuează ca INCOMPLETE. Problemele valide urmează politica strictă/consultativă/ratchet selectată               | Execuție necesară; blocare zizmor ratchet în CI |
| `check:openapi-breaking` | Contractul API public față de commit-urile de evenimente fixate (merge-base-ul PR-ului, versiunea anterioară la push, baza grupului de merge; pentru checkout programat/manual, primul părinte); măsurarea necesară eșuează în mod închis | **Blocare cu --ratchet**                        |

### Jobul: `docs-sync-strict`

Rulează pentru modificări ale documentației sau codului în PR-urile admise către `main` sau `release/**`. Blochează efectuarea merge-ului la eșec.  
Jobul `docs-gates` din `quality.yml` rulează, de asemenea, `check:docs-all` pentru aceste modificări.

| Script                         | Validează                                                                                                                                                                           | Blocare                    |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check:docs-all`               | Meta-gate care rulează secvențial cele 6 sub-gate de mai jos                                                                                                                        | Da                         |
| ↳ `check:docs-sync`            | Consistența versiunilor CHANGELOG și OpenAPI, oglinzi stricte `llm.txt` atunci când PR-ul modifică rădăcina și verificări complete ale oglinzilor în modul release                  | Da                         |
| ↳ `check:docs-counts`          | Numărători în proză (numărul de furnizori, numărul de migrări etc.). Două moduri: `pr` pentru PR-urile de funcționalități, `release` în rest — vezi „Valori derivate” mai jos       | Da                         |
| ↳ `check:env-doc-sync`         | Fiecare variabilă de mediu din `.env.example` este documentată într-un tabel din documentație și invers                                                                             | Da                         |
| ↳ `check:deprecated-versions`  | Semnalează versiunile atribuite explicit lui OmniRoute (3.6.x și anterioare). Ignoră datele.                                                                                        | Doar cu `--strict`         |
| ↳ `check:doc-links`            | Legăturile markdown interne din documentație indică fișiere reale (forma `[text]`/`(path)`)                                                                                         | Da                         |
| ↳ `check:fabricated-docs`      | Rutele, variabilele de mediu, comenzile CLI, numele hook-urilor și căile de fișiere citate în documentație există în baza de cod. Gate strict prin `--strict`; eșec soft fără flag. | Da (prin `--strict` în CI) |
| `check:cli-i18n`               | Cheile CLI `t()` există în `bin/cli/locales/en.json` (ambele moduri); paritatea pt-BR / zh-CN / zh-TW cu `en.json` doar în modul release                                            | Da                         |
| `check:openapi-coverage`       | Specificația OpenAPI acoperă cel puțin pragul ratchet pentru rutele reale                                                                                                           | Da                         |
| `check:openapi-security-tiers` | Adnotările nivelurilor de securitate din `openapi.yaml` sunt consecvente cu clasificările din `routeGuard.ts`                                                                       | **Consultativ**            |
| `check:openapi-routes`         | Fiecare cale din `openapi.yaml` corespunde unui `route.ts` real (împotriva halucinațiilor)                                                                                          | Da                         |
| `check:docs-symbols`           | Fiecare referință `/api/...` din `docs/**/*.md` corespunde unui `route.ts` real (împotriva halucinațiilor)                                                                          | Da                         |
| `i18n translation drift`       | Oglinzile `docs/i18n/**` față de `.i18n-state.json` — consultativ pe PR-uri (oglinzile sunt reîmprospătate de valul de traduceri), strict la push și în execuțiile nocturne         | **Consultativ** pe PR-uri  |

#### Oglinzile traducerilor sunt fișiere derivate (modul PR vs modul release)

Valul de traducere (`docs/i18n-*` / `chore/i18n-*`, inclusiv
`i18n-mirror-refresh.yml` programat) și reîmprospătarea versiunii rescriu oglinzile traduse și `.i18n-state.json`.
PR-urile de funcționalități care modifică `llm.txt` din rădăcină includ în commit și copiile sale mecanice. Porțile oglinzilor
își determină modul prin `scripts/check/lib/gateMode.mjs` în această ordine: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, apoi evenimentul Actions. Rulările locale folosesc implicit `release`.

- `check:docs-sync` rulează fiecare verificare în modul release. Modul PR verifică versiunile din package.json/OpenAPI, titlurile din CHANGELOG-ul rădăcină și documentația înlocuită. O ramură head declarată drept autor de traduceri în `config/quality/derived-paths/*.json` rulează ambele verificări ale oglinzilor în mod strict. Un PR care modifică `llm.txt` sau copiile sale rulează verificarea strictă pentru `llm.txt`, iar un PR care modifică oglinzile CHANGELOG traduse rulează verificarea strictă pentru CHANGELOG. Ambele joburi pentru documentație folosesc primul părinte al commitului de merge al PR-ului din Actions ca bază pentru diferențe. Când un PR modifică `llm.txt` din rădăcină, rulează
  `node scripts/i18n/sync-llm-mirrors.mjs` și include rezultatul în commit împreună cu modificarea din rădăcină. Pentru celelalte
  PR-uri, verificarea de consistență tolerează diferențele moștenite ale `llm.txt` atunci când fiecare oglindă există,
  își păstrează separatorul `---` și conține fie corpul din rădăcină, fie corpul comun majorității oglinzilor.
- `check:pr-derived-paths` permite aceste copii mecanice alături de o modificare a `llm.txt` din rădăcină atunci când copiile incluse în commit corespund rezultatului copierii pornind de la versiunile de bază, inclusiv antetele locale. Celelalte traduceri urmează regulile existente pentru familiile derivate.
- Hook-ul pre-commit rulează `check-docs-sync.mjs --mode=pr`, deoarece o rulare locală simplă folosește implicit modul release, în care o oglindă învechită moștenită din bază ar bloca fiecare commit ulterior până la rularea valului de traducere. Aceeași regulă se aplică oricărei porți care ține cont de mod și este rulată de un hook Husky, hook-ul transmițând `--mode=pr`, iar rulările în modul release furnizând verdictul strict.
- Testele unitare pentru conținutul oglinzilor (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — modul release verifică fiecare locală. Modul PR verifică doar oglinzile care sunt
  actualizate față de sursa în limba engleză conform `.i18n-state.json` (hash-ul întregului fișier sau hash-ul înregistrat al secțiunii fixate de test) și le omite pe cele învechite, indicând un motiv. Verificările de proveniență `target_hash` rulează pentru fiecare locală în ambele moduri. Actualitatea este determinată pentru fiecare secțiune `## `,
  unitatea `run-translation.mjs` calculează hash-ul; o secțiune lungă (inventarul porților din acest fișier reprezintă aproximativ jumătate din acesta) înseamnă că orice modificare din ea lasă oglinzile respective învechite, iar aserțiunile lor în modul PR sunt omise până la următorul val. Un anchor pe care sursa în limba engleză nu îl mai conține revine la comparația întregului fișier.
- `i18n translation drift` — consultativ pe PR-uri, strict la push, noaptea și la tăierea versiunii, astfel încât o oglindă învechită să nu poată fi livrată într-o versiune.

`scripts/i18n/sync-llm-mirrors.mjs` (exportat și ca `syncLlmMirrors()`, cu `--dry-run`)
rescrie oglinzile `llm.txt` în PR-ul care le modifică sursa. Reîmprospătarea versiunii, valul de traducere și
`i18n-mirror-refresh.yml` programat îl rulează de asemenea. Reîmprospătarea programată detectează diferențele moștenite cu o rulare de probă și sincronizează copiile înainte de `check:docs-all`.

Cele douăsprezece SVG-uri README din `docs/diagrams/` sunt generate (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` le regenerează pe toate). Fiecare are un test unitar de comparare la nivel de octeți
(`tests/unit/docs/readme-*-svg.test.ts`, jobul `test-unit`) care eșuează când fișierul inclus în commit este învechit în modul release; într-un PR, `check:generated-artifacts` evaluează un SVG modificat de PR, iar diferențele bazei sunt lăsate reîmprospătării versiunii (vezi [Fișiere generate și baze derivate scrise la lansare](#generated-files-and-derived-baselines-written-at-release)) — iar `check:docs-counts` citește numerele canonice din nodurile lor `<text>` — motiv pentru care etapa de conturare păstrează fiecare șir conturat în fișier ca `<text>` invizibil. Verificarea numerelor canonice SVG citește fișierele enumerate în
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, precum și `public/images/tier-flow-dark.svg` și `tier-flow-light.svg`;
afirmațiile free-forever, catalog-entry, recurring-pool și scoring-factors citesc de asemenea
`promise-pillars.svg`, `free-tier-budget.svg` și `strategies-grid.svg`. Numerele pe care acești
generatori le desenează (totalul furnizorilor, instrumentele MCP, strategiile de rutare, furnizorii free-forever, …) provin
din instantaneul de fapte `docs/reference/derived-facts.json`, prin `scripts/docs/readmeFacts.mjs`,
nu din literali, astfel încât regenerarea unei diagrame pe orice ramură reproduce fișierul inclus în commit.
`free-tier-budget.svg` își desenează rândurile din același instantaneu (`code.freeTierBudget`, rezumatul catalogului
înregistrat de sondajul de fapte), astfel încât o modificare a `FREE_MODEL_BUDGETS` ajunge pe card la următoarea reîmprospătare, în loc să înroșească CI.

### Valori derivate: modurile porților `pr` și `release`

Un PR de funcționalitate nu scrie niciodată o valoare care depinde de starea bazei: numărul de furnizori, migrări,
instrumente MCP și strategii, numerele SVG-urilor README, instantaneul de fapte. Un singur pas le recalculează pe toate,
`npm run release:refresh-derived`, rulat de versiune și de PR-ul nocturn de reîmprospătare
a valorilor derivate. Prin urmare, **între versiuni baza rămâne în urmă față de codul activ în mod intenționat**, iar o
poartă sau un test care ar compara arborele cu codul activ ar fi roșu la fiecare PR după ce un frate
a adăugat un furnizor. Porțile care evaluează valorile derivate rulează în unul dintre cele două moduri,
determinate de `scripts/check/lib/gateMode.mjs` (prima potrivire câștigă):

1. `--mode=pr|release` în linia de comandă;
2. variabila de mediu `OMNIROUTE_GATE_MODE` (`pr` sau `release`);
3. automat, pe baza evenimentului GitHub Actions: un `pull_request` al cărui head nu este `release/v*`,
   un `merge_group` sau un push către `omni-queue/**` → `pr`; orice altceva (push, schedule,
   dispatch, PR-ul de release `release/v* → main`, orice rulare locală) → `release`.

Ce face ca `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) să eșueze în fiecare mod:

| Mod       | Eșuează                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Necesită datele reale |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Fiecare verificare, cu egalitate strictă față de datele colectate din arbore (comportamentul pe care poarta l-a avut dintotdeauna): un număr învechit, o versiune, un prag minim de acoperire sau un număr SVG reprezintă o abatere STRICTĂ                                                                                                                                                                                                                                         | Da                    |
| `pr`      | Doar ceea ce a modificat schimbarea, comparat cu baza PR folosind aceiași extractori de afirmații: (1) o valoare gestionată care nu exista în bază pentru verificarea și fișierul respectiv („PR-ul a editat un număr gestionat — restaurați linia la textul din bază”); (2) o afirmație obligatorie prezentă în bază, dar eliminată din head. Invariantele de conținut care nu necesită date rulează ca în modul release; verificările doar pentru release sunt enumerate și omise | Nu                    |

Fișierele cu instrucțiuni pentru agenți nu conțin niciun număr derivat: `AGENTS.md`, `llm.txt` (și
copiile sale `docs/i18n/*/llm.txt`), fork-ul bs al `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` și fiecare `skills/*/SKILL.md` indică sursa (de exemplu
`ROUTING_STRATEGY_VALUES` din `src/shared/constants/routingStrategies.ts`) și, în schimb, indică
`npm run facts`. Invariantă „Fără numere derivate (fișier cu instrucțiuni pentru agenți …)” eșuează
pentru orice număr de acolo (furnizori, migrări, instrumente și domenii MCP, strategii de rutare,
factori de scor, pachete de moduri) în ambele moduri, astfel încât reîmprospătarea pentru release
nu trebuie să rescrie niciun fișier de instrucțiuni.

În modul `pr`, ramurile care scriu pot edita valori gestionate: `chore/derived-*` (PR-ul de
reîmprospătare nocturnă), `release/v*` și valurile de traducere `docs/i18n-*` și `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Loturile din coadă (`merge_group`, schițele Mergify,
`omni-queue/**`) nu sunt evaluate din nou: acestea însumează PR-uri pe care poarta le-a evaluat
deja individual.

Coduri de ieșire: `0` curat · `1` abatere STRICTĂ (sau abatere soft cu `--strict`) ori încălcare a
unei valori gestionate · `2` infrastructură — datele din cod nu au putut fi colectate (sonda tsx a
eșuat sau a expirat; limita de timp este `OMNIROUTE_FACTS_TIMEOUT_MS`, implicit 600000 ms) sau, în
CI, baza diferenței PR nu a putut fi rezolvată. Codul de ieșire 2 nu reprezintă niciodată o
divergență a documentației: rulați din nou jobul sau remediați mediul.

Unde rulează fiecare mod:

| Unde                                                                                                                    | Mod                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR de funcționalitate — jobul `ci.yml` `docs-sync-strict`, pasul `quality.yml` „Docs accuracy”                          | `pr` (automat); jobul transmite baza ca `BASE_SHA` și face checkout cu `fetch-depth: 2`                                                                                                                                    |
| `merge_group`, candidații `omni-queue/**`, lista completă de verificări a trenului de îmbinare                          | `pr`                                                                                                                                                                                                                       |
| PR de lansare (`release/v* → main`), push-uri, rulări programate și manuale                                             | `release`                                                                                                                                                                                                                  |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                            | Elementele HARD rulează cu `OMNIROUTE_GATE_MODE=pr` („a întrerupt baza?”); elementul DRIFT `derived-refresh` rulează `npm run release:refresh-derived -- --check` (vizualizare strictă, nu deschide niciodată un base-red) |
| Release (`/generate-release`, fazele 0a și 1; conectarea skill-ului este o modificare separată, aprobată de proprietar) | `npm run release:refresh-derived` scrie fișierele derivate; apoi propriile verificări ale PR-ului de lansare rulează în modul `release`                                                                                    |
| `nightly-derived-refresh.yml` (zilnic, cel mai recent `release/vX.Y.Z`, omis în timpul release-freeze)                  | `npm run release:refresh-derived -- --profile=nightly`; la o diferență, păstrează deschis UN SINGUR PR din `chore/derived-refresh`; nu face niciodată merge                                                                |

Comenzile din spatele acestui mecanism:

- `npm run facts` afișează fiecare număr derivat ca JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` afișează o singură valoare, iar `--snapshot` citește snapshot-ul
  comis în locul arborelui live. Se încheie cu codul 2 când faptele nu pot fi colectate.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recalculează fișierele
  derivate într-o singură trecere, în această ordine (ID-urile pașilor pentru `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot-ul), `docker-pulls`, `numbers`
  (planul de rescriere al verificării numărătorilor aplicat documentației, apoi transferat în oglinzile
  `docs/i18n/`), `readme-diagrams`, `skills` (fișierul `SKILL.md` generat), `e2e-timings` (omis până când
  arborele include `syncE2eTimings`), `ui-keys` (elimină cheile eliminate din `en.json` și, cu
  `--rewritten-since=<ref>` — implicit `origin/main` — repune în coadă valorile în engleză rescrise de la
  ultima lansare; valorile sunt traduse în aceeași rulare de backend-ul configurat în mediu sau în `.env`
  (`OMNIROUTE_TRANSLATION_*`, sunt citite doar acele chei) ori de motorul Google. Fără un backend, nu scrie
  niciodată marcaje `__MISSING__`: profilul de lansare eșuează, rularea nocturnă omite cheile, iar
  `--allow-untranslated` le scrie intenționat), `llm-mirrors` și `verify-generated` (după o scriere,
  `check:generated-artifacts` și `check:agent-skills-sync` în modul release trebuie să treacă; sunt omise în
  `--check` și când `--only` le exclude; un eșec are codul 2). Pasul
  `changelog` este opt-in (`--with-changelog`, doar pentru profilul de lansare). `--profile=nightly`
  nu modifică niciodată o mențiune de versiune. Cu `-- --check`, nu scrie nimic și se încheie cu codul 1
  când orice fișier s-ar modifica sau când o valoare gestionată necesită o editare manuală (le enumeră pe
  ambele); se încheie cu codul 2 în cazul unei erori de infrastructură. `--json` afișează rezultatul ca JSON.
  Pasul `docker-pulls` însumează numărul de pull-uri pentru `diegosouzapw/omniroute` și
  `cheaperinference/omniroute` pe Docker Hub și scrie insigna formatată în
  `docs/badges/docker-pulls.json`. Pasul este omis în `--check`, iar reîmprospătarea continuă cu orice fișier
  de insignă existent intact dacă o solicitare către Docker Hub eșuează.
- `docs/reference/derived-facts.json` este snapshot-ul faptelor utilizate de ultima reîmprospătare.
  Doar reîmprospătarea îl scrie. Generatoarele SVG ale README-ului îl citesc, iar testele unitare din timpul
  PR-ului compară documentația comisă și fișierele generate cu acesta — niciodată cu codul live. Singura
  comparație live a suitei este „reîmprospătarea lansării închide ciclul” în
  `tests/unit/check-docs-counts-sync.test.ts`: cu faptele live, planul de rescriere al reîmprospătării
  aplicat în memorie nu lasă nicio derivă STRICT pe care să nu o raporteze, iar o nouă planificare nu
  modifică nimic.

Pentru reproducere locală (o rulare locală folosește implicit `release`):

```bash
npm run check:docs-counts                                       # release: strict, fapte live
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # ce se evaluează pentru un PR de funcționalitate
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ce ar rescrie lansarea
```

Fără o bază care poate fi rezolvată (fără `BASE_SHA`/`BASE_REF`, fără un `origin/release/v<version>` local), o
rulare locală `pr` afișează un avertisment și omite diferența în loc să eșueze.

### Jobul: `i18n-ui-coverage`

| Script                            | Validează                                                                                                                                                                                                               | Blocare                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `check-ui-keys-coverage` (inline) | Acoperirea cheilor i18n ale interfeței UI este ≥ 65%                                                                                                                                                                    | Da (ambele moduri)      |
| `check:ui-icu`                    | Fiecare mesaj din fiecare catalog UI se compilează cu `IntlMessageFormat`                                                                                                                                               | Da (ambele moduri)      |
| `check-ui-value-drift` (inline)   | O **valoare** în engleză rescrisă nu lasă în urmă nicio traducere învechită                                                                                                                                             | Da (doar modul release) |
| `check-new-key-coverage` (inline) | O cheie **nouă** în engleză este tradusă în fiecare locală — un marcator `__MISSING__:` este respins                                                                                                                    | Da (doar modul release) |
| `check-key-completeness` (inline) | Fiecare catalog UI (și, cu `--catalog=cli`, fiecare catalog CLI) conține exact setul de chei al fișierului său `en.json`; în modul `pr`, fiecare catalog modificat de PR este comparat cu el însuși la baza de îmbinare | Da (ambele moduri)      |
| `check-translation-ratio`         | Raportul traducerilor reale per locală (identic cu engleza / substituent / lipsă în afara listei de excepții) nu trebuie să depășească `config/quality/i18n-translation-baseline.json` + marja                          | Da (doar modul release) |

Necesită `fetch-depth: 0` — poarta de verificare a diferențelor de valori compară `en.json` cu baza de îmbinare.

**Două moduri (începând cu 2026-11-13).** Un PR de funcționalitate adaugă sau rescrie chei în `en.json` (și
`bin/cli/locales/en.json`) și nu modifică nicio altă locală; `check:pr-derived-paths` (jobul
`pr-test-policy`, familia `config/quality/derived-paths/translation.json`) eșuează pentru un PR de funcționalitate care
face acest lucru. Celelalte locale sunt completate o dată pentru fiecare versiune prin `release:refresh-derived`, care apelează
`syncUiKeys()` în `scripts/i18n/sync-ui-keys.mjs` (adaugă cheile lipsă, elimină cheile șterse, marchează
traducerile textului în engleză rescris cu `rewrittenSinceRef`, traduce), sau printr-un val de traduceri.
Porțile citesc modul din `scripts/check/lib/gateMode.mjs`: în modul `pr` (PR-uri de funcționalitate,
`merge_group`, `omni-queue/**`), porțile de release de mai sus afișează `SKIP reason=pr-mode` și se încheie cu
0; în modul `release` (PR-ul de release, push-uri către `main`, `workflow_dispatch`, rulări locale) sunt
stricte ca înainte, iar pe PR-ul de release verificările sensibile la diferențe primesc `BASE_REF=origin/main`, astfel
încât evaluează fiecare cheie adăugată sau rescrisă în acest ciclu. Previzualizați local verdictul PR-ului de funcționalitate cu
`--mode=pr`.

Un PR care modifică în continuare cataloagele locale în modul `pr` (un val de traduceri, reîmprospătarea release-ului, o
corecție exclusiv de traducere) nu este omis: `check-key-completeness` evaluează fiecare catalog modificat
comparându-l cu același catalog la baza de îmbinare (`scripts/i18n/lib/touched-catalogs.mjs`) și eșuează dacă
catalogul a pierdut o cheie, dacă `en.json` nu conține o cheie, dacă o traducere reală s-a transformat într-un marcator
`__MISSING__:` sau în textul în engleză ori dacă o valoare nu mai interpolează substituenții/etichetele unui șir în engleză pe care PR-ul
nu l-a modificat. Un catalog nou în PR trebuie să conțină întregul set de chei din `en.json`. Astfel sunt acoperite,
pentru cataloagele modificate de un PR, verificările pe care le-ar efectua porțile pentru raport și paritatea CLI.

Testele unitare pentru paritatea localelor (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) urmează aceleași moduri prin `tests/_helpers/localeParityMode.ts`: în
modul `pr`, omit aserțiunile privind paritatea cheilor și lasă reîmprospătării release-ului paritatea substituenților
pentru cheile al căror text în engleză s-a modificat de la baza de îmbinare (toate cheile atunci când checkout-ul superficial al jobului de teste unitare nu le poate citi).
Acest helper este **singura** omitere condiționată de mod autorizată:
`check:test-masking` numără `.skip(` și `{ skip: true }`, dar nu și `{ skip: "<reason>" }` calculat
pe care îl returnează, astfel încât `tests/unit/locale-parity-mode.test.ts` fixează lista
testelor autorizate să îl utilizeze — adăugarea unuia reprezintă o modificare verificată a acelei liste.

#### `check-ui-value-drift` — poarta traducerilor învechite

Detectează regresia i18n pe care celelalte porți nu o pot identifica structural: o valoare în engleză
este rescrisă, iar traducerile derivate din textul anterior în engleză rămân în urmă, astfel încât
utilizatorii care nu folosesc engleza continuă să citească un text formulat cu încredere, dar devenit acum greșit.

Această verificare a fost livrată efectiv. `oauthModal.googleOAuthWarning` a fost rescris când a fost introdus helperul de
autentificare Antigravity (#5203); **39 din 43 de locale** au păstrat textul care le spunea operatorilor să „copieze
URL-ul complet și să-l insereze mai jos” — un flux care nu poate fi finalizat pentru acel furnizor. A rămas
nedetectat până la #8463 deoarece:

- `sync-ui-keys` completează doar cheile care **lipsesc**, niciodată pe cele care sunt **învechite**;
- `check-ui-keys-coverage` numără _prezența_ cheii, astfel încât o traducere învechită este considerată acoperită;
- `check-translation-drift` urmărește oglinzile documentației `docs/i18n/<locale>/**.md` —
  nu citește niciodată `src/i18n/messages/*.json`. Rulează în jobul `docs-sync-strict`: consultativ pe PR-uri,
  strict la push și noaptea; valul de traduceri reîmprospătează oglinzile, nu PR-ul de funcționalitate.

**Conștient de diferențe, nu bazat pe o referință.** Compară `en.json` din baza comună de fuziune cu
arborele de lucru; pentru fiecare cheie a cărei valoare în engleză s-a modificat, orice localizare care încă
conține o traducere neatinsă este învechită. Astfel, **îngheață în mod deliberat datoriile preexistente** — o
diferență nu poate dezvălui din ce text englezesc vechi provine o traducere existentă de mult timp, astfel
încât verificarea evaluează doar ceea ce atinge modificarea curentă. Alternativa (un baseline hash per
cheie) ar costa un fișier generat de aproximativ 600 KB, de 3× mai mare decât cel mai mare baseline
existent, și s-ar regenera la fiecare PR i18n.

Două modalități de a-l satisface:

1. actualizați traducerile afectate, sau
2. setați-le la `__MISSING__:<new english>` — runtime-ul va furniza apoi textul englezesc corectat
   (`src/i18n/request.ts::deepMergeFallback`, #7258), iar cheia va fi pusă în coada de traducere.

Dacă **sensul** șirului s-a schimbat, preferați **redenumiți cheia**: o cheie nouă nu poate moșteni o
traducere învechită. Acesta este tiparul folosit de #8463.

```bash
npm run i18n:check-value-drift          # strict (ce rulează CI)
npm run i18n:check-value-drift:warn     # doar raportare
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Se încheie cu 0 și `SKIP reason=base-unresolved` atunci când catalogul de bază nu poate fi citit (un
clone superficial fără referința de bază), imitând `check-openapi-breaking`. Doar în modul de lansare:
un PR de funcționalitate rescrie textul englezesc și se oprește aici; reîmprospătarea lansării marchează
traducerile rămase în urmă (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, același
`findStaleTranslations`).

### Job: `i18n`

Matrice completă de validare i18n (un job pentru fiecare localizare). Întregul job are caracter consultativ.

| Script                          | Validează                                 | Blocant                                                         |
| ------------------------------- | ----------------------------------------- | --------------------------------------------------------------- |
| `validate_translation.py quick` | Completitudinea traducerii per localizare | **Consultativ** (`continue-on-error: true` pentru întregul job) |

### Job: `pr-test-policy`

Rulează numai pentru pull request-uri.

| Script                 | Validează                                                                                                                                                                       | Blocant |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PR-urile care modifică cod de producție în `src/`, `open-sse/`, `electron/` sau `bin/` trebuie să includă sau să actualizeze teste (Regula strictă #8)                          | Da      |
| `check:test-masking`   | Fișierele de test modificate nu reduc numărul net de aserțiuni și nu adaugă tautologii `assert.ok(true)`                                                                        | Da      |
| `check:pr-evidence`    | Corpul PR-ului citează dovezi provenite din teste/VPS pentru modificare (implementează mecanic Regula strictă #18 prin căutarea în textul PR-ului — fragil, consultați Backlog) | Da      |

### Job: `test-vitest`

Rulează după `build`. Blochează fuziunea în caz de eșec.

| Suită            | Validează                                                          | Blocant                                                                                                             |
| ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | Serverul MCP (110 instrumente), autoCombo, cache — runnerul vitest | Da                                                                                                                  |
| `test:vitest:ui` | Testele componentelor UI — runnerul vitest                         | **Blocant** — eșecurile preexistente sunt excluse explicit în `vitest.config.ts`; eșecurile noi fac jobul să eșueze |

### Job: `test-doc-pinned`

Rulează pentru un pull request fără cod care modifică documente sau cataloage de mesaje
(`code != 'true'` și `docs == 'true'` sau `i18n == 'true'`). Blochează fuziunea în caz de eșec
(condiția de admitere `pr-without-code`, care reflectă valoarea `if` a jobului).

Un astfel de PR omite joburile de unități, Vitest și integrare, însă unele teste citesc un document sau un
catalog ca fișier (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Până la 28.11.2026, acestea rulau doar în lotul omni-queue, unde un PR
pentru documentație care strica unul dintre ele făcea întregul lot să eșueze.

| Script                                        | Face                                                                                                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Listează fișierele de test urmărite care denumesc un document sau catalog modificat ori un director care îl conține                                 |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Rulează lista respectivă cu comenzile din `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` și `test:vitest:ui`, citite din `package.json` |

Fișierele modificate sunt citite din commit-ul de fuziune al pull request-ului, primul părinte comparat
cu fuziunea (`git diff --name-only --no-renames HEAD^1 HEAD`): ceea ce modifică PR-ul peste vârful bazei,
cu ambele căi în cazul unei redenumiri. Jobul nu denumește SHA-ul niciunui eveniment și nu descarcă nimic;
eșuează dacă checkout-ul nu este o fuziune cu doi părinți.

Un test denumește un fișier printr-un literal de cale, printr-un import (relativ sau prin aliasurile `@/`
și `@omniroute/open-sse/`) ori printr-un șablon cu interpolare, al cărui director static este luat în
considerare (`docs/i18n/${locale}/...` denumește `docs/i18n`). Este urmărit un singur nivel de utilitare:
un modul care nu este de testare, aflat sub `tests/` sau `scripts/`, care denumește fișierul modificat
fixează fiecare test care îl importă sau îi denumește calea. Selecția preferă să ruleze un test în plus.
Un fișier pentru care nicio suită a acestui job nu colectează teste (o specificație e2e, un test al unui
sub-pachet) este listat în sumarul jobului și nu este rulat.

O selecție goală încheie jobul înainte de orice instalare. Când există cod în diff, jobul omite: joburile unit, Vitest și integration rulează fiecare test.

Ceea ce selecția încă nu poate detecta și, prin urmare, rulează în continuare doar în lot:

- un document accesat prin două sau mai multe module ajutătoare (un ajutător al unui ajutător);
- un document citit de un script lansat de test fără a denumi calea scriptului ca literal sau de un modul din `src/` sau `open-sse/` importat de test.

### Fluxuri de lucru nocturne (programate, consultative)

Acestea rulează conform unui program cron (și prin `workflow_dispatch`), niciodată pentru PR-uri. Toate sunt consultative.

| Flux de lucru          | Validează                                                                                                                                                                               | Blocant         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | teste de proprietăți fast-check cu un seed aleator + un număr mare de rulări                                                                                                            | **Consultativ** |
| `nightly-resilience`   | pragul de creștere a heap-ului, injectarea haotică a erorilor, încărcarea/soak cu k6                                                                                                    | **Consultativ** |
| `nightly-llm-security` | protecția împotriva injectării prompturilor promptfoo (modul block) + probe garak (omise fără un secret de provider)                                                                    | **Consultativ** |
| `nightly-schemathesis` | fuzzing al contractului OpenAPI (schemathesis) împotriva unui OmniRoute activ folosind `docs/openapi.yaml` — evidențiază încălcările specificației / erorile 500 netratate (Faza 8 B.4) | **Consultativ** |
| `nightly-mutation`     | scorul testării prin mutații Stryker pentru fluxul rapid de teste unitare — mutanții supraviețuitori evidențiază aserțiuni slabe                                                        | **Consultativ** |
| `nightly-compat`       | matricea de compatibilitate a motorului Node pentru intervalele `engines.node` acceptate                                                                                                | **Consultativ** |

Liniile de bază pentru performanță (heap, TTFB, timpul de construire) sunt înregistrate, nu impun condiții de trecere: consultați [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Faza de viteză (2026-08-30 → v4.0 LTS): fiecare linie de bază s-a slăbit cu 20%

Decizia proprietarului (2026-08-30): până la modularizarea v4.0, viteza de expediere contează mai mult decât menținerea liniei de datorie. Fiecare** numeric** Linia de bază a clichetului a fost slăbită cu 20% într-o singură trecere auditabilă, iar faza este declarată în `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Ce s-a schimbat                                                                                                                                                                                                        | Unde                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — contează mai mic este mai bine × 1,2, procente mai mari este mai bine ÷ 1,2 (etajul de acoperire 60 păstrat, `eslintErrors` rămâne 0, `eslintWarnings` 0 → 20% din numărul de suprimare înghețată) | `quality-baseline.json` (liste de note `_relax_velocity_2026_08_30` fiecare înainte → după)            |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, fiecare limita de linie `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                          | `file-size-baseline.json`                                                                              |
| per-fișier / per-TS-cod numără × 1.2                                                                                                                                                                                   | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` devine consultativ în timp ce `_policy.requireTighten === false`                                                                                                                                   | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` se întrerupe noaptea (ar încadra contracția măsurată și ar anula încăperea)                                                                                                                     | `.github/workflows/nightly-release-green.yml`                                                          |

Listele permise (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) sunt** nu** bugete și nu au fost atinse. Porțile de politică Pass/fail (secrete, reguli SQL, contract docs/env, paritate i18n, teste unitare) sunt neschimbate — un test roșu este încă un test roșu.

**Scule**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — relaxarea one-shot (`scripts/quality/relax-baselines.mjs`); refuză să alerge de două ori cu aceeași notă.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — măsoară fiecare poartă numerică așa cum o face CI și tipărește spațiul liber rămas pe poartă (`scripts/quality/baseline-headroom.mjs`). Lucrarea `baseline-headroom` nocturnă publică tabelul în rezumatul rulării fluxului de lucru și își încarcă raportul JSON/Markdown ca `baseline-headroom-<run_id>`, reținut timp de 90 de zile. Rândurile de avertizare și critice identifică porți la 10% din limita lor sau deja peste aceasta. Examinați aceste rapoarte ca avertizare timpurie pentru bugetele consumate; inspectați notele `_rebaseline_*` ale porții ofensatoare. Jobul nu mai creează sau actualizează o problemă permanentă; #12149 păstrează istoricul raportului anterior.

**Mod cod nou (Clean-as-You-Code) — din 2026-08-30, numai calea rapidă PR**

Pe evenimentele `pull_request` `quality.yml` trece `--base-ref <PR base SHA>` la `check:file-size`, `check:complexity-ratchets` și `check:dead-code`. Pentru `check:complexity-ratchets` și `check:dead-code` poarta compară HEAD cu baza de îmbinare** limitat la fișierele atinse de PR** (`scripts/check/newCodeMode.mjs`: baza de îmbinare este materializată într-un `git worktree` de aruncat , ESLint/knip rulează acolo și pe HEAD, numărul de fișiere este diferit):

- **blocare** — the PR a adăugat încălcări cyclomatic/cognitive sau exporturi moarte în fișierele pe care le-a schimbat (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` în jurnal);
- **consultativ** — totalul global vs. linia de bază înghețată. Drift moștenit nu redă niciodată un PR nevinovat; deriva este re-înghețată la reconcilierea eliberării și urmărită de job-ul de la cap.

`check:file-size` folosește referința de bază în propriii termeni (`scripts/check/check-file-size.mjs`, #8522): verifică fiecare sursă și fișier de testare din arbore, citește numărul de linii ale fiecăruia la baza PR cu `git show` și nu reușește un fișier numai atunci când depășește cel mai mare dintre plafonul său de bază (`frozen` / `testFrozen`, sau dimensiunea fișierului în afara liniei de bază) ah / `cap` `testCap`. Un fișier care a plutit deja pe bază, prin urmare, nu redă niciodată un PR nevinovat.

`check:boundary:ratchet` aplică aceeași regulă numărului său unic (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): la evenimentele PR atât `quality.yml` fast-gates, cât și jobul `ci.yml` lint trec baza PR SHA, commit-ul de bază este măsurat dintr-un export `git archive`, iar PR eșuează numai atunci când numărul său de margine `open-sse → src` depășește numărul de bază `metrics.boundaryOpenSseToSrc` mai mare și mai mare. Deplasarea bazei deasupra tavanului este raportată (`base drift herdado`) , dar nu redă niciodată un PR nevinovat ; push → main păstrează plafonul absolut, iar o bază nerezolvată SHA cade înapoi la el cu un avertisment. La un eșec relativ, poarta listează până la zece margini de import care sunt absente din bază ca `[boundary] new edge: <from> → <to>` înainte de verdict și raportează câte a omis. În GitHub Actions, fiecare margine listată produce, de asemenea, o adnotare de eroare, legată de fișierul de import atunci când calea acestuia se încadrează în limita de afișare de 200 de caractere și nu conține niciun marcator de comandă pentru fluxul de lucru `##[`.

Un candidat omni-queue (o push to `omni-queue/**`, vezi [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) primește același tratament ca o pull request: ambele fluxuri de lucru trec baza candidatului (`needs.changes.outputs.candidateBase`) ca `--base-ref`, iar `check:ts7-diagnostics-ratchet` rulează și împotriva acesteia. Pentru cele două porți de cod nou baza de comparație este că SHA în sine, nu primul părinte al comiterii de îmbinare de sus, astfel încât fiecare cerere de extragere a lotului este judecată.

`workflow_dispatch` rulează, eliberarea-green sweep și jobul de headroom nocturn nu au o bază PR și păstrează comparația absolută (globală). Acoperirea, duplicarea și acoperirea tipului rămân globale deocamdată (instrumentele lor nu produc o diferență pe fișier la un preț ieftin) candidații — pentru același tratament.

**Închiderea fazei la v4.0 (LTS = mai strâns decât înainte, nu „înapoi la normal”)**

1. Pe sfatul `release/v4.0.0` pur: `npm run quality:headroom --json` pentru înregistrare, apoi `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — al fiecărei porți de verificare a tipurilor, fiecare linie de bază scade la valoarea măsurată.
2. Ștergeți `_policy` din `quality-baseline.json` (rearmează `--require-tighten` și operațiunile bancare de noapte), restabiliți `THRESHOLD = 36` (sau mai mare) în `check-openapi-coverage.mjs`.
3. Strângeți dincolo de măsurat acolo unde modularizarea a dat roade: dimensiunea fișierului `cap` înapoi la 1000 (sau 800), etajele de acoperire + 5, exporturile moarte 0 pentru pachetele modulare.

## Referința ratchet (`quality-baseline.json`)

Motorul ratchet (`scripts/quality/check-quality-ratchet.mjs`) citește `quality-baseline.json`
și îl compară cu fișierul `quality-metrics.json` colectat recent. Orice metrică ce regresează
dincolo de epsilonul său duce la eșecul buildului. În `ci.yml`, motorul rulează de două ori, pe secțiuni distincte ale
referinței: `--only coverage.` în `test-coverage` și `--except coverage.` în `quality-gate` (consultați
[Ratchet-ul pentru acoperire rulează în `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Metrici urmărite în prezent:

| Metrică               | Direcție | Semnificație                                         |
| --------------------- | -------- | ---------------------------------------------------- |
| `eslintWarnings`      | `down`   | Numărul avertismentelor ESLint nu trebuie să crească |
| `coverage.statements` | `up`     | Acoperirea instrucțiunilor nu trebuie să scadă       |
| `coverage.lines`      | `up`     | Acoperirea liniilor nu trebuie să scadă              |
| `coverage.functions`  | `up`     | Acoperirea funcțiilor nu trebuie să scadă            |
| `coverage.branches`   | `up`     | Acoperirea ramurilor nu trebuie să scadă             |

Pentru a actualiza referința după o îmbunătățire reală:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Opțiunea `--update` scrie valorile măsurate curente în `quality-baseline.json`.
Înregistrarea unei îmbunătățiri este o operațiune de release/nocturnă, nu una aferentă unui PR de funcționalitate: `--require-tighten`
(Faza 6A.5) eșuează pentru o îmbunătățire neînregistrată numai în modul release (push, planificare, PR-ul de release,
rulări locale). Într-un PR de funcționalitate (modul de verificare `pr`), îmbunătățirea este afișată ca informație și
verificarea trece; o regresie eșuează în ambele moduri. În timpul fazei de viteză, aceasta are caracter consultativ peste tot
(`_policy.requireTighten: false`). Consultați
[Fișiere generate și referințe derivate](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: frecvența reîmprospătării și declanșarea manuală

**Domeniu.** În cazul unui pull request (`CODEQL_RATCHET_SCOPE: auto` în `ci.yml` → `quality-gate` și
`quality.yml` → `lint-guard`), poarta evaluează ceea ce introduce PR-ul: alertele CodeQL deschise din
analiza proprie a PR-ului (`refs/pull/N/head`, la commitul head) al căror număr de alertă nu este deschis în
ramura de bază. Verificarea eșuează numai atunci când PR-ul introduce cel puțin o alertă, iar numărul din bază plus cele
introduse depășește `metrics.codeqlAlerts.value`. Aceasta așteaptă până la
`CODEQL_RATCHET_WAIT_SECONDS` (900 în ambele fluxuri de lucru; `--wait` are prioritate), interogând la fiecare 60 s,
pentru analiza head-ului. Un răspuns 5xx este reîncercat o singură dată. Dacă nu există nicio analiză sau apare o altă eroare API, verificarea
revine la domeniul de release de mai jos și menționează acest lucru în jurnal. Când baza depășește deja
plafonul, domeniul PR afișează o adnotare `::warning` („release-ul depășește plafonul CodeQL: N > M”)
în verificarea PR-ului, fără a cauza eșecul acestuia. Reproduceți local verdictul unui PR cu
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Unde blochează domeniul de release.** Domeniul de release compară numărul alertelor deschise din ramura implicită
cu plafonul. Acesta blochează numai la push-uri către `main`: `ci.yml` și `quality.yml` rulează la push
numai pentru `main` și `omni-queue/**`, pasul are `continue-on-error` pentru un candidat omni-queue,
iar Release-Green îl înregistrează ca element DRIFT, care nu deschide niciodată un base-red. Prin urmare, înainte de `main`, un
release care depășește plafonul nu blochează nimic: două PR-uri care adaugă fiecare câte o alertă la o bază cu 5 alerte trec ambele,
iar release-ul ajunge la 7 fără nicio verificare eșuată, doar cu avertismentul `::warning` în PR-urile ulterioare. Opțiunea
`validate-release-green.mjs --codeql-hard` (dezactivată implicit; decizia proprietarului) face ca un număr măsurat
peste plafon să fie HARD, deschizând astfel problema base-red care suspendă îmbinările. O măsurătoare omisă rămâne
DRIFT. Activarea acesteia în `nightly-release-green.yml` necesită, de asemenea, `security-events: read` și
`GH_TOKEN` în pasul de validare. Fără acestea, ratchet-ul omite verificarea, iar elementul raportează „nemăsurat”.

Domeniul de release citește **starea depozitului, reîmprospătată conform unei planificări — nu pentru fiecare PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` raportează
`state: configured`, `schedule: weekly`: scanarea cu configurarea implicită GitHub, nu o analiză
pentru fiecare push. Consecință: după îmbinarea unui PR care REMEDIAZĂ alerte, domeniul de release continuă să citească
vechiul număr, mai mare, până la rularea următoarei scanări planificate. PR-urile deschise sunt evaluate în domeniul
PR, astfel încât numărul învechit din domeniul de release nu le mai face să eșueze.

**Reîmprospătare manuală**: `gh workflow run codeql.yml --ref release/vX.Y.Z` rulează din nou
analiza și republică alertele în câteva minute. Citiți mai întâi `.github/workflows/codeql.yml`
— antetul său explică faptul că este disponibil numai prin `workflow_dispatch` **deoarece intră în conflict cu
„configurarea implicită” GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Restabilirea declanșatoarelor `push`/`pull_request`/
`schedule` necesită mai întâi o **acțiune din partea proprietarului**: Settings → Code security →
CodeQL: Default → Advanced. Nu adăugați un declanșator `schedule:` fără această modificare — acesta
va produce numai rulări eșuate.

**Restrângeți referința după scăderea numărului** — `node scripts/check/check-codeql-ratchet.mjs
--update` scrie noul număr măsurat în `quality-baseline.json` →
`metrics.codeqlAlerts.value`, astfel încât ratchet-ul să nu permită în mod neobservat o regresie înapoi
până la vechiul plafon. Exemplu concret (2026-09-02/03): PR-ul #12502 a remediat 7 alerte reale
(13 → 6 alerte deschise măsurate); PR-ul #12530 a restrâns referința înghețată de la 11 → 6 pentru a corespunde; cele
6 alerte rămase au fost apoi respinse, cu justificare pentru fiecare alertă, ajungând la 0 alerte deschise.

**Respingerea alertelor este decizia operatorului (Regula strictă #14)** — nu respingeți niciodată o alertă CodeQL
fără a înregistra justificarea tehnică în comentariul de respingere: `won't fix` pentru
o cerință a unui protocol din amonte, `used in tests` pentru un fixture de test, `false positive`
pentru un mecanism de sanitizare pe care CodeQL nu îl poate detecta (precedent: `docs/security/ERROR_SANITIZATION.md`).

---

## Politica de reîncercare a testelor (WS5.4, v3.8.49)

Reîncercarea se aplică per runner, niciodată ca regulă globală — o reîncercare
globală transformă regresiile reale în erori intermitente invizibile:

| Runner           | Politică                                                                                                                                  | Motiv                                                                                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` doar în CI, cu `trace: on-first-retry`                                                                                       | Sincronizarea browserului/rețelei este cu adevărat nedeterministă; orice reîncercare cu o urmă transformă o eroare intermitentă într-un artefact diagnosticabil |
| Vitest           | FĂRĂ reîncercare globală. Un test dovedit ca fiind instabil primește o reîncercare explicită per test (vizibilă în diff, revizuită în PR) | Menține lista de carantină în repository, niciodată opacă                                                                                                       |
| node:test (unit) | FĂRĂ reîncercare, niciodată                                                                                                               | Un test unitar instabil este un bug în test — remediază-l, nu-l rula din nou                                                                                    |

SLO-urile țintă după colectarea telemetriei erorilor intermitente (WS5.2/5.3): rată a erorilor intermitente <1% per test
(pragul „remediază acum”), rată de trecere ≥95% per pipeline. Valori de referință din industrie —
recalibrează-le pe baza propriilor măsurători.

## Deriva ratchet-ului la nivel de release (WS5.5, v3.8.49)

Când un ratchet (dimensiunea fișierelor, complexitate, avertismente eslint) regresează pe vârful release-ului PUR
— adică însăși COMBINAȚIA operațiunilor de merge a produs regresia, iar niciun PR individual nu reproduce
regresia pe propria ramură — remedierea îi revine **release captain-ului, o singură dată, pe ramura de
release**: preferați extragerea/refactorizarea; restabiliți baseline-ul numai cu intrarea de justificare
documentată. Nu transferați niciodată deriva rezultată din combinație către PR-ul unui contributor și nu
restabiliți niciodată baseline-ul per PR (aceasta ascunde regresiile reale). Mai întâi faceți distincția: reproduceți
starea roșie pe vârful pur într-un worktree de verificare înainte de a presupune că PR-ul vostru a cauzat-o.

## Fișiere generate și baseline-uri derivate (scrise la lansare)

Planul 2026-11-13 („numerele și textele derivate sunt rezolvate doar la lansare”): un PR de funcționalitate modifică
**sursa** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, catalogul de skill-uri, catalogul free-tier, o
specificație e2e nouă. Nu regenerează fișierele calculate din acea sursă și nu înregistrează o îmbunătățire măsurată într-un baseline. Aceste fișiere sunt rescrise o singură dată, de reîmprospătarea lansării
(`release:refresh-derived`) sau de un PR de reîmprospătare nocturnă. Înainte de aceasta, fiecare PR
soră includea propria copie regenerată și intra în conflict cu următorul merge (2026-11-13: 30 din 321 de
PR-uri deschise rescriau `PROVIDER_REFERENCE.md`, iar 26–28 rescriau diagramele din README).

**Mecanismul de protecție.** `check:pr-derived-paths` (job-ul `pr-test-policy`) eșuează pentru un PR de funcționalitate care modifică un
fișier dintr-o familie definită în `config/quality/derived-paths/`:

| Familie     | Fișiere                                                                                                                                                                                                                                                                           | Rescrise de                                                                                                                                                                              |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; cele douăsprezece SVG-uri generate pentru README; `skills/*/references/**`; fișierele `SKILL.md` care nu au un bloc personalizat | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nocturn), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                                 | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Autorii (`release/v*`, `chore/derived-*` și `chore/bank-ratchet-*` pentru baseline-uri) sunt exceptați; la fel este
și un PR care modifică doar o singură familie împreună cu însoțitoarele sale (pentru `generated`: scripturile generatoare, testele acestora, intrările pentru agent-skill — `src/shared/constants/agentSkills.ts`, documentația scrisă manual din `skills/**`,
`docs/openapi.yaml` — și `changelog.d/**`), de exemplu o modificare a aspectului hero împreună cu SVG-ul regenerat
sau o corecție pentru skill-uri al cărei test citește fișierele `SKILL.md` regenerate. Un fișier `SKILL.md` cu un bloc
scris manual `<!-- skill:custom-start -->` nu face parte din familie: blocul său personalizat rămâne editabil alături de o funcționalitate.

Curățarea orfanilor nu este evaluată nici ea în funcție de familii: un PR poate șterge `docs/i18n/<locale>/<doc>` atunci când baza de merge conținea acea oglindă, iar `<doc>` nu mai există în head-ul PR-ului, și poate modifica
`.i18n-state.json` doar pentru a elimina astfel de documente din `sources`. Mecanismul de protecție listează acele
fișiere sub `orphan-cleanup`. Ștergerea oglinzii unui document care încă există rămâne o încălcare: nicio altă
conductă nu urmărește acea stare, iar oglinzile `llm.txt` și `CHANGELOG.md` au propriii autori.

**Verificările, pentru fiecare mod de gate** (`scripts/check/lib/gateMode.mjs`; helperul
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                                            | `release` (push, schedule, release PR, local)                                                        | `pr` (feature PR, queue batch)                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                                        | fiecare skill trebuie să fie identic cu rezultatul generatorului                                     | doar skill-urile al căror text generat (din afara blocului personalizat) sau `references/` este modificat de PR; în caz contrar `SKIP reason=pr-mode`                                                                                             |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history)                      | fiecare SVG trebuie să fie identic cu cel generat; fiecare spec trebuie să aibă o intrare de timings | doar artefactele modificate de PR; pentru restul `SKIP reason=pr-mode`; fără bază de comparație → fiecare artefact este evaluat (fail-closed)                                                                                                     |
| Teste de comparare byte cu byte pentru SVG-urile README (`tests/unit/docs/readme-*-svg.test.ts`) | fiecare SVG                                                                                          | doar un SVG modificat de PR, atunci când baza este rezolvată; checkout-ul superficial al PR-ului realizat de `test-unit` nu are bază, așa că testul este omis cu `SKIP reason=base-unresolved`, iar `check:generated-artifacts` deține comparația |
| Completitudinea valorilor e2e timings (`tests/unit/balance-e2e-shards.test.ts`)                  | fiecare spec trebuie să aibă o intrare                                                               | aceeași regulă ca pentru testele SVG (un spec nou rulează cu ponderea mediană)                                                                                                                                                                    |
| `check-quality-ratchet.mjs --require-tighten`                                                    | o îmbunătățire neînregistrată eșuează (cu excepția cazului `_policy`)                                | îmbunătățirea este raportată, fără a provoca vreodată un eșec; o regresie eșuează în continuare                                                                                                                                                   |

Modul release păstrează verdicturile, codurile de ieșire și mesajele pe care le aveau aceste verificări înainte de separare; se adaugă cel mult
o linie care denumește modul rezolvat (`[agent-skills-sync] mode=release (auto: local run)`).
Testele sunt omise prin opțiunea `{ skip: releaseOnlyUnlessTouched(...) }` a node:test, pe care
`check:test-masking` o listează într-un bloc destinat exclusiv raportării (nu este nici `.skip(`, nici `{ skip: true }`, deci
nu este considerată o omitere forțată). `check:generated-artifacts` rulează acolo unde baza poate fi rezolvată: jobul
`lint` (`fetch-depth: 0`), imediat după `check:agent-skills-sync`. Local,
`npm run check:generated-artifacts -- --mode=pr` arată ce evaluează acel pas într-un PR. Verificarea încrucișată a
totalului furnizorilor din `check:docs-counts` („Provider reference total (doc vs live modules)”) face parte din
poarta de numărare și urmează propriile moduri ale acelei porți.

Nu fac parte dintr-o familie, în mod intenționat: fișierele de politici decise de oameni (`gate-manifest.json`, listele de permisiuni,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) și plafoanele pe care
un PR de funcționalitate ar putea fi nevoit să le editeze împreună cu codul (intrările de metrici din
`quality-baseline.json`, plafoanele pentru typecheck/dimensiunea fișierelor/complexitate, `eslint-suppressions.json` — eliminate
de rularea ESLint din pre-commit atunci când un PR remediază o încălcare înghețată). `src/i18n/routeNamespaces.generated.json` este, de asemenea,
generat, dar rămâne în PR-urile de funcționalitate: aplicația îl importă la rulare, deci nu poate aștepta o reîmprospătare.

## Stocarea reducerilor ratchet-ului — direcția descendentă (#8584)

Ratchet-ul este automat doar pe jumătate și tocmai jumătatea greșită. **Creșterea** unei limite este o
editare JSON manuală care durează zece secunde și reprezintă cea mai rapidă metodă de a debloca un PR roșu.
**Reducerea** uneia necesită ca cineva să ruleze `--update` și să comită rezultatul — iar până la introducerea
jobului `bank-ratchet-shrinks`, niciun flux de lucru nu îl rula. Consecința măsurată
(2026-07-25): 18 fișiere înghețate aflate deja la limita de 800 de linii pentru fișiere noi sau sub aceasta, cel mai grav
caz fiind la 132× (`src/shared/validation/schemas.ts`, 19 linii cu o limită de 2.523); plafonul
de complexitate a evoluat `1794 → 2169` pe parcursul a ~37 de note de restabilire a baseline-ului, cu exact o
scădere (−1); iar „restrângeți prin `--update` în ciclul următor” a fost scris de 31 de ori și respectat
o singură dată. O limită care supraviețuiește codului ce a justificat-o transformă discret fiecare
descompunere finalizată într-o marjă de creștere pentru următoarea persoană care editează fișierul.

`nightly-release-green.yml` → jobul **`bank-ratchet-shrinks`** închide această buclă:

|            |                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| Rulează la | `schedule` (3×/zi) + `workflow_dispatch` — în mod deliberat **nu** la `push`                              |
| Măsoară    | cel mai recent `release/vX.Y.Z`, cu aceeași rezoluție + aceeași protecție la injectare ca `release-green` |
| Scrie      | `check:file-size --update` și `check:complexity-ratchets --update` (ambele reduc numai prin construcție)  |
| Verifică   | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                  |
| Livrează   | un singur PR permanent actualizat către ramura de release — actualizat forțat, fără spam                  |

Stocarea se face în loturi, nu la fiecare push, deoarece nu are cerințe de latență (o reducere
stocată în decurs de 8h este acceptabilă), în timp ce o rulare la fiecare merge ar reconstrui în mod repetat ramura PR-ului
în timpul campaniilor de merge și ar suporta de fiecare dată costul unei parcurgeri ESLint complete. Detectarea rămâne la
push (`release-green`); numai stocarea se face în loturi.

### Verificatorul de siguranță

Jobul scrie nesupravegheat în baseline-uri, astfel că `verify-ratchet-bank.mjs` este ceea ce face
acest lucru acceptabil. Acesta compară arborele de după `--update` cu `HEAD` și **abandonează jobul
înainte să existe vreun commit** — fără a deschide niciun PR — dacă fiecare modificare nu este una dintre următoarele:

- o intrare numerică `frozen` / `testFrozen` **redusă** sau **eliminată**
- `complexity-baseline.json` → `count` **redus**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **redus**

Orice altceva eșuează: creșterea unui număr, adăugarea unei intrări, modificarea `cap`/`testCap` sau
ștergerea/rescrierea unei note `_rebaseline_*` (acele note reprezintă istoricul de audit al motivului pentru care există fiecare
plafon și sunt stocate în același obiect `frozen` ca intrările fișierelor).
Un bot care ar putea crește o limită ar fi categoric mai rău decât situația actuală. Protecție împotriva regresiilor:
`tests/unit/verify-ratchet-bank.test.ts`.

Jobul nu face niciodată push către `release/*` — un om face merge pentru PR, astfel încât o măsurătoare eronată
nu poate ajunge în cod fără verificare.

## Politica listei permise

Fiecare poartă care nu poate eșua în cazul încălcărilor preexistente folosește o listă de permise înghețată (de exemplu, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Politica este:

**Remediați cauza principală; utilizați lista permisă numai atunci când încălcarea este preexistentă și nu poate fi remediată în același PR.**

Când adăugați o intrare la o listă permisă:

1. Includeți un comentariu cu justificarea.
2. Faceți referire la problema de urmărire (de exemplu, `// #3498 — Phase 2 feature, not yet implemented`).
3. Eliminați intrarea din aceeași PR care remediază încălcarea — o intrare învechită care nu mai suprimă o încălcare activă este ea însăși un defect (6A.3 aplicarea învechită va eșua poarta pentru o intrare în listă de permise orfană odată implementată).

Do** nu** adăugați intrări în lista de permise pentru a face testele să treacă mai repede. O poartă verde cu o listă de permise în creștere este un fals sentiment al calității.

### Când o poartă eșuează pe PR tău

1. **Citiți cu atenție ieșirea porții** — vă spune exact ce fișier sau simbol a încălcat regula.
2. **Remediați încălcarea** — majoritatea porților sunt verificări deterministe ale sistemului de fișiere care trec de îndată ce codul este corect.
3. **Dacă încălcarea este preexistentă** (adică, nu ați introdus-o, dar poarta o acoperă acum): adăugați o intrare în lista de permise cu un comentariu de justificare și o problemă de urmărire.
4. **Dacă poarta este un clichet** (acoperire, avertismente ESLint, duplicare, complexitate): modificarea dvs. a înrăutățit valoarea. Remediați problema de bază sau (rar) rulați `npm run quality:ratchet -- --update` dacă modificarea este intenționată și degradarea valorii este acceptabilă — dar documentați de ce în descrierea PR.
5. **Porți de consiliere** (`continue-on-error: true`) sunt — informaționale, nu blochează îmbinarea, dar apar în rezumatul CI. Remediați-le oricum.

---

## Adăugarea unui control nou

1. Creați `scripts/check/check-<name>.mjs` (sau `.ts`). Controalele de politică se încheie cu codul 0/1.
   Controalele de tip prag progresiv emit o metrică în `quality-metrics.json` prin `collect-metrics.mjs`.
2. Adăugați `"check:<name>": "node scripts/check/check-<name>.mjs"` în `package.json`.
3. Integrați-l în `.github/workflows/ci.yml`, în cadrul jobului corespunzător
   (politică → `lint` sau `docs-sync-strict`; prag progresiv → `quality-gate`).
4. Dacă are o listă de permisiuni, aplicați `reportStaleEntries()` din
   `scripts/check/lib/allowlist.mjs`, astfel încât intrările învechite să fie detectate automat.
5. Scrieți un test în `tests/unit/build/` care să acopere logica de detectare a controlului.
6. Actualizați acest document (adăugați un rând în tabelul jobului relevant).

---

## Instrumente pentru agenți: LSP integrat în buclă (opțional)

Pe lângă controalele CI, OmniRoute include o structură de bază **opțională** `agent-lsp`
(un fișier `.mcp.json` la nivel de proiect, Faza 7, Sarcina 15). Creați `.mcp.json`
pentru a expune un server de limbaj TypeScript agenților de programare, astfel încât aceștia să rezolve simbolurile /
diagnosticele **înainte** de a scrie cod — un mecanism complementar „compilare înainte de afirmare” pentru
`typecheck:core`, care elimină de la sursă erorile de tip „simbol inventat”. În mod intenționat,
acesta nu este încărcat automat (dvs. alegeți și verificați puntea MCP↔LSP); o intrare nefuncțională doar înregistrează o
eroare de conexiune și nu întrerupe niciodată sesiunile.

---

## Backlog de raționalizare (evaluare ROI — Faza 9, Onda 3)

Acest inventar a fost reconciliat cu `ci.yml` la 2026-06-17 (versiunea anterioară omitea
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). O evaluare ROI a setului reconciliat
a identificat următorii candidați pentru raționalizare. **Fuziunile sunt modificări CI
mecanice; activările/dezactivările/eliminările sunt decizii de politică rezervate operatorului.** Nimic de mai jos nu este aplicat încă.

**De asemenea nedocumentate mai sus** (consultative, cu semnal redus): jobul `docs-lint`
(markdownlint + Vale, întregul job `continue-on-error`) și fluxurile de lucru autonome ale scanerelor
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` se află în
`quality-baseline.json`, dar nu este conectat la un ratchet blocant în `ci.yml` — metrica
este în prezent orfană.

### Fuziune / deduplicare (mecanică, risc mai redus)

Fiecare candidat a fost validat în raport cu starea activă a gate-urilor la 2026-06-17 (încredere, dar verifică);
mai multe fuziuni „evidente” s-au dovedit a ascunde datorii și **nu sunt înlocuiri directe curate**.

- **`check:docs-sync` rulează de două ori** — autonom în jobul `lint` și din nou în `check:docs-all` (`docs-sync-strict`) și în hook-ul husky pre-commit. ✅ **FINALIZAT** — invocarea autonomă din `lint` a fost eliminată.
- **Scanarea CVE** — ❌ **NU este o fuziune curată.** `audit:deps` blochează recomandările high și critical (la rulările care nu sunt PR și la pull request-urile care modifică un manifest de dependențe) și auditurile incomplete din toate cele cinci lockfile-uri. `check:vuln-ratchet` (osv) eșuează la o _regresie_ față de baseline-ul inclus în depozit și respinge măsurătorile lipsă atunci când sunt necesare. Păstrați-le pe ambele pentru a menține pragul fix de severitate npm, dovezile independente ale auditului pachetelor și verificarea baseline-ului OSV.

### Excepții pentru recomandările privind dependențele

`config/quality/dependency-audit-exceptions.json` conține recomandările pe care `audit:deps` și
`check:vuln-ratchet` le exclud temporar cât timp nu poate fi aplicată o remediere (`scripts/lib/dependency-audit-exceptions.mjs`).
O intrare denumește un pachet sub o anumită versiune, ID-urile GHSA pe care le acoperă, părinții dev autorizați
să îl solicite, un `expiresAt`, un issue de urmărire și motivul. O intrare se aplică numai cât timp:

- fiecare copie a pachetului sub versiunea cu remedierea din acel lockfile este `dev: true` și este solicitată doar de
  părinții dev enumerați (o cale de producție face gate-ul să eșueze);
- recomandarea este listată și nu este critical (o recomandare nouă sau critical blochează în continuare);
- nu a expirat, iar cele mai recente versiuni din `retireWhenLatest` nu depind încă de versiunea majoră cu remedierea.

Adăugarea sau extinderea unei intrări este decizia proprietarului. Intrarea curentă: `tar` sub 8.0.0 (#21921).

- **Detectarea ciclurilor** — ✅ **FINALIZAT** (#15159 G-01/G-02). Textul vechi de aici numea `check:cycles` gate-ul „verde, selectat” și justifica menținerea lui ca blocant deoarece `check:circular-deps` (dpdm) raporta 91 de cicluri. Acel rezultat verde era un **fals pozitiv**: `check:cycles` scana 5 subdirectoare (450 de fișiere), identifica doar `import|export … from` statice și elimina fiecare specificator `@/` și `@omniroute/open-sse/`, astfel încât nu putea vedea ciclurile de import dinamic + alias care dominau depozitul. Remediat: gate-ul parcurge acum `src` + `open-sse` (5023 de fișiere), colectează specificatorii din AST-ul TypeScript (astfel `import("…")` este luat în calcul, iar `typeof import("…")` în poziție de tip nu este) și rezolvă `paths` din tsconfig. Găsește **14** cicluri, nu 0. Deoarece 14 cicluri preexistente nu pot fi remediate într-un PR pentru gate, `check:cycles` este acum un **ratchet** (`--ratchet`, plafonul `metrics.cycles.value = 14` în `quality-baseline.json`, `direction: down`) — blochează orice _regresie_, iar numărul poate doar să scadă. CI rulează `npm run check:cycles:ratchet`. Reducerea treptată se desfășoară împreună cu **A-01**. `check:circular-deps` (dpdm) rămâne consultativ, ca a doua opinie mai cuprinzătoare.
- **Complexitatea** — ✅ **FINALIZAT** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): o singură parcurgere ESLint, numără după ruleId, astfel încât baseline-urile pentru cyclomatic+max-lines și cognitive să rămână independente; `check:complexity` / `check:cognitive-complexity` individuale rămân disponibile pentru `--update` local.
- **Anti-halucinația `/api`** — ✅ **FINALIZAT** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): un singur inventar FS al `src/app/api`, openapi-routes + docs-symbols raportează în continuare independent; elementele individuale rămân disponibile pentru rulări locale.
- **`check:node-runtime` rulează în 11 joburi** — ⚠️ **ROI redus.** Fiecare folosește un runner separat, iar verificarea durează sub 1 s; economia totală este de aproximativ 10 s, în schimbul pierderii unei protecții ieftine per job. Nu merită agitația.
- **`typecheck:noimplicit:core` în lint CI** — ✅ **eliminat din jobul lint** (era consultativ `continue-on-error`); suprafața de tipuri blocantă este `typecheck:core` + `check:type-coverage`. Scriptul local a fost păstrat.

### Activare / decizie (politica operatorului)

- `check:openapi-security-tiers` (consultativ) — ❌ **Nu poate fi activat în mod curat.** Se încheie cu 0, dar avertizează că mai multe rute `traffic-inspector` din `LOCAL_ONLY_API_PREFIXES` nu au adnotarea `x-loopback-only: true`. Aplicarea acesteia necesită mai întâi adăugarea adnotărilor respective în `openapi.yaml`.
- `typecheck:noimplicit:core` (consultativ) — este în mare parte subsumat de ratchet-ul blocant `check:type-coverage`. Activați-l ca ratchet sau eliminați a doua trecere redundantă `tsc`.
- `test:vitest:ui` (acum **blocant**) — eșecurile preexistente sunt excluse explicit în `vitest.config.ts`, cu comentarii de urmărire `// #8618`; eșecurile noi fac jobul să eșueze.
- `check:secrets` (gitleaks, ratchet blocant înghețat la 3 false pozitive documentate) — permiteți cele 3 pentru a ajunge la 0 sau retrogradați-l la consultativ. Se suprapune cu secret-scanning nativ GitHub + `check:public-creds`.
- `check:pr-evidence` (blocant, caută cu grep formulări din corpul PR-ului) — risc ridicat de false pozitive; eliminarea lui slăbește aplicarea Hard Rule #18, deci aceasta este o decizie autentică de politică.
- `semgrep` (consultativ autonom) — se suprapune cu CodeQL pentru familiile OWASP; conectați baseline-ul la un ratchet sau eliminați-l.

## Documentație aferentă

- Lanț de aprovizionare (provenință, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — poarta de paritate cu set de chei

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`). Compară setul de chei ale fiecărui `src/i18n/messages/<locale>.json` cu `en.json` și eșuează pe orice frunză absentă sau suplimentară, indiferent de momentul în care a fost adăugată cheia. Substituenții `__MISSING__:` sunt prezenți (conținutul lor este afacerea porții de raport). Este complementul absolut al celor două porți diff-based/percentage : `check-ui-keys-coverage` impune un etaj de 80 % per local (43 de chei absente din 13.000 ~ încă citesc 99,7 %) și `check-new-key-coverage` judecă doar cheile pe care un PR le adaugă la `en.json`. Un lot local este generat din `en.json` a zilei în care ramura sa este tăiată și se traduce zile întregi, în timp ce baza continuă să adauge chei; lotul PR nu adaugă nicio cheie în sine, așa că ambii frați au rămas tăcuți când lotul 1 (#13044) a obținut 43 de taste scurt în nouă locații și lotul 2 (#13660) 10 taste scurt în opt (2026-09-15). Remediați un roșu cu `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; o frunză `extra` înseamnă că sursa a aruncat-o — `sync-ui-keys` o aruncă (`--prune-extra`, implicit). `--warn` rapoarte fără greș. `--catalog=cli` rulează aceeași comparație peste `bin/cli/locales` (`npm run i18n:check-keys:cli`); ambii pași trăiesc în job `i18n-ui-coverage`. Verificarea absolută este doar în modul de lansare: o caracteristică PR vede `SKIP reason=pr-mode` și remedierea rulează în reîmprospătarea lansării sau într-un val de traducere, niciodată într-o caracteristică PR; un PR care modifică cataloagele locale le are pe fiecare dintre ele să fie judecat în raport cu baza de îmbinare (vezi „Două moduri” sub job `i18n-ui-coverage`).

#### `check-new-key-coverage` — new-key i18n poarta

Fratele lui `check-ui-value-drift`. Acela prinde o valoare engleză care era** rescris** în timp ce traducerile sale au fost lăsate în urmă; acesta prinde o cheie engleza care era** adăugat** în timp ce unele localităţi nu l-au primit niciodată.

`check-ui-keys-coverage` nu poate vedea această clasă: impune un nivel procentual per locație și unsprezece chei absente din 13.000 ~ lasă acoperirea la 99,9%. Un procent pe limbă nu poate exprima „această caracteristică este livrată netradusă” — o întreagă caracteristică poate ajunge într-o nouă locație fără text și nu poate muta niciodată numărul.

Incidentul pe care îl codifică: Faza 3 a Orchestration Canvas și-a tradus cele unsprezece chei în cele 42 de locații care existau la acea vreme. Câteva ore mai târziu, lotul în limba UE (#13044) a dus repo-ul în 51 de locații, iar cei nouă nou-veniți (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) nu le-au primit niciodată. `deepMergeFallback` înlocuiește limba engleză cu o cheie absentă, astfel încât modul de eșec a fost UI netradus mai degrabă decât UI gol — real și silentios prin construcție.

Așa cum este fratele ei** conștient de diferență** , comparând limba engleză la baza de îmbinare cu arborele de lucru, astfel încât golurile preexistente rămân înghețate și poarta nu a avut nevoie de migrare pentru a se porni.

**Un marker `__MISSING__:<english>` nu-l satisface (din 2026-09-17).** Odinioară era amânarea documentată — timpul de execuție revine la — engleză corectă până când opt caracteristică PRs pe 2026-09-16 a adăugat 61 de chei și au ștampilat marcatorul în toate cele 65 de localități în loc să traducă: această poartă a acceptat pe toate, nimic nu a blocat PRs, iar sfatul de blocare a eșuat, apoi, pentru fiecare translație pentru eliberare. 3,2 % > 2,5 % + 0,5). Un marker este acum judecat ca o traducere absentă. Modul de lansare numai din 2026-11-13: o caracteristică PR vede `SKIP reason=pr-mode`, iar la eliberare PR (`BASE_REF=origin/main`) poarta judecă fiecare tastă adăugată de ciclu. Remediați un roșu în reîmprospătarea lansării sau un val de traducere cu `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, sau toate localurile în paralel cu `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, refuză să pornească fără `OMNIROUTE_TRANSLATION_*` env). O cheie care trebuie să rămână engleză (un nume product/engine/flag fixat) aparține `scripts/i18n/untranslatable-keys.json`, niciodată în spatele unui marcator. `vi` interzice marcatorii complet (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parcat-test poarta

Un fișier din lista `exclude` a lui `vitest.config.ts` este un test care nu rulează și arată ca acoperire pentru oricine citește arborele. Șaizeci și două de fișiere acumulate în spatele comentariului `// #8618 — pre-existing failure; remove this exclusion when fixed`. Problema #8618 a fost închisă pe 2026-08-11, în timp ce lista pe care a urmărit-o a crescut de la 45 de intrări la 62, fiecare nouă moștenind un comentariu indicând o problemă moartă. Când lista a fost în sfârșit măsurată fișier cu fișier (#13204),** 51 din 62 au trecut împotriva arborelui actual fără nicio modificare a sursei** .

Poarta necesită fiecare excludere care se rezolvă într-un fișier real pentru a (a) denumi o problemă de urmărire și (b) să apară în `config/quality/vitest-exclusions.json` cu starea sa măsurată, astfel încât adăugarea uneia este o diferență care poate fi revizuită într-un fișier dedicat, mai degrabă decât o linie în plus într-o matrice cu 60 de intrări. În mod deliberat, nu reluează testele excluse — care costă ~ 10 minute și aparține unui job periodic; inventarul înregistrează când fiecare a fost măsurat ultima dată.
