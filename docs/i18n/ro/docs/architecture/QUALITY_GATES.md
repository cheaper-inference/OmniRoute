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

## Inventar porți și profile de execuție

### Admiterea candidatului

Fluxurile de lucru CI și Quality Gates emit fiecare un verdict stabil: `Gate / CI` și `Gate / Quality`. Politica lor de admitere cu versiuni enumeră fiecare job din amonte, așa cum este necesar sau consultativ. Un loc de muncă solicitat aplicabil trebuie să reușească: rezultatele lipsă, anulate, ignorate, în așteptare și necunoscute nu pot stabili PASS. O clasificare validă numai pentru documente sau numai pentru catalog poate face inaplicabilă o bandă de cod; un PR fără cod datorează în schimb jobul `test-doc-pinned` (condiția `pr-without-code`); un proiect PR nu este un candidat acceptat. O etichetă `hotfix` nu renunță la dovezi.

Ambele fluxuri de lucru acoperă PRs în ramuri main/release, împingeri către `main`, expediere manuală și evenimente de grup de îmbinare. Push, dispatch și merge-group rulează selecția completă. Apăsările către `release/**` nu le pornesc (2026-10-18): fiecare modificare a rulat deja matricea pe PR său, iar combinația îmbinată este treaba lui Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Furcăturile și grupurile de îmbinare folosesc alergători găzduiți pentru joburi care, altfel, selectează alergători auto-găzduiți; trebuie verificată o capacitate suficientă găzduită înainte de lansare.

Un PR obișnuit rulează selecția rapidă. Benzile `full-code` ale politicii de admitere (artefact de pachet, Electron smoke, Bun SQLite, ecosistem și clienți de protocol) rulează numai pe o schiță de coadă Mergify sau pe o rulare completă: `gh workflow run ci.yml --ref <branch>`. Suita de integrare (`test-integration`, două fragmente) a părăsit acele benzi pe 2026-11-28 și rulează pe fiecare cod gata PR: în timp ce rula numai în lotul omni-queue, un PR care a întrerupt un test de integrare era verde singur și roșu în lot.

Browser-ul E2E (`test-e2e`, nouă fragmente, condiția `e2e-surface`) le-a lăsat pe 2026-11-29 din același motiv: #21442 a schimbat un mod de tablou de bord, a omis E2E pe propriul CI și a eșuat o specificație în lotul omni-queue. O rulare completă încă îl rulează pentru fiecare diferență cu cod care nu este doar pentru teste. Un PR gata îl rulează, iar `Gate / CI` o cere, atunci când diferența atinge suprafața E2E ; alte PRs sari peste el. Suprafața este o ieșire a clasificatorului, `e2eSurface` (`touchesE2eSurface()` în `scripts/quality/classify-pr-changes.mjs`), citită atât de `if` a postului, cât și de condiția de admitere. Citește ceea ce se schimbă PR pe partea de sus a vârfului de bază: fișierele de îmbinare commit rularea verifică, față de primul său părinte (`scripts/quality/pr-merge-files.mjs`, transmis cu `--e2e-surface-from`). Celelalte steaguri citesc `base.sha..head.sha`, iar pe un PR din spatele bazei sale care diff enumeră, de asemenea, inversat, ce s-a schimbat baza de la punctul de ramificare (#21344, 103 comite în urmă: 333 de fișiere față de 8). Când lista comiterii de îmbinare nu poate fi citită, `e2eSurface` este `true`. Suprafata:

- interfața: domeniul de schimbare `ui` (`src/app/(dashboard)/**` și `src/shared/components/**`), restul `src/app/**` fără `src/app/api/**` și fără handlere de rută (paginile din afara tabloului de bord, layout-urile, `globals.css`, paginile de eroare) și kit-ul vândut `packages/ui-kit/**`, în fiecare caz fără testele și documentele lor;
- intrările prin care trece fiecare pagină: `src/proxy.ts` și `src/server/authz/**` (conducta authz decide accesul la fiecare pagină, inclusiv calea către `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (un bump de `next`, `react` sau `@playwright/test` schimbă aplicația sau propriul ruler al suitei), `src/i18n/request.ts` și fără documentele lor de testare și `src/i18n/routeNamespaces.generated.json`;
- fișierele proprii ale suitei: `tests/e2e/**` fără fișierele `*.test.*` de acolo (`ecosystem`, `protocol-clients` și `system-failover` aparțin altor joburi; Playwright lui `testMatch` este `**/*.spec.ts`, deci ceea ce contează sunt specificațiile și modulele de lângă ele pe care le importă), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` (serverul Playwright `scripts/dev/run-next-playwright.mjs`.

Lăsat afară intenționat, așa că un astfel de PR îndeplinește în continuare specificațiile E2E mai întâi în lotul omni-queue:

- `package.json` singur: scripturile sale se schimbă des și nu schimbă aplicația (o denivelare de dependență modifică și `package-lock.json`, care contează);
- `public/**`: fișiere statice pe care serverul le servește așa cum sunt;
- `src/i18n/messages/**`: un difer de numai catalog nu este cod, astfel încât construcția de care are nevoie jobul E2E nu rulează pentru el, iar valul de traducere aparține ediției;
- cârlige partajate și depozite în afara acelor căi: niciun prefix de cale nu le delimitează fără un grafic de import;
- Cod backend: `src/app/api/**` și fiecare handler de rută Next (`route.ts`, `.tsx`, `.js`, `.mjs`) în altă parte sub `src/app/**`, cum ar fi `src/app/a2a/route.ts` și `src/app/healthz/route.ts`. Un handler sub `src/app/(dashboard)/**` rămâne în domeniul `ui`.

PRs care datorează cele nouă fragmente înainte de `Gate / CI` din această condiție, pe lângă caracteristica PRs la suprafață:

- lansarea PR la `main`, odată ce părăsește proiectul: comiterea sa de îmbinare poartă întregul ciclu;
- sync-back PRs (`main` into the next `release/vX.Y.Z`) a cărui îmbinare aduce un fișier de interfață sau una dintre intrările de mai sus;
- robotul PR din `chore/derived-refresh` când schimbă `config/quality/e2e-timings.json`.

Fiecare chitanță JSON identifică SHA extras, rularea fluxului de lucru și încercarea. CLI respinge o nepotrivire checkout/event SHA. Testele fluxului de lucru leagă calitatea de membru al politicii de lista `needs` a jobului de verdict, astfel încât o bandă nouă sau eliminată să nu poată dispărea în tăcere. Chitanțe acoperă propriul flux de lucru, nu publicarea, implementarea sau elementele interne ale unui scanner de consiliere existent. Activarea ambelor nume de cec în regulile de ramură este o modificare administrativă separată; adăugarea acestor locuri de muncă nu protejează în sine o sucursală.

### Coada de îmbinare

> **2026-11-19: coada de îmbinare Mergify este retrasă** (decizia proprietarului). `.mergify.yml` nu mai definește o coadă și refuză comenzile Mergify care îmbină sau rescriu o cerere de extragere. Lansările PRs sunt îmbinate manual sub setul de reguli ale depozitului „Necesită porți verzi pentru lansarea activă” (`Gate / CI` + `Gate / Quality`) până când omni-queue rulează în modul live, iar apoi prin omni-queue ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Gestionarea fluxului de lucru al schițelor Mergify descrisă mai jos este încă în `ci.yml` și `quality.yml`, dar nicio schiță Mergify nu mai este deschisă.

Eticheta `queue` trimite un PR la coada Mergify (`.mergify.yml`). Mergify deschide o schiță PR pe o ramură `mergify/merge-queue/`, CI rulează selecția completă acolo, iar PR original fuzionează când `Gate / CI`, `Gate / Quality` și `Merge integrity (changelog + generated skills)` trec.

După o scoatere din coadă, o apăsare nu reia întotdeauna PR. Comentează `@mergifyio queue` la el.

### PR title/body editează și redirecționează

`ci.yml`, `quality.yml` și `api-route-typecheck.yml` ascultă evenimentul `pull_request` `edited`, pe care GitHub îl trimite pentru două lucruri diferite:

- **O schimbare de bază** (o rețintire, ca la fiecare lansare-înghețare). Evenimentul poartă `changes.base`. Executarea folosește grupul de concurență partajat, deci anulează rularea învechită pe vechea bază. La fel ca un `synchronize`, testează îmbinarea de testare a lui GitHub a PR, dar un retarget nu reconstruiește întotdeauna acea îmbinare: la o eliberare-înghețare, GitHub păstrează unul mai mic de 12 ore, iar rularea testează din nou vechea bază. `scripts/release/rehome-open-prs.mjs` așteaptă acele 12 ore, iar `--recheck` ul său listează PRs al cărui CI a rulat ultima dată pe vechea bază. Regula este în `scripts/release/lib/test-merge.mjs`.
- **O editare de titlu sau de corp** (`changes.title` sau `changes.body`, nu `changes.base`). Boții fac mai multe pe cerere de extragere: Mergify își scrie rezumatul cozii în schițele sale, CodeRabbit rezumatul său, aplicația Blacksmith subsolul său. O astfel de rulare are propriul grup de concurență (`-metadata-edit-<run_id>`), deci nu poate anula rularea reală pe același cap și fiecare job este omis, inclusiv `Merge integrity`. Runda se încheie `skipped`.

Un eveniment `edited` care nu numește nicio modificare rulează totul.

Un job omis este denumit după expresia sa `name:` neevaluată, astfel încât fiecare job a cărui verificare o citește un consumator după nume (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) are un nume de expresie. Lucrarea omisă a unei rulări de editare nu ia niciodată numele cerut, iar verificarea rulării reale rămâne cea mai nouă din acel nume pentru regulile de ramură, Mergify și omni-queue. O verificare omisă cu numele solicitat s-ar fi citit ca fiind transmisă regulilor de ramură și ca eșuată la Mergify, care a scos din coada #18961 pe unul (2026-11-04). omni-queue nu lasă o rulare care a încheiat `skipped` să înlocuiască rulările reale pe acel cap ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Contractul este fixat de `tests/unit/ci-mergify-candidate.test.mjs` și `tests/unit/merge-queue/workflows.test.mjs`.

### Dovezi reținute în reductorul de acceptare

`scripts/quality/validate-release-acceptance.mjs` reduce un plan furnizat și manifestele acestuia; nu stabilește că planul acoperă întreaga conductă de eliberare. Rapoartele sale stabilesc în mod explicit `releaseAcceptance: false`, chiar și atunci când acel plan este `VERIFIED`. Fluxul de lucru `release-acceptance.yml` folosește în continuare dispozitive de umbră, nu chitanțe reale de construcție, pachet, boot sau promoție.

CLI cere ca `--evidence-root` să verifice dovezile reținute. Fișierele sunt rezolvate ca `<evidence-root>/<artifact_id>/<member>` și indexate ca SHA-256. O înregistrare PASS fără dovezi, un fișier lipsă sau schimbat, o cale nesigură sau un link simbolic împiedică verificarea. Fișierele lipsă nu sunt echivalente cu jurnalele de succes goale. Verificările SHA/run/attempt existente rămân independente: octeții potriviți nu pot salva o chitanță veche. Integritatea fișierului nu este dovada autenticității execuției sau promovarea artefactului.

### Inventar de scanare statică

Inventarul npm-alias cu versiune și apartenența la scanare statică se află în `config/quality/gate-manifest.json`. Rulați `npm run check:gate-manifest` pentru a valida numele de script și comenzile exacte împotriva `package.json`; adăugările, eliminările și deriva de comandă nu reușesc atât cârligul local, cât și joburile de modificare a clasificarii din CI. Un alias nu este o lucrare de flux de lucru, o instanță de matrice sau un caz de testare: aceste contori nu trebuie să fie prezentate ca interschimbabile.

Utilizați `npm run quality:scan -- --list` sau `npm run quality:scan:fast -- --list` pentru a inspecta aliasurile selectate fără a le executa. Runnerul invocă punctul de intrare npm, astfel încât timpul de rulare al acestuia (inclusiv Bun unde este configurat) este păstrat. Manifestul înregistrează aliasuri din afara acelor profiluri ca fiind invocate separat, iar comenzile de întreținere sunt interzise în profilurile de scanare doar în citire.

Aceste profiluri acoperă numai scanarea statică. Nu certifică testele de produs, acoperirea, ambalarea, controalele externe sau acceptarea completă a lansării de către un candidat. Admiterea fluxului de lucru utilizează `config/quality/admission-policy.json` și `scripts/quality/admission-verdict.mjs` conectate. Profilurile de eliberare-observator rămân separate; inspectează în mod independent cecurile și chitanțele aplicabile. Comenzile statice ale observatorului complet sunt declarate în `config/quality/release-green-static-profile.json`, inclusiv `audit:deps`, selecția testului de mutație și verificările de traducere. Încărcătorul validează comenzile npm față de declarațiile package.json și CI/Quality modelate; respinge deriva în loc să execute jetoane shell ca argumente. Ieșirea SKIP/INCOMPLETE necesară scanerului nu poate stabili PASS. Profilul înregistrează excluderile sale externe și nu înlocuiește acoperirea găzduită, matricele de testare, pachetul sau dovezile de implementare. Inventarul de proză de mai jos este o referință, nu o dovadă că o poartă de fapt a funcționat.

Scripturile trăiesc sub `scripts/check/` (porți de politică) și `scripts/quality/` (motor cu clichet). Sursa CI a adevărului este `.github/workflows/ci.yml`.

### Lansați calea rapidă PR (`quality.yml`)

`.github/workflows/quality.yml` completează CI pe main/release PRs, împinge la `main`, trimite și îmbina grupuri. PRs folosește verificări rapide filtrate de cale. Compilarea duplicată dezactivată definitiv a fost eliminată; verificările build/package/boot reale rămân în CI. Unit Suite și Vitest rulează numai în CI (`Unit Tests (N/16)` și `Vitest`).

| Post                                             | Domeniul de aplicare                                                                                                             | Blocare              |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs și docs-all                                                                                         | Da                   |
| `Fast Quality Gates`                             | Cod PRs; Verificările statice nu se execută lucrări ci.yml, clichete cu cod nou, clichet TS7, teste de frați uitate (consiliere) | Da                   |
| `Impacted unit tests (TIA shadow)`               | Cod PRs; unitatea testează impactul schimbării, ca dovadă pentru #8084 (în afara `Gate / Quality`)                               | Nu                   |
| `Merge integrity (changelog + generated skills)` | PRs fără schiță ; jurnalul de modificări și sincronizarea abilităților generate                                                  | Da, inclusiv furcile |

#### Raportul testelor de frați uitate

`npm run check:forgotten-sibling-tests` rulează ca un pas consultativ al `Fast Quality Gates` și reutilizează soluția de import din spatele hărții de impact al testului. Pentru fiecare modul de producție modificat, raportează lanțuri `changed module/symbol -> static consumer -> candidate sibling test` deterministe atunci când testul candidat este absent din difer-ul de solicitare pull. Rezumatul Markdown și rezultatul JSON sunt păstrate ca artefact al fluxului de lucru `forgotten-sibling-tests` pentru calibrare înainte de orice lansare de blocare.

Reexporturile de baril și importurile dinamice sunt doar diagnostice de rezoluție; nu creează niciodată o constatare de blocare. Excepțiile revizuite live în `config/quality/forgotten-sibling-allowlist.json`. Fiecare intrare trebuie să denumească testul consumatorului și candidatului, să ofere o justificare specifică și să conecteze o problemă GitHub sau o cerere de extragere. Intrările malformate nu s-au închis. Excepțiile nu pot suprima un test candidat șters sau un diff care adaugă `.skip`/`.todo`; slăbirea afirmației și alte mascări rămân deținute de poarta `check:test-masking` care blochează independent.

### Job: `lint`

Se rulează pentru modificări de cod în PRs admis la `main` sau `release/**`. Blocurile fuzionează la eșec.

| Script (`npm run ...`)            | Validează                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Blocare                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | Versiunea Node.js este în intervalul acceptat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                          |
| `check:cycles`                    | Importuri circulare în toate `src/` + `open-sse/` (bazat pe AST, tsconfig `paths` rezolvat). Bare exits 1 ori de câte ori există vreun ciclu (fail-closed de la #15281) și listează SCCs. `check:cycles:ratchet` (ce rulează CI ) se blochează atunci când numărul depășește plafonul `metrics.cycles` în `quality-baseline.json` — în prezent 14, `direction: down`, deci poate scădea doar (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da (clichet)                                |
| `check:boundary`                  | Cuplare `open-sse → src` : importuri unice fișier-la-fișier din motor în aplicație (`scripts/quality/measure-boundary.mjs`; lista marginală este stocul de remediere core/module-split v4). Raport consultativ = complet (la fel ca `quality:boundary`). `check:boundary:ratchet` (ce rulează CI, de asemenea în bucla cu clichet `quality.yml` fast-gates) se blochează atunci când numărul depășește plafonul `metrics.boundaryOpenSseToSrc` în `quality-baseline.json` — însămânțat la măsurat 771, `direction: down`; `--update` doar o scade; relativă de bază pe PRs (`--base-ref`, vezi mai jos)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da (clichet)                                |
| `check:route-validation:t06`      | Scheme Zod prezente pe toate rutele (politica de nivel 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Da                                          |
| `check:any-budget:t11`            | Numărul `@ts-expect-error // any` nu depășește bugetul (nivelul 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                          |
| `check:provider-consistency`      | Fiecare furnizor din `providers.ts` are o intrare care se potrivește în `providerRegistry.ts` (și invers, în lista de permise)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Da                                          |
| `check:model-lifecycle`           | Cele trei tabele de rutare întreținute manual rămân în concordanță cu instantaneul ciclului de viață înregistrat (#11503): `FITNESS_TABLE` (`taskFitness.ts`) nu înregistrează niciun ID retras pe care `REGISTRY` îl poate ruta; fiecare țintă `BUILT_IN_ALIASES` este prezentă în `REGISTRY` și absentă din snapshot-ul retras; fiecare ID retras încă în `REGISTRY` este redirecționat sau listat în `allowedRetiredInCatalog`; și nicio sursă sau țintă `DEFAULT_DEGRADATION_MAP` nu apare retrasă în acel instantaneu. Acest lucru nu dovedește că un model este în prezent deservit de un live în amonte. — offline se compară cu `config/quality/model-lifecycle.json`, reîmprospătat manual cu `npm run quality:refresh-model-lifecycle` (rețea; neconectat în CI). `allowedRetiredInCatalog` este un clichet de ardere: adăugați o intrare numai cu o problemă de urmărire.                                                                                                                                                                                                      | Da                                          |
| `check:fetch-targets`             | Fiecare `fetch("/api/...")` din partea client `src/` se rezolvă într-un `route.ts` real                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                          |
| `check:deps`                      | Toate dep-urile `npm install` -able din fiecare `package.json` din repo sunt în `dependency-allowlist.json`; pachete noi dezactivate sau neglijate marcate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Da                                          |
| `audit:deps`                      | Auditul npm al tuturor celor cinci fișiere de blocare independente (rădăcină, Electron, pluginuri OpenCode v1/v2 și furnizor). Avizele ridicate și critice blochează o solicitare de extragere care modifică un `package.json` sau `package-lock.json` al acelor rădăcini și fiecare rulare non-PR (Verde-Verde se deschide de bază-roșu); alte solicitări de extragere primesc un avertisment. Excepțiile revizuite, care expiră în `config/quality/dependency-audit-exceptions.json` (partajate cu `check:vuln-ratchet`) pot acoperi avizele enumerate, non-critice ale unui pachet exclusiv pentru dezvoltatori; vezi „Excepții de consultanță privind dependența” de mai jos. Auditurile lipsă sau eșuate sunt INCOMPLETE și bloc. Se păstrează hash-urile și rapoartele de blocare per domeniu.                                                                                                                                                                                                                                                                                      | Da                                          |
| `check:lockfile`                  | Integritatea fiecărui `package-lock.json` urmărit (root, Electron și pachetele OpenCode ) — https registry, hash-uri de integritate, adrese care se potrivesc cu numele pachetului, fără suprascrieri gazde                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                          |
| `check:licenses`                  | Lista permisă de licență SPDX pentru dependențe de producție                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Da                                          |
| `check:tracked-artifacts`         | Fără artefacte de construcție/linkuri simbolice `node_modules` comise (se rulează și în Husky pre-commit; pre-push este intenționat ușor — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                          |
| `check:ai-attribution`            | Fără trailer AI/bot `Co-Authored-By` sau subsol generație AI în comiterile PR, titlul sau corpul — Hard Rule #16 (în bucla `quality.yml` fast-gates pentru PR→ `release/**` — citește sarcina utilă a evenimentului, no-op off PRs — `ci.yml` un pas doar PR-only pentru PR→; de asemenea `main` cârligul husky `commit-msg` #14436                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `check:vitest-exclusions`         | Fiecare excludere Vitest denumește o problemă de urmărire și apare în `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Da                                          |
| `check:file-size`                 | Fișierele sursă (`.ts`/`.tsx` în `src/`, `open-sse/`, `electron/`, `bin/`) rămân în `cap` și fișierele de testare (`*.test.ts(x)`) în `testCap`; fișierele înghețate în `file-size-baseline.json` (`frozen` / `testFrozen`) nu trebuie să depășească dimensiunea lor înregistrată                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Da                                          |
| `check:error-helper`              | Răspunsurile de eroare în executors/handlers folosesc `buildErrorBody()` / `sanitizeErrorMessage()` (regulă dură #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                          |
| `check:migration-numbering`       | Numele fișierelor de migrare: vechea serie `001`–`241` este înghețată, iar fișierele noi sunt `YYYYMMDDHHMMSS_<description>.sql`. Împotriva bazei PR respinge o migrare eliminată, una redenumită fără o intrare de compatibilitate și una necomandată sau editată a cărei schemă finală nu face naveta. De asemenea, rulează în cârligul de pre-commitere husky atunci când commit-ul pune în scenă un fișier sub `src/lib/db/migrations/` (nume, duplicate și numai seria înghețată; comparația cu baza rămâne în CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:public-creds`              | Fără chei literale OAuth `client_id`/`client_secret` sau Firebase Web în afara `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Da                                          |
| `check:db-rules`                  | Fără SQL brut în afara modulelor `src/lib/db/` ; fără baril-import din `localDb.ts` (Reguli dure #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Da                                          |
| `check:known-symbols`             | Executorii furnizorilor, strategiile de rutare și traducătorii înregistrați în tabelele lor de expediere se potrivesc cu fișierele de pe disc — fără simboluri orfane sau nedeclarate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Da                                          |
| `check:route-guard-membership`    | Fiecare rută care generează un proces copil este clasificată după `isLocalOnlyPath()` (Reguli dure #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Da                                          |
| `check:test-discovery`            | Fiecare fișier `*.test.ts` / `*.spec.ts` din repo este colectat de cel puțin un testist (clichet: lista orfană din `test-discovery-baseline.json` poate doar să se micșoreze)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Da                                          |
| `check:test-tla-order`            | Niciun fișier `node:test` sub `tests/unit` nu înregistrează un test, atinge un `await` de nivel superior, apoi înregistrează mai multe (#18045; clichet: `test-tla-order-allowlist.json` poate doar să se micșoreze)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Da                                          |
| `check:agent-skills-sync`         | Artefactele generate de abilități de agent se potrivesc cu catalogul lor sursă (fără derive). Modul de lansare verifică fiecare abilitate; o caracteristică PR (mod `pr` ) verifică numai abilitățile al căror text generat îl editează — vezi [Fișiere generate și linii de bază derivate](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:provider-asset-provenance` | Furnizorul logos/assets are o înregistrare înregistrată de proveniență                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `lint:json`                       | Fișierele de configurare JSON analizează și îndeplinesc regulile repo lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `typecheck:core`                  | compilare TypeScript fără erori (doar avertismente consultative)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Da                                          |
| `typecheck:noimplicit:core`       | Strict `noImplicitAny` — prospectiv; multe site-uri de apeluri preexistente mai au nevoie de adnotări                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | **Consultativ** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` încadrat în `src/app/(dashboard)/**` (#7033) — Lista de 27 de fișiere a `typecheck:core` nu include nici un tablou de bord TSX și nici `next build` nu îl verifică niciodată de tip (`next.config.mjs` setează `ignoreBuildErrors: true`), astfel încât regresiile cu identificatorul orfan de acolo (#6625/#6909CI erau invizibile. Diferențele față de o linie de bază de numărare per-file/per-TS-code înghețată (`config/quality/dashboard-typecheck-baseline.json`, același model de aplicare învechit ca `check:known-symbols`) — numai erorile NEW dincolo de numărul de referință eșuează poarta; clătiți în jos cu `--update` atunci când o eroare preexistentă este remediată.                                                                                                                                                                                                                                                                                                                                                                                            | Da                                          |
| `check:build-typecheck`           | Verificarea tipului de producție pentru întreaga aplicație peste `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), lista permisă de 27 de fișiere a suprafeței `typecheck:core` și poarta tabloului de bord nu acoperă. Diferențe împotriva `config/quality/build-typecheck-baseline.json`; un număr nou sau crescut per-(fișier, cod) eșuează, un număr mai mic vă cere să faceți clichet. `--update` refuză în timp ce rularea conține o pereche nouă sau crescută, cu excepția cazului în care `--force-regressions` este trecut și refuză un fișier nou liniștit, cu excepția cazului în care `--force-nocheck` este trecut, așa că lărgirea liniei de bază pentru a deveni verde și acordarea unei tăcere permanente sunt două acte deliberate separate. Un `--force` gol este respins. De asemenea, scanează domeniul de construcție pentru `@ts-nocheck` față de `config/quality/ts-nocheck-baseline.json`, deoarece un fișier care îl folosește nu raportează nicio diagnosticare și, altfel, ar fi invizibil pentru fiecare poartă. | Da                                          |

#### Două programe de verificare a tipurilor răspund diferit

`typecheck:core` și `check:build-typecheck` compilează programe diferite sub opțiuni diferite, iar același fișier poate fi curat într-unul și plin de erori în celălalt.

`tsconfig.build.json` setează `"strict": false`, deci `noImplicitAny` este dezactivat. Configurația de bază compilează o listă de 27 de fișiere cu opțiuni mai stricte și urmează graficul de import al fiecărei intrări, astfel încât fișierele care nu apar niciodată în programul de compilare sunt încă verificate acolo.

Consecința contează atunci când se judecă dacă un fișier este tastat:** zero diagnosticare sub `check:build-typecheck` nu înseamnă zero** . Eliminarea `@ts-nocheck` din 26 de fișiere a arătat că 23 dintre ele sunt curate în programul de compilare; șaisprezece dintre acestea au apărut în jur de 120 de erori implicite – orice erori în cea strictă. Verificați ambele înainte de a apela un fișier curat.

### Job: `quality-gate`

Rulează după `lint` (citește raportul ESLint al jobului lint), în paralel cu shards-ul unității și `test-coverage`: nu așteaptă acoperire. Blocurile fuzionează la eșec.

| Scenariul                    | Validează                                                                                                                                                                                   | Blocare                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `quality:collect`            | Emite `quality-metrics.json` (ESLint warning/error contorizează din raportul lucrării scame, acoperirea OpenAPI și i18n UI ; niciun raport de acoperire în acest job)                       | Da (în amonte de clichet) |
| `quality:ratchet`            | Fiecare valoare din `quality-baseline.json`, cu excepția `coverage.*` nu a regresat (`--allow-missing --except coverage.`; avertismente ESLint ≤ linia de bază)                             | Da                        |
| `check:duplication`          | Dublarea codului (jscpd@4) nu depășește valoarea de bază în `quality-baseline.json`                                                                                                         | Da                        |
| `check:complexity`           | Complexitatea ciclomatică la nivel de fișier nu depășește limita (core ESLint `complexity` + `max-lines-per-function`)                                                                      | Da                        |
| `check:cognitive-complexity` | Clichet de complexitate cognitivă (`eslint-plugin-sonarjs`) — separate ESLint pass; CI rulează ambele îmbinate ca pas unic `check:complexity-ratchets`                                      | Da                        |
| `check:dead-code`            | Exporturile/fișierele neutilizate clichetul (knip) nu regresează față de linia de bază                                                                                                      | Da                        |
| `check:compression-budget`   | Buget de referință de compresie — per motor pentru economii de simboluri nu trebuie să regreseze                                                                                            | Da                        |
| `check:type-coverage`        | Clichet tip procent (`type-coverage`) nu regresează; însumează în mare măsură `typecheck:noimplicit:core`                                                                                   | Da                        |
| `check:codeql-ratchet`       | Numărul de alerte CodeQL deschise nu regresează (se citește prin `gh api`; omite grațios fără simbol) cadența de reîmprospătare — și declanșarea manuală: vezi „clichet CodeQL ” de mai jos | Da                        |
| `check:type-scale-ratchet`   | Scala tip kit: dimensiunile sub 12 px și `font-bold` în `src/` merg doar în jos (`typeScaleSubFloorSizes`, `typeScaleFontBold`); de asemenea, în pre-commit hook                            | Da                        |

#### Clichet de acoperire rulează în `test-coverage`

Valorile `coverage.*` ale `quality-baseline.json` nu sunt judecate în `quality-gate`. Lucrarea `test-coverage` ("Acoperire") le judecă singur, imediat după pasul care construiește raportul fuzionat (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` păstrează valorile al căror nume începe cu prefixul, `--except <prefix>` păstrează toate celelalte valori (`scripts/quality/lib/metric-filter.mjs`). Cu `--only coverage.` colectorul citește rezumatul acoperirii și nimic altceva: fără ESLint walk și fără artefact lint, deci `test-coverage` nu depinde de `lint`.
- Executarea în `test-coverage` este strictă: nu are `--allow-missing`, deci o metrică `coverage.*` a liniei de bază pe care nu o poartă raportul eșuează sarcina. Un filtru care nu selectează nicio valoare de referință (o greșeală de tipar în prefix) iese din 2 în loc să treacă cu valori zero.
- Fiecare măsură a liniei de bază este judecată de exact unul dintre cele două locuri de muncă; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` citește linia de bază și `ci.yml` și nu reușește atunci când cele două felii se suprapun sau lasă o măsurătoare afară.

De ce s-a împărțit: `quality-gate` obișnuia să aștepte `test-coverage` doar pentru a citi rezumatul acoperirii, care punea întreaga lucrare la sfârșitul căii critice CI, iar `--allow-missing` său a transformat un raport de acoperire absent într-un clichet de acoperire omis. Clichetele deterministe rulează acum orice se întâmplă cu fragmentele de unitate sau cu jobul de acoperire. O regresie de acoperire eșuează jobul `test-coverage` (bifați „Acoperire”), nu mai este „Clichet de calitate”.

#### Acoperire unității: îmbinat pe fragment

Each `test-unit` shard folds its own raw V8 coverage, and `test-coverage` folds the 16 results into the report that decides. On every event (a pull request, a push, an omni-queue candidate, `merge_group`, a dispatch):

- fiecare fragment rulează suita cu acoperire brută V8, îl sigilează (`prepare-v8-coverage.mjs pack`), pliază artefactul sigilat într-un agregat parțial (`prepare-v8-coverage.mjs merge-shard`, cu admiterea, verificarea și utilizările `prepare` fold) și îl încarcă ca `coverage-partial-<attempt>-<shard>`. Parțialul poartă manifestul brut sigilat din care a fost pliat (`pack-manifest.json`, octet pentru octet). Un ciob verde nu încarcă nimic altceva; un fragment roșu încărcă fișierele brute ca `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` alege producătorul fiecărei shard cu `select-v8-coverage.mjs <receipt> 16 partial` (cea mai recentă încercare a shard-ului, reușită, cu pașii de ambalare, îmbinare și încărcare finalizați: regula pe care artefactele brute au urmat-o, în conformitate cu propria politică de primire `v8-shard-partial-provenance-v1`), descarcă acele 16 părți parțiale după id-ul artefactului, le pliază (`prepare-v8-coverage.mjs combine`) și redă rapoartele de acoperire c8 de mai sus.

Nu se închide. `combine` oprește lucrarea înainte de a rula c8 atunci când lipsește un parțial, este dintr-o altă încercare, rulare sau candidat, a fost modificat (ambalat sau hash brut), este un artefact brut sub numele unui parțial, nu este unul pe care l-a ales chitanța, a fost fuzionat sub o altă rădăcină de checkout decât celelalte sau precizează intrări brute, octeți sau surse candidate, altele decât manifestul candidat. `prepare` și `merge-shard` refuză un parțial sub numele unui artefact brut și fiecare fragment așteptat trebuie să aducă acoperire instrumentată. Verificarea față de manifestul sigilat este declarativă: dovedește că parțialul și manifestul pe care îl poartă sunt de acord, nu că parțialul a fost pliat din acele fișiere brute, deci un fals parțial și sigilat din nou cu un manifest potrivit trece, ca un artefact brut falsificat trecut înainte. `tests/unit/build/v8-shard-partials.test.mjs` și `tests/unit/build/v8-partial-selection.test.mjs` pin refuzurile; `tests/unit/build/ci-coverage-per-shard.test.mjs` fixează fluxul de lucru și își execută pașii cap la cap.

Măsurat pe runde reale (46251359087 și 46277472990): un parțial cântărește 25–29 MB, unde artefactul brut al ciobului cântărea 2,6–2,8 GB. Un fragment rulează cu 40–70 s mai mult: `merge-shard` durează 55–90 s, iar încărcarea brută pe care o înlocuiește a durat 15–26 s. Cel mai lent fragment măsurat cu îmbinarea în interior a durat 27,8 minute, aproximativ 7 sub limita `test-unit` de 35 (la fiecare eveniment). Pasul de îmbinare are două plafoane, așa că o îmbinare suspendată eșuează pasul și shard-ul își păstrează în continuare fișierele brute: comanda rulează sub `timeout --kill-after=30s 300` în interiorul carcasei jobului, iar `timeout-minutes` de 6 minute a pasului rămâne ca mijloc de protecție a agentului care rulează. Numai plafonul agentului nu s-a declanșat când s-a blocat fragmentul 3 al candidatului b156 (post 142010779551, anulat la limita locului de muncă 30 de minute mai târziu). Heap-ul său este de 2048 MB per izolat V8: firul principal și până la 4 fire de verificare rămân în interiorul celor 16 GB ale alergătorului , unde 8192 MB permit fiecare 40 GB. Se întoarce timpul în `test-coverage`: nu mai descarcă artefactele brute (126–259 s; 211 MB de parțiale în loc de 21,8 GB), nu mai eliberează mai întâi discul runner (52–147 s; un alergător găzduit avea 87 GB liberi înainte de acel pas de rulare, care raportează Mergez) și nu mai făcea raw fold, care raportează Mergez + poarta + ia 711–764 s; `combine` a durat 26–29 s.

**O schimbare în numere.** Plierea per-shard este de acord cu plierea completă a fiecărei intrări brute asupra numărului de execuții la fiecare offset al fiecărei funcție (87.079 de funcții în comparație cu acea rulare, niciuna cu un număr diferit), și așa mai departe instrucțiuni, linii și funcții, care au fost identice. Nu este de acord asupra modului în care sunt imbricate intervalele adiacente: biblioteca de îmbinare unește intervale adiacente de număr egal la fiecare pas, astfel încât imbricarea depinde de ordinea în care se întâlnesc probele, iar c8 numără o ramură pe interval. În acea perioadă, pliul per-shard a numărat încă 1.360 de ramuri acoperite și 1.359 de ramuri în total: 84,86% au devenit 84,93% (+ 0,07 puncte). Este o schimbare unică a metodei, nu zgomot: reordonarea acelorași intrări ale pliului complet a mutat numărul de ramuri cu cel mult 5 din 10.838 pe un eșantion de 159 de fișiere brute. Clichet de acoperire nu se mișcă din cauza asta: `coverage.branches` (linia de bază 65.08, direcția în sus) eșuează doar la o cădere, iar `--require-tighten` este consultativ în timp ce `_policy.requireTighten` este `false` (faza de viteză). Linia de bază este re-măsurată prin lansare, niciodată prin această schimbare.

**Cum s-a decis schimbarea.** Până la comutare, îmbinarea per-shard a rulat în umbră la cererile de extragere, lângă fold-ul complet, iar `scripts/ci/compare-v8-coverage-shadow.mjs` le-a comparat pe cele două (artefact `coverage-shadow-compare`, păstrat 14 zile). De asemenea, `acceptable` său a cerut ca totalurile de ramuri să rămână în zgomotul de ordine măsurat (0,05% din referință), pe care diferența de imbricare de mai sus o depășește prin construcție, deci criteriul comutatorului este `equivalent`: aceleași intrări, scripturi, funcții și hărți sursă, același număr la fiecare offset și declarații, linii și funcții identice. Plierea completă (`prepare`, pe care `select-v8-coverage.mjs` încă servește atunci când nu este numit niciun fel) și comparația rămân pentru uz local: pliați aceleași artefacte brute sigilate în ambele sensuri și comparați.

**Limită cunoscută.** Un parțial nu conține nicio dovadă de transformare, așa că `combine` nu poate proiecta aspectul unei surse a unui fragment pe cel al unei alte: refuză parțialele îmbinate sub diferite rădăcini de checkout în față (`partial-checkout-roots-differ`). Alergătorii găzduiți trec pe o singură cale, astfel încât cioburi de acolo nu diferă niciodată. Variabila de depozit care trimite fragmentele de testare ale unei cereri de extragere către sloturile auto-găzduite (dezactivate din 28-10-2026) le rulează pe căi diferite: activată, jobul Acoperire a fiecărei astfel de solicitări de extragere eșuează cu acel refuz până când părțile poartă acele dovezi (`docs/ops/RUNNER_BOX.md`).

Se știe că un caz modifică numărul de execuții: un eșantion la nivel de funcție (fără detaliu de bloc) care poartă un număr. V8 raportează funcții fără detalii de bloc numai atunci când acestea nu au rulat niciodată, iar niciuna cu numărare nu a apărut în 171 de mii de mostre de funcții reale; îmbinarea incrementală ar păstra numărul primelor două astfel de eșantioane, astfel încât rezultatul ar depinde de care probe se întâlnesc primele.

### Job: `quality-extended`

Lucrări mixte, fără `continue-on-error` la nivel de job: un pas care trece `--ratchet` eșuează jobul la o regresie măsurată față de `quality-baseline.json`. Doar `check:circular-deps` și pasul de instalare a scanerului sunt consultative ( `continue-on-error: true` la nivel de pas). Scanerele externe se instalează prin `gh release download`; `check:secrets` se omite automat (ieșirea 0) când gitleaks este absent, în timp ce `check:vuln-ratchet`, `check:workflows` și `check:openapi-breaking` nu se închid atunci când măsurarea lor lipsește.

| Scenariul                | Validează                                                                                                                                                                                                               | Blocare                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `check:circular-deps`    | Fără dependențe circulare (dpdm)                                                                                                                                                                                        | **Consultativ**                                 |
| `check:bundle-size`      | Dimensiunea pachetului nu depășește limita; eșuează și o dimensiune nemăsurabilă                                                                                                                                        | **Blocare cu --ratchet**                        |
| `check:secrets`          | Scanarea secretă (gitleaks) — omite dacă binarul este absent                                                                                                                                                            | **Blocare cu --ratchet**                        |
| `check:vuln-ratchet`     | Vulnerabilitățile de dependență (osv-scanner) nu regresează — `--ratchet` eșuează ca INCOMPLETE (ieșirea 2) dacă nu sunt măsurate                                                                                       | **Blocare cu --ratchet**                        |
| `check:workflows`        | Workflow lint (actionlint + zizmor); Scanerele missing/broken, rapoartele invalide sau linia de bază cu clichet lipsă nu reușesc ca INCOMPLETE. Constatările valide respectă politica strict/advisory/ratchet selectată | Execuție necesară; Zizmor clichet blocare in CI |
| `check:openapi-breaking` | Contract API public împotriva comiterilor de evenimente fixate (PR merge-base, push before, merge-group base; scheduled/manual checkout primul părinte); măsurarea necesară eșuează închisă                             | **Blocare cu --ratchet**                        |

### Job: `docs-sync-strict`

Se rulează pentru documente sau modificări de cod în PRs admis la `main` sau `release/**`. Blocurile fuzionează la eșec. Lucrarea `docs-gates` din `quality.yml` rulează și `check:docs-all` pentru acele modificări.

| Scenariul                      | Validează                                                                                                                                                      | Blocare                          |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `check:docs-all`               | Meta-poartă care rulează secvenţial cele 6 sub-porţi de mai jos                                                                                                | Da                               |
| ↳ `check:docs-sync`            | Consecvența versiunilor CHANGELOG și OpenAPI, oglinzi stricte `llm.txt` atunci când PR editează rădăcina și verificări complete în oglindă în modul de lansare | Da                               |
| ↳ `check:docs-counts`          | Numărări în proză (număr furnizor, număr migrație etc.). Două moduri: `pr` pe caracteristica PRs, `release` în altă parte — vezi „Valori derivate” de mai jos  | Da                               |
| ↳ `check:env-doc-sync`         | Fiecare env var din `.env.example` este documentată într-un tabel de documente și invers                                                                       | Da                               |
| ↳ `check:deprecated-versions`  | Semnalează versiunile atribuite explicit OmniRoute (3.6.x și versiuni anterioare). Ignoră datele.                                                              | Doar cu `--strict`               |
| ↳ `check:doc-links`            | Link-urile interne de reducere din documente se rezolvă în fișiere reale (formular `[text]`/`(path)` )                                                         | Da                               |
| ↳ `check:fabricated-docs`      | Rute, vars env, comenzi CLI, nume de cârlig și căi de fișiere citate în documente există în baza de cod. Poarta tare prin `--strict`; soft-fail fără steag.    | Da (prin `--strict` în CI)       |
| `check:cli-i18n`               | cheile CLI `t()` există în `bin/cli/locales/en.json` (ambele moduri); paritate pt-BR / zh-CN / zh-TW cu `en.json` numai în modul de eliberare                  | Da                               |
| `check:openapi-coverage`       | OpenAPI spec acoperă cel puțin un etaj cu clichet de rute reale                                                                                                | Da                               |
| `check:openapi-security-tiers` | Adnotările nivelului de securitate din `openapi.yaml` sunt în concordanță cu clasificările `routeGuard.ts`                                                     | **Blocare (o singură direcție)** |
| `check:openapi-routes`         | Fiecare cale din `openapi.yaml` se rezolvă într-un `route.ts` real (anti-halucinație)                                                                          | Da                               |
| `check:docs-symbols`           | Fiecare referință `/api/...` din `docs/**/*.md` se rezolvă într-un `route.ts` real (anti-halucinație)                                                          | Da                               |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — advisory on PRs (oglinzile sunt reîmprospătate de valul de traducere), strict la push și noaptea                | **Consultativ** PRs              |

#### Oglinzile de traducere sunt fișiere derivate (modul PR vs modul de eliberare)

Valul de traducere (`docs/i18n-*` / `chore/i18n-*`, inclusiv `i18n-mirror-refresh.yml` programat ) și reîmprospătarea lansării rescriu oglinzile traduse și `.i18n-state.json`. Caracteristica PRs care schimbă rădăcina `llm.txt` își comite și copiile mecanice. Porțile oglindă își rezolvă modul prin `scripts/check/lib/gateMode.mjs` în această ordine, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, apoi evenimentul Acțiuni. Local rulează implicit la `release`.

- `check:docs-sync` rulează fiecare verificare în modul de eliberare. Modul PR verifică versiunile package.json/OpenAPI, titlurile CHANGELOG rădăcină și documentele înlocuite. O ramură principală declarată ca scriitor de traduceri în `config/quality/derived-paths/*.json` execută strict ambele verificări în oglindă. Un PR care editează `llm.txt` sau copiile sale execută verificarea strictă `llm.txt`, iar un PR care editează oglinzile CHANGELOG traduse execută verificarea strictă CHANGELOG. Ambele lucrări de documente folosesc primul părinte al comiterii de îmbinare PR Actions ca bază de dif. Când un PR modifică rădăcina `llm.txt`, rulați `node scripts/i18n/sync-llm-mirrors.mjs` și comiteți-i ieșirea cu schimbarea rădăcină. Pentru alte PRs verificarea coerenței tolerează deriva `llm.txt` moștenită atunci când există fiecare oglindă, își păstrează separatorul `---` și poartă fie corpul rădăcinii, fie corpul pe care majoritatea oglinzilor îl au.
- `check:pr-derived-paths` permite aceste copii mecanice împreună cu o modificare rădăcină `llm.txt` atunci când copiile comise se potrivesc cu ieșirea copiatorului din versiunile de bază, inclusiv anteturile locale ale acestora. Alte traduceri urmează regulile existente ale familiei derivate.
- Hook-ul pre-commit rulează `check-docs-sync.mjs --mode=pr` deoarece o rulare locală simplă este implicit în modul de eliberare, unde o oglindă învechită moștenită de la bază ar bloca fiecare comitere ulterioară până când valul de translație rulează. Aceeași regulă se aplică oricărei porți care conștientizează modul rulat de un cârlig Husky, cu cârligul care trece `--mode=pr` și rulările în modul de eliberare oferind verdictul strict.
- Teste unitare de conținut în oglindă (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) Modul de lansare — afirmă fiecare localitate. Modul PR afirmă doar oglinzile care sunt curente cu sursa engleză conform `.i18n-state.json` (hash-ul întregului fișier sau hash-ul secțiunii înregistrate a secțiunii pinii de testare) și le omite pe cele învechite cu un motiv. Verificările de proveniență `target_hash` rulează pentru fiecare localitate în ambele moduri. Prospețimea este pe secțiune `## `, unitatea `run-translation.mjs` hashes; o secțiune lungă (inventarul de poartă al acestui fișier este de aproximativ jumătate din el) înseamnă că orice editare în el lasă acele oglinzi învechite, iar afirmațiile lor în modul PR trec până la următorul val. O ancoră pe care sursa engleză nu mai conține se întoarce la comparația întregului fișier.
- `i18n translation drift` — advisory on PRs, strict la push, seara și la eliberare tăiată, astfel încât o oglindă învechită nu poate fi expediată într-o versiune.

`scripts/i18n/sync-llm-mirrors.mjs` (exportat și ca `syncLlmMirrors()`, cu `--dry-run`) rescrie oglinzile `llm.txt` în PR care le schimbă sursa. Reîmprospătarea lansării, valul de traducere și `i18n-mirror-refresh.yml` programat îl rulează și ele. Reîmprospătarea programată detectează derive moștenită cu o rulare uscată și sincronizează copiile înainte de `check:docs-all`.

Cele douăsprezece README SVGs de sub `docs/diagrams/` sunt generate (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` le regenerează pe toate). Fiecare are un test unitar de comparare de octeți (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) care eșuează atunci când fișierul comis este învechit în modul de lansare; într-un PR, `check:generated-artifacts` judecă un SVG PR editează și derivea bazei este lăsată la reîmprospătarea lansării (vezi [Fișiere generate și linii de bază derivate](#generated-files-and-derived-baselines-written-at-release) ) — și `check:docs-counts` citesc numerele canonice din nodurile lor `<text>` — motiv pentru care pasul de conturare păstrează fiecare șir conturat ca șir invizibil în `<text>`. Verificarea numerelor canonice SVG citește fișierele enumerate în `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` și `tier-flow-light.svg`; afirmațiile gratuite pentru totdeauna, intrare în catalog, grup recurent și factori de scoring citesc și `promise-pillars.svg`, `free-tier-budget.svg` și `strategies-grid.svg`. Numărările atrase de acești generatori (total de furnizori, instrumente MCP, strategii de rutare, furnizori gratuiti pentru totdeauna, …) provin din instantaneul de fapte `docs/reference/derived-facts.json` prin `scripts/docs/readmeFacts.mjs`, nu din literale, astfel încât regenerarea unei diagrame pe orice ramură reproduce fișierul comis. `free-tier-budget.svg` își desenează rândurile din același instantaneu (`code.freeTierBudget`, rezumatul catalogului înregistrările probei de fapte), astfel încât o modificare a `FREE_MODEL_BUDGETS` ajunge pe card la următoarea reîmprospătare în loc să devină roșu CI.

### Valori derivate: modurile poarta `pr` și `release`

O caracteristică PR nu scrie niciodată o valoare care depinde de starea bazei sale: furnizor, migrare, instrumentul MCP și contorizarea strategiei, numerele README SVG, instantaneul faptelor. Un singur pas le recalculează pe toate, `npm run release:refresh-derived`, rulate de lansare și de PR de reîmprospătare derivată de noapte. Aşa** între versiuni, baza se află în spatele codului live prin design** , iar o poartă sau un test care a comparat arborele cu codul live ar fi roșu pe fiecare PR după ce un frate a adăugat un furnizor. Prin urmare, porțile care judecă valorile derivate rulează în unul dintre cele două moduri, rezolvate prin `scripts/check/lib/gateMode.mjs` (primul meci câștigă):

1. `--mode=pr|release` pe linia de comandă;
2. variabila de mediu `OMNIROUTE_GATE_MODE` (`pr` sau `release`);
3. automat, din evenimentul GitHub Actions: un `pull_request` al cărui cap nu este `release/v*`, un `merge_group`, sau un push to `omni-queue/**` → `pr`; orice altceva (push, program, dispatch, lansare PR `release/v* → main`, orice rulare locală) → `release`.

Ce `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) eșuează în fiecare mod:

| Modul     | Eșuează                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Are nevoie de fapte în direct |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `release` | Fiecare verificare, egalitate strictă față de faptele culese din arbore (comportamentul pe care l-a avut întotdeauna poarta): un număr învechit, o versiune, un nivel de acoperire sau un număr SVG este o deriva STRICT                                                                                                                                                                                                                                                                        | Da                            |
| `pr`      | Doar ceea ce a făcut modificarea a fost diferit față de baza PR cu aceleași extractoare de revendicări: (1) o valoare gestionată care nu a existat în baza pentru acea verificare și fișier ("PR a editat un număr gestionat — a restabili linia în textul de bază"); (2) o creanță obligatorie pe care baza a fost transportată și capul pierdut. Invarianții de conținut care nu au nevoie de fapte rulează ca în modul de lansare; Verificările numai pentru eliberare sunt listate și omise | Nu                            |

Fișierele agent-instrucțiuni transportă** nu** Număr derivat la toate: `AGENTS.md`, `llm.txt` (și copiile sale `docs/i18n/*/llm.txt` ), bs `AGENTS.md` furk, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` și fiecare `skills/*/SKILL.md` indică la sursă (de exemplu `ROUTING_STRATEGY_VALUES` în `src/shared/constants/routingStrategies.ts`) și la `npm run facts` în schimb. Invariantul „Fără contorizări derivate (fișier de instrucțiuni agent…)” nu reușește o contorizare acolo (furnizori, migrări, instrumente și domenii MCP, strategii de rutare, factori de scor, pachete de moduri) în ambele moduri, astfel încât reîmprospătarea lansării nu trebuie să rescrie niciodată un fișier de instrucțiuni.

În modul `pr` ramurile scriitorului pot edita valori gestionate: `chore/derived-*` (reîmprospătarea nocturnă PR), `release/v*` și undele de translație `docs/i18n-*` și `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Loturile de coadă (`merge_group`, Mergify drafts, `omni-queue/**`) nu sunt judecate din nou: ele însumează PRs poarta deja judecată una câte una.

Coduri de ieșire: `0` clean · `1` STRICT drift (sau soft drift cu `--strict`) sau o încălcare a valorii gestionate · `2` infrastructure — faptele codului nu au putut fi colectate (sonda tsx a eșuat sau a expirat; timeout-ul este `OMNIROUTE_FACTS_TIMEOUT_MS`, implicit PR ) sau poate fi rezolvată în CI. O ieșire 2 nu este niciodată o divergență de documentație: reexecuți lucrarea sau reparați mediul.

Unde rulează fiecare mod:

| Unde                                                                                                                     | Modul                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Caracteristică PR — `ci.yml` job `docs-sync-strict`, pasul `quality.yml` „Acuratețea documentelor”                       | `pr` (automat); locul de muncă trece de bază ca `BASE_SHA` și verifică cu `fetch-depth: 2`                                                                                                                              |
| `merge_group`, candidați `omni-queue/**`, lista completă a porții trenului de îmbinare                                   | `pr`                                                                                                                                                                                                                    |
| Eliberați PR (`release/v* → main`), împinge, rulări programate și manuale                                                | `release`                                                                                                                                                                                                               |
| Lansare-Verde (`scripts/quality/validate-release-green.mjs`)                                                             | Elementele HARD rulează cu `OMNIROUTE_GATE_MODE=pr` („s-a rupt baza?”); elementul DRIFT `derived-refresh` rulează `npm run release:refresh-derived -- --check` (vizualizare strictă, nu deschide niciodată o bază-roșu) |
| Eliberare (`/generate-release` fazele 0a și 1; cablajul de calificare este o modificare separată aprobată de proprietar) | `npm run release:refresh-derived` scrie fișierele derivate; Verificările proprii ale ediției PR rulează apoi în modul `release`                                                                                         |
| `nightly-derived-refresh.yml` (zilnic, cel mai mare `release/vX.Y.Z`, omis sub eliberare-înghețare)                      | `npm run release:refresh-derived -- --profile=nightly`; pe un dif ține ONE PR deschis de la `chore/derived-refresh`; nu se îmbină niciodată                                                                             |

Comenzile din spatele lui:

- `npm run facts` afișează fiecare număr derivat ca JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` afișează o valoare, `--snapshot` citește instantaneul comis în loc de arborele activ. Ieșirea 2 când faptele nu pot fi adunate.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recalculează fișierele derivate într-o singură trecere, în această ordine (ID-urile pasului pentru `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (instantaneul), `docker-pulls`, `numbers` (planul de rescrire al porții numărătorilor aplicat documentelor, apoi transportat la `SKILL.md` `docs/i18n/` `skills` `readme-diagrams`, ), `e2e-timings` (sărit până când arborele expediază `syncE2eTimings`), `ui-keys` (prune keys `en.json` droped and, with `--rewritten-since=<ref>` — default `origin/main` — re-queue English values rescrise de la ultima ediție; valorile sunt traduse în aceeași rulare de către backend-ul configurat în mediu, doar acele chei sau `.env` în `OMNIROUTE_TRANSLATION_*` sunt citite, Fără un backend `__MISSING__` Google profilul de lansare eșuează, noaptea omite cheile, iar `--allow-untranslated` le scrie intenționat), `llm-mirrors` și `verify-generated` (după o scriere, `check:generated-artifacts` și `check:agent-skills-sync` în modul de eliberare trebuie să treacă; `--check` omis și când `--only` pleacă). Pasul `changelog` este de înscriere (`--with-changelog`, numai profilul de lansare). `--profile=nightly` nu atinge niciodată o revendicare a versiunii. Cu `-- --check` nu scrie nimic și iese din 1 atunci când orice fișier s-ar modifica sau o valoare gestionată necesită o editare manuală (enumerând ambele); ieșirea 2 la o defecțiune a infrastructurii. `--json` tipărește rezultatul ca JSON. Pasul `docker-pulls` însumează numărul de trageri ale `diegosouzapw/omniroute` și `cheaperinference/omniroute` pe Docker Hub și scrie insigna formatată în `docs/badges/docker-pulls.json`. Pasul este omis în `--check`, iar reîmprospătarea continuă cu orice fișier de insigna existent intact dacă o solicitare Docker Hub eșuează.
- `docs/reference/derived-facts.json` este instantaneul faptelor utilizate de ultima actualizare. Numai reîmprospătarea îl scrie. Generatorii README SVG îl citesc, iar testele unitare de timp PR compară documentele comise și fișierele generate cu el — niciodată cu codul live. Singura comparație live a suitei este „reîmprospătarea lansării închide ciclul” în `tests/unit/check-docs-counts-sync.test.ts`: cu faptele live, planul de rescriere al reîmprospătării aplicat în memorie nu lasă deriva STRICT pe care nu o raportează, iar replanificarea nu schimbă nimic.

Pentru a reproduce local (o rulare locală este implicit `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Fără o bază rezolvabilă (fără `BASE_SHA`/`BASE_REF`, fără `origin/release/v<version>` local ) o rulare `pr` locală imprimă un avertisment și omite diferența în loc să eșueze.

### Job: `i18n-ui-coverage`

| Scenariul                           | Validează                                                                                                                                                                                          | Blocare                    |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (în linie) | Acoperirea cheii UI i18n este ≥ 65%                                                                                                                                                                | Da (ambele moduri)         |
| `check:ui-icu`                      | Fiecare mesaj din fiecare catalog UI este compilat cu `IntlMessageFormat`                                                                                                                          | Da (ambele moduri)         |
| `check-ui-value-drift` (în linie)   | O engleză rescrisă** valoare** nu lasă nicio traducere învechită în urmă                                                                                                                           | Da (doar modul de lansare) |
| `check-new-key-coverage` (în linie) | O** nou** Cheia engleză este tradusă în fiecare localitate — un marker `__MISSING__:` este respins                                                                                                 | Da (doar modul de lansare) |
| `check-key-completeness` (în linie) | Fiecare catalog UI (și, cu `--catalog=cli`, fiecare catalog CLI ) poartă exact setul de chei al lui `en.json`; în modul `pr`, fiecare catalog PR s-a schimbat față de sine la baza de îmbinare     | Da (ambele moduri)         |
| `check-translation-ratio`           | Raportul de traducere reală per local (identic cu engleza / substituent / frunze lipsă în afara listei de permis) nu trebuie să depășească `config/quality/i18n-translation-baseline.json` + slack | Da (doar modul de lansare) |

Necesită `fetch-depth: 0` — poarta de derivare a valorii diferă `en.json` față de baza de îmbinare.

**Două moduri (din 2026-11-13).** O caracteristică PR adaugă sau rescrie chei în `en.json` (și `bin/cli/locales/en.json`) și nu atinge nicio altă locație; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) nu reușește o caracteristică PR care o face. Celelalte locații sunt completate o dată pe lansare de `release:refresh-derived`, care apelează `syncUiKeys()` în `scripts/i18n/sync-ui-keys.mjs` (adăugați cheile lipsă, tăiați-le pe cele eliminate, marcați traducerile din limba engleză rescrisă cu `rewrittenSinceRef`, traduce), sau printr-un val de traducere. Porțile citesc modul din `scripts/check/lib/gateMode.mjs`: în modul `pr` (funcția PRs, `merge_group`, `omni-queue/**`) porțile din modul de eliberare deasupra printează `SKIP reason=pr-mode` și ieșire 0; în modul `release` (eliberarea PR, împinge la `main`, `workflow_dispatch`, rulări locale) sunt stricte ca înainte, iar pe lansarea PR cele care conștientizează dif-urile primesc `BASE_REF=origin/main`, așa că judecă fiecare cheie adăugată sau rescrisă de ciclu. Previzualizați verdictul caracteristicii PR local cu `--mode=pr`.

Un PR care încă modifică cataloagele locale în modul `pr` (un val de traducere, reîmprospătarea lansării, o remediere numai pentru traducere) nu este omis: `check-key-completeness` judecă fiecare catalog pe care l-a schimbat în raport cu același catalog la baza de îmbinare (`scripts/i18n/lib/touched-catalogs.mjs`) și eșuează la o cheie pe care a pierdut-o catalogul, o cheie `en.json` îi lipsește, o traducere reală transformată într-o valoare care nu mai intercalează textul sau nu mai interpolează placeholders/tags `__MISSING__:` -un șir englezesc pe care PR nu s-a atins. Un catalog nou în PR trebuie să conțină întregul set de chei `en.json`. Asta acoperă, pentru cataloagele pe care le atinge un PR, ceea ce ar vedea raportul și porțile de paritate CLI.

Testele unitare de paritate locală (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) urmează aceleași moduri prin `tests/_helpers/localeParityMode.ts`: în modul `pr` ele omit aserțiunile de paritate cheie și lasă la eliberare reîmprospătează paritatea substituentă a cheilor a căror engleză s-a schimbat de la baza de îmbinare (fiecare cheie atunci când jobul de verificare unitar nu o poate citi). Acel ajutor este** numai** omitere condiționată a modului sancționat: `check:test-masking` numără `.skip(` și `{ skip: true }`, dar nu `{ skip: "<reason>" }` calculat pe care îl returnează, așa că `tests/unit/locale-parity-mode.test.ts` fixează lista de teste permise să-l folosească — adăugarea unuia este o modificare revizuită la acea listă.

#### `check-ui-value-drift` — stale-translation gate

Captează o regresie i18n pe care celelalte porți nu o pot vedea structural: o valoare în limba engleză este rescrisă, iar traducerile derivate din engleza _previous_ rămân în urmă, astfel încât utilizatorii care nu sunt englezi continuă să citească o copie cu încredere, acum greșită.

Acest lucru a fost expediat pe bune. `oauthModal.googleOAuthWarning` a fost rescris când asistentul de conectare Antigravity a aterizat (#5203);** 39 din 43 de localități** a păstrat textul care le spunea operatorilor să „copieze URL complet și să îl lipească mai jos” — un flux care nu poate fi finalizat pentru furnizorul respectiv. A trecut neobservat până la #8463 pentru că:

- `sync-ui-keys` completează numai cheile care sunt** absent** , niciodată cei care sunt** stătut** ;
- `check-ui-keys-coverage` contorizează cheia _prezența_, deci o traducere obținută notează ca fiind acoperită;
- `check-translation-drift` urmărește documentația `docs/i18n/<locale>/**.md` reflectă — nu citește niciodată `src/i18n/messages/*.json`. Se rulează în job `docs-sync-strict`: advisory on PRs, strict la push și seara; valul de translație reîmprospătează oglinzile, nu caracteristica PR.

**Conștient de diferență, nu susținut de linia de bază.** Compară `en.json` la baza de îmbinare cu arborele de lucru; pentru fiecare cheie a cărei valoare în engleză s-a schimbat, orice locație care conține încă o traducere neatinsă este învechită. Asta în mod deliberat** îngheață datoria preexistentă** — a diff nu poate dezvălui din ce engleză veche provine o traducere de lungă durată, așa că poarta judecă doar ceea ce atinge schimbarea actuală. Alternativa (o linie de bază hash per-cheie) ar costa un fișier generat ~ 600 KB, 3 × cea mai mare linie de bază existentă, înregistrându-se la fiecare i18n PR.

Două moduri de a-l satisface:

1. actualizați traducerile afectate sau
2. setați-le la `__MISSING__:<new english>` — timpul de execuție, apoi servește limba engleză corectată (`src/i18n/request.ts::deepMergeFallback`, #7258) și cozile de chei pentru traducere.

Dacă sfoara e** sens** schimbat, prefer** redenumirea cheii** : o cheie nouă nu poate moșteni o traducere învechită. Acesta este modelul #8463 folosit.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Iese din 0 cu `SKIP reason=base-unresolved` atunci când catalogul de bază nu poate fi citit (clonă superficială fără ref de bază), oglindind `check-openapi-breaking`. Numai în modul de lansare: o caracteristică PR rescrie limba engleză și se oprește acolo; reîmprospătarea lansării marchează traducerile pe care le-a lăsat în urmă (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, același `findStaleTranslations`).

### Job: `i18n`

Matrice completă de validare i18n (un job per local). Întregul loc de muncă este consultativ.

| Scenariul                       | Validează                                        | Blocare                                                    |
| ------------------------------- | ------------------------------------------------ | ---------------------------------------------------------- |
| `validate_translation.py quick` | Completitudinea traducerii în funcție de locație | **Consultativ** (`continue-on-error: true` pe toata munca) |

### Job: `pr-test-policy`

Se rulează numai pe solicitări de extragere.

| Scenariul              | Validează                                                                                                                                      | Blocare |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `check:pr-test-policy` | PRs care modifică codul de producție în `src/`, `open-sse/`, `electron/` sau `bin/` trebuie să includă sau să actualizeze teste (Hard Rule #8) | Da      |
| `check:test-masking`   | Fișierele de testare modificate nu reduc numărul de afirmații nete și nu adaugă tautologii `assert.ok(true)`                                   | Da      |
| `check:pr-evidence`    | PR body citează dovezile test/VPS pentru schimbare (mecanizează Hard Rule #18 prin grepping PR prose — fragile, vezi Backlog)                  | Da      |

### Job: `test-vitest`

Aleargă după `build`. Blocurile fuzionează la eșec.

| Suită            | Validează                                                      | Blocare                                                                                                             |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | server MCP (110 instrumente), autoCombo, cache — vitest runner | Da                                                                                                                  |
| `test:vitest:ui` | teste componente UI — vitest runner                            | **Blocare** Eșecurile preexistente — sunt excluse în mod explicit în `vitest.config.ts`; noi eșecuri eșuează treaba |

### Job: `test-doc-pinned`

Se rulează pe o cerere de extragere fără cod care modifică documente sau cataloage de mesaje (`code != 'true'` și `docs == 'true'` sau `i18n == 'true'`). Blocurile se îmbină în caz de eșec (condiția de admitere `pr-without-code`, care oglindește `if` a jobului).

Un astfel de PR omite joburile de unitate, Vitest și integrare, dar unele teste citesc un document sau un catalog ca fișier (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Până în 2026-11-28 au rulat doar în lotul omni-queue, unde un docs PR care a rupt unul a transformat întregul lot în roșu.

| Scenariul                                     | Face                                                                                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Listează fișierele de testare urmărite care denumesc un document sau un catalog modificat sau un director care îl conține                 |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Rulează acea listă cu comenzile `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` și `test:vitest:ui`, citite din `package.json` |

Fișierele modificate sunt citite din comiterea de îmbinare a cererii de extragere, primul părinte împotriva îmbinării (`git diff --name-only --no-renames HEAD^1 HEAD`): ceea ce PR modifică deasupra vârfului de bază, cu ambele căi ale unei redenumiri. Lucrarea nu numește niciun eveniment SHA și nu preia nimic și nu reușește dacă finalizarea nu este o îmbinare cu doi părinți.

Un test denumește un fișier printr-o cale literală, printr-un import (relativ sau prin aliasurile `@/` și `@omniroute/open-sse/` ) sau printr-un șablon cu interpolare, al cărui director static contează (`docs/i18n/${locale}/...` numește `docs/i18n`). Este urmat un nivel de ajutoare: un modul non-test sub `tests/` sau `scripts/` care denumește fișierul modificat fixează fiecare test care îl importă sau îi numește calea. Selecția greșește în ceea ce privește rularea unui test. Un fișier pe care nu îl colectează nicio suită din acest job (o specificație e2e, un test al unui subpachet) este listat în rezumatul jobului și nu este rulat.

O selecție goală încheie lucrarea înainte de orice instalare. Cu codul în diferență, jobul omite: joburile de unitate, Vitest și integrare rulează fiecare test.

Ceea ce selecția încă nu poate vedea și, prin urmare, încă rulează numai în lot:

- un document la care se ajunge prin două sau mai multe module de ajutor (un ajutor al unui ajutor);
- un document citit de un script, testul apare fără a numi calea scriptului ca un literal sau de un modul sub `src/` sau `open-sse/` pe care testul îl importă.

### Fluxuri de lucru nocturne (programate, consultative)

Acestea rulează pe un program cron (și `workflow_dispatch`), niciodată pe PRs. Toate sunt consultative.

| Fluxul de lucru        | Validează                                                                                                                                                                   | Blocare         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `nightly-property`     | teste de proprietăți de verificare rapidă cu un număr mare de rulări aleatoriu de semințe +                                                                                 | **Consultativ** |
| `nightly-resilience`   | poarta de creștere a grămezii, injecție de greșeală de haos, k6 load/soak                                                                                                   | **Consultativ** |
| `nightly-llm-security` | apărător de injecție promptfoo (mod bloc) sonde + garak (sărit fără un secret al furnizorului)                                                                              | **Consultativ** |
| `nightly-schemathesis` | Fuzzing de contract OpenAPI (schemă) împotriva unui OmniRoute activ folosind încălcări ale specificațiilor de suprafețe `docs/openapi.yaml` — / 500s netratați (Fază 8 B.4) | **Consultativ** |
| `nightly-mutation`     | Scorul de testare a mutațiilor Stryker pe banda rapidă a unității — mutanții supraviețuitori supraviețuiesc afirmații slabe                                                 | **Consultativ** |
| `nightly-compat`       | Matricea de compatibilitate a motorului nod în gamele `engines.node` acceptate                                                                                              | **Consultativ** |

Liniile de bază ale performanței (heap, TTFB, build time) sunt înregistrate, nu limitate: vezi [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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
