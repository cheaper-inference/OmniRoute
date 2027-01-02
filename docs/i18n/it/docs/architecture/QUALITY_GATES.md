# Quality Gates Reference (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Questo documento è il riferimento autorevole per tutti i controlli di qualità CI in OmniRoute.
Descrive ciascun controllo, ciò che convalida, il job CI in cui viene eseguito, se utilizza
una baseline ratchet o una politica superato/non superato e se blocca la build o è solo consultivo.

Per un breve riepilogo e per la politica dell'allowlist, consulta la sezione "Quality Gates & Ratchets"
in `AGENTS.md`. Per la valutazione critica, la classificazione della maturità e il piano di
replicazione indipendente dagli strumenti dello stesso sistema, consulta il
[Manuale operativo dei controlli di qualità](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventario dei gate e profili di esecuzione

### Ammissione del candidato

I flussi di lavoro CI e Quality Gates emettono ciascuno un verdetto stabile: `Gate / CI` e `Gate / Quality`. La loro politica di ammissione con versione enumera ogni lavoro a monte come richiesto o consultivo. Un lavoro richiesto applicabile deve avere esito positivo: i risultati mancanti, annullati, saltati, in sospeso e sconosciuti non possono stabilire PASS. Una classificazione valida solo per documenti o solo catalogo può rendere inapplicabile una corsia di codice; uno PR senza codice deve invece il lavoro `test-doc-pinned` (condizione `pr-without-code`); un progetto PR non è un candidato accettato. Un'etichetta `hotfix` non rinuncia alle prove.

Entrambi i flussi di lavoro coprono PRs in rami main/release, push su `main`, invio manuale ed eventi di unione di gruppi. Push, dispatch e merge-group eseguono la selezione completa. I push su `release/**` non li avviano (18-10-2026): ogni modifica ha già eseguito la matrice sul suo PR e la combinazione unita è lavoro di Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). I fork e i gruppi di unione utilizzano corridori ospitati per lavori che altrimenti selezionerebbero corridori self-hosted; La capacità ospitata sufficiente deve essere verificata prima dell'implementazione.

Un normale PR esegue la selezione veloce. Le corsie `full-code` della politica di ammissione (artefatto del pacchetto, Electron smoke, Bun SQLite, client dell'ecosistema e del protocollo) vengono eseguite solo su una bozza della coda Mergify o su un'esecuzione completa: `gh workflow run ci.yml --ref <branch>`. La suite di integrazione (`test-integration`, due frammenti) ha lasciato quelle corsie il 28-11-2026 e funziona su ogni codice pronto PR: mentre funzionava solo nel batch omni-queue, uno PR che ha interrotto un test di integrazione era verde da solo e rosso nel batch.

Il browser E2E (`test-e2e`, nine shards, condition `e2e-surface`) li ha lasciati il 29-11-2026 per lo stesso motivo: #21442 ha cambiato una modale del dashboard, ha saltato E2E sul proprio CI e ha fallito una specifica nel batch omni-queue. Un'esecuzione completa viene comunque eseguita per ogni differenza con codice che non sia di soli test. Uno PR pronto lo esegue e `Gate / CI` lo richiede, quando il differenziale tocca la superficie E2E ; gli altri PRs lo saltano. La superficie è l'output di un classificatore, `e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), letto sia da `if` del lavoro che dalla condizione di ammissione. Legge ciò che PR cambia in cima al suggerimento di base: i file della fusione confermano l'esecuzione, rispetto al suo primo genitore (`scripts/quality/pr-merge-files.mjs`, passato con `--e2e-surface-from`). Gli altri flag leggono `base.sha..head.sha`, e su PR dietro la sua base quel diff elenca anche, invertito, ciò che la base è cambiata dal punto di diramazione (#21344, 103 commit dietro: 333 file contro 8). Quando l'elenco del commit di unione non può essere letto, `e2eSurface` è `true`. La superficie:

- l'interfaccia: il dominio di cambio `ui` (`src/app/(dashboard)/**` e `src/shared/components/**`), il resto di `src/app/**` senza `src/app/api/**` e senza i gestori del percorso (le pagine esterne alla dashboard, i layout, `globals.css`, le pagine di errore) e il kit `packages/ui-kit/**` venduto, in ogni caso senza i relativi test e documenti;
- le voci attraverso cui passa ogni pagina: `src/proxy.ts` e `src/server/authz/**` (la pipeline authz decide l'accesso a ogni pagina, incluso il percorso verso `/login` ), `next.config.*`, `postcss.config.*`, `package-lock.json` (un bump di `next`, `react` o `@playwright/test` cambia l'app o il runner della suite), `src/i18n/request.ts` e `src/i18n/routeNamespaces.generated.json`, senza i relativi test e documenti;
- i file propri della suite: `tests/e2e/**` senza i file `*.test.*` presenti (`ecosystem`, `protocol-clients` e `system-failover` appartengono ad altri lavori; Playwright di `testMatch` è `**/*.spec.ts`, quindi ciò che conta sono le specifiche e i moduli accanto a loro che importano), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` e `scripts/dev/run-next-playwright.mjs` (il server Playwright si avvia).

Lasciato fuori di proposito, quindi un PR di questo tipo soddisfa ancora le specifiche E2E per primo nel batch omni-queue:

- Solo `package.json` : i suoi script cambiano spesso e non cambiano l'app (un aumento delle dipendenze cambia anche `package-lock.json`, il che conta);
- `public/**`: file statici serviti dal server così come sono;
- `src/i18n/messages/**`: un diff solo catalogo non è codice, quindi la build necessaria al lavoro E2E non viene eseguita e l'ondata di traduzione appartiene alla versione;
- hook e negozi condivisi al di fuori di questi percorsi: nessun prefisso di percorso li delimita senza un grafico di importazione;
- codice backend: `src/app/api/**` e ogni gestore del percorso successivo (`route.ts`, `.tsx`, `.js`, `.mjs`) altrove sotto `src/app/**`, come `src/app/a2a/route.ts` e `src/app/healthz/route.ts`. Un gestore sotto `src/app/(dashboard)/**` rimane nel dominio `ui`.

PRs che deve i nove frammenti prima di `Gate / CI` poiché questa condizione, oltre a presentare PRs in superficie:

- il rilascio PR a `main`, una volta uscito dalla bozza: il suo merge commit porta avanti l'intero ciclo;
- il sync-back PRs (`main` nel successivo `release/vX.Y.Z`) la cui unione porta un file di interfaccia o una delle voci di cui sopra;
- il robot PR da `chore/derived-refresh` quando cambia `config/quality/e2e-timings.json`.

Ogni ricevuta JSON identifica lo SHA estratto, l'esecuzione del flusso di lavoro e il tentativo. Lo CLI rifiuta una mancata corrispondenza checkout/event SHA. I test del flusso di lavoro vincolano l'appartenenza alla policy all'elenco `needs` del processo di verdetto in modo che una corsia nuova o rimossa non possa scomparire silenziosamente. Le ricevute coprono il proprio flusso di lavoro, non la pubblicazione, la distribuzione o gli aspetti interni di uno scanner consultivo esistente. L'attivazione di entrambi i nomi degli assegni nelle regole del ramo costituisce una modifica amministrativa separata; l'aggiunta di questi lavori non protegge di per sé una filiale.

### Unisci coda

> **2026-11-19: la coda di unione Mergify è stata ritirata** (decisione del proprietario). `.mergify.yml` non definisce più una coda e rifiuta i comandi Mergify che uniscono o riscrivono una richiesta pull. Le versioni PRs vengono unite manualmente secondo il set di regole del repository "Richiedi porte verdi sulla versione attiva" (`Gate / CI` + `Gate / Quality`) finché la coda omnidirezionale non viene eseguita in modalità live, quindi tramite la coda omnidirezionale ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). La gestione del flusso di lavoro delle bozze Mergify descritta di seguito è ancora in `ci.yml` e `quality.yml`, ma nessuna bozza Mergify viene più aperta.

L'etichetta `queue` invia un PR alla coda Mergify (`.mergify.yml`). Mergify apre una bozza PR su un ramo `mergify/merge-queue/`, CI esegue lì la selezione completa e PR originale si unisce quando `Gate / CI`, `Gate / Quality` e `Merge integrity (changelog + generated skills)` passano.

Dopo una rimozione dalla coda, un push non sempre riaccoda lo PR. Commenta `@mergifyio queue` su di esso.

### PR title/body modifica e retarget

`ci.yml`, `quality.yml` e `api-route-typecheck.yml` ascoltano l'evento `pull_request` `edited`, che GitHub invia per due cose diverse:

- **Un cambio di fondo** (un retarget, come ad ogni release-freeze). L'evento porta `changes.base`. L'esecuzione usa il gruppo di concorrenza condiviso, quindi annulla l'esecuzione obsoleta sulla vecchia base. Come `synchronize`, testa il test merge di GitHub di PR, ma un retarget non sempre ricostruisce quell'unione: in caso di congelamento del rilascio GitHub ne mantiene uno più giovane di 12 ore e l'esecuzione testa nuovamente la vecchia base. `scripts/release/rehome-open-prs.mjs` attende quelle 12 ore e il suo `--recheck` elenca lo PRs il cui CI è stato eseguito l'ultimo sulla vecchia base. La regola è in `scripts/release/lib/test-merge.mjs`.
- **Una modifica del titolo o del corpo** (`changes.title` o `changes.body`, no `changes.base`). I bot ne fanno diversi per richiesta pull: Mergify scrive il riepilogo della coda nelle bozze, CodeRabbit il riepilogo, l'app Blacksmith il piè di pagina. Tale esecuzione richiede il proprio gruppo di concorrenza (`-metadata-edit-<run_id>`), quindi non può annullare l'esecuzione reale sulla stessa testa e ogni lavoro viene ignorato, `Merge integrity` incluso. La corsa si conclude `skipped`.

Un evento `edited` che non nomina né cambia fa funzionare tutto.

I due controlli che leggono il testo vengono eseguiti nuovamente su una modifica del titolo o del corpo, in un piccolo flusso di lavoro tutto loro, `pr-metadata-checks.yml` (check `PR metadata checks`): `check-ai-attribution.mjs` sul titolo e sul corpo e `check-pr-evidence.mjs` sul corpo. Salta le bozze e le richieste pull chiuse. Nessuna regola di ramo o coda lo richiede, e ciò non cambia il verdetto di `Gate / CI`: una richiesta pull che è rossa lì a causa del suo corpo necessita ancora di un push dopo la modifica.

Un lavoro saltato viene denominato in base alla sua espressione `name:` non valutata, quindi ogni lavoro il cui controllo un consumatore legge per nome (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ha un nome di espressione. Il lavoro saltato di un'esecuzione di modifica quindi non assume mai il nome richiesto e il controllo dell'esecuzione reale rimane il più recente con quel nome per le regole di ramo, Mergify e omni-queue. Un controllo saltato con il nome richiesto verrebbe letto come passato alle regole del ramo e come non riuscito a Mergify, che ha rimosso #18961 su uno (2026-11-04). omni-queue non consente a un'esecuzione conclusa `skipped` di sostituire le esecuzioni reali su quella testa ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Il contratto è bloccato da `tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` e `tests/unit/pr-metadata-checks-workflow.test.mjs`.

### Prove conservate nel riduttore di accettazione

`scripts/quality/validate-release-acceptance.mjs` riduce un piano fornito e i suoi manifesti; non stabilisce che il piano copra l'intero percorso di rilascio. I suoi rapporti impostano esplicitamente `releaseAcceptance: false`, anche quando quel piano è `VERIFIED`. Il flusso di lavoro `release-acceptance.yml` utilizza ancora dispositivi ombra, non ricevute di build, pacchetti, avvio o promozioni reali.

La CLI richiede `--evidence-root` di verificare le prove conservate. I file vengono risolti come `<evidence-root>/<artifact_id>/<member>` e sottoposti ad hashing come SHA-256. Un record PASS senza prove, un file mancante o modificato, un percorso non sicuro o un collegamento simbolico impediscono la verifica. I file mancanti non equivalgono a svuotare i log riusciti. I controlli SHA/run/attempt esistenti rimangono indipendenti: i byte corrispondenti non possono salvare una ricevuta scaduta. L'integrità del file non è una prova dell'autenticità dell'esecuzione o della promozione degli artefatti.

### Inventario di scansione statico

L'inventario con versione npm-alias e l'appartenenza alla scansione statica risiedono in `config/quality/gate-manifest.json`. Esegui `npm run check:gate-manifest` per convalidare i nomi degli script e i comandi esatti rispetto `package.json`; aggiunte, rimozioni e deriva dei comandi falliscono sia l'hook locale che i lavori di classificazione delle modifiche in CI. Un alias non è un lavoro del flusso di lavoro, un'istanza di matrice o un caso di test: questi conteggi non devono essere presentati come intercambiabili.

Utilizza `npm run quality:scan -- --list` o `npm run quality:scan:fast -- --list` per ispezionare gli alias selezionati senza eseguirli. Il runner richiama il punto di ingresso npm, quindi il suo runtime (incluso Bun dove configurato) viene preservato. Il manifest registra gli alias esterni a tali profili come richiamati separatamente e i comandi di manutenzione sono vietati nei profili di scansione di sola lettura.

Questi profili coprono solo la scansione statica. Non certificano test del prodotto, copertura, imballaggio, controlli esterni o la completa accettazione del rilascio da parte del candidato. L'ammissione al flusso di lavoro utilizza `config/quality/admission-policy.json` e `scripts/quality/admission-verdict.mjs` collegati. I profili dell'osservatore del rilascio rimangono separati; ispezionare in modo indipendente gli assegni e le ricevute applicabili. I comandi statici completi dell'osservatore sono dichiarati in `config/quality/release-green-static-profile.json`, inclusi `audit:deps`, la selezione del test di mutazione e i controlli di traduzione. Il caricatore convalida i comandi npm rispetto alle dichiarazioni package.json e CI/Quality modellate; rifiuta la deriva invece di eseguire i token della shell come argomenti. L'output SKIP/INCOMPLETE dello scanner richiesto non può stabilire PASS. Il profilo registra le sue esclusioni esterne e non sostituisce la copertura ospitata, le matrici di test, i pacchetti o le prove di distribuzione. L'inventario in prosa riportato di seguito è un riferimento, non una prova che un cancello funzionasse effettivamente.

Gli script vivono sotto `scripts/check/` (policy gates) e `scripts/quality/` (ratchet engine). La fonte della verità CI è `.github/workflows/ci.yml`.

### Rilascia PR percorso rapido (`quality.yml`)

`.github/workflows/quality.yml` integra CI su main/release PRs, invia a `main`, invia e unisci gruppi. PRs utilizza controlli rapidi filtrati dal percorso. La build duplicata disabilitata permanentemente è stata rimossa; i veri controlli build/package/boot rimangono in CI. L'unità suite e vitest vengono eseguite solo in CI (`Unit Tests (N/16)` e `Vitest`).

| Lavoro                                           | Ambito                                                                                                                                           | Blocco                    |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs e docs-all                                                                                                          | SÌ                        |
| `Fast Quality Gates`                             | Codice PRs; i controlli statici non eseguono processi ci.yml, nuovi cricchetti di codice, cricchetto TS7, test sui fratelli dimenticati (avviso) | SÌ                        |
| `Impacted unit tests (TIA shadow)`               | Codice PRs; l'unità testa gli impatti del cambiamento, come prova per #8084 (fuori `Gate / Quality`)                                             | NO                        |
| `Merge integrity (changelog + generated skills)` | PRs non progetto; registro delle modifiche e sincronizzazione delle abilità generate                                                             | Sì, comprese le forchette |

#### Rapporto sui test sui fratelli dimenticati

`npm run check:forgotten-sibling-tests` viene eseguito come passaggio consultivo di `Fast Quality Gates` e riutilizza il risolutore di importazione dietro la mappa di impatto del test. Per ogni modulo di produzione modificato, riporta catene `changed module/symbol -> static consumer -> candidate sibling test` deterministiche quando il test candidato è assente dal diff pull-request. Il riepilogo Markdown e il risultato JSON vengono conservati come artefatto del flusso di lavoro `forgotten-sibling-tests` per la calibrazione prima di qualsiasi implementazione di blocco.

Le riesportazioni dei barili e le importazioni dinamiche sono solo strumenti diagnostici di risoluzione; non creano mai un risultato bloccante. Le eccezioni riviste vivono in `config/quality/forgotten-sibling-allowlist.json`. Ogni voce deve nominare il test del consumatore e del candidato, fornire una motivazione specifica e collegare un problema GitHub o una richiesta pull. Le voci non valide vengono chiuse con esito negativo. Le eccezioni non possono sopprimere un test candidato cancellato o un diff che aggiunge `.skip`/`.todo`; l'indebolimento delle affermazioni e altri mascheramenti rimangono di proprietà del cancello `check:test-masking` blocca in modo indipendente.

### Lavoro: `lint`

Viene eseguito per modifiche al codice ammesso da PRs a `main` o `release/**`. I blocchi si uniscono in caso di fallimento.

| Scrittura (`npm run ...`)         | Convalida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Blocco                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | La versione Node.js rientra nell'intervallo supportato                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | SÌ                                         |
| `check:cycles`                    | Importazioni circolari su tutto `src/` + `open-sse/` (basato su AST, tsconfig `paths` risolto). Bare esce 1 ogni volta che esiste un ciclo (chiuso in caso di errore da #15281) ed elenca SCCs. `check:cycles:ratchet` (cosa esegue CI ) si blocca quando il conteggio supera il limite `metrics.cycles` in `quality-baseline.json` — attualmente 14, `direction: down`, quindi può solo cadere (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Sì (cricchetto)                            |
| `check:boundary`                  | Accoppiamento `open-sse → src` : importazioni univoche da file a file dal motore all'app (`scripts/quality/measure-boundary.mjs`; l'elenco dei bordi è il backlog di riparazione core/module-split v4). Rapporto consultivo = nudo (uguale a `quality:boundary`). `check:boundary:ratchet` (ciò che CI esegue, anche nel ciclo a cricchetto `quality.yml` fast-gates) si blocca quando il conteggio supera il limite `metrics.boundaryOpenSseToSrc` in `quality-baseline.json` — seminato al valore misurato 771, `direction: down`; `--update` lo abbassa solo; relativo di base su PRs (`--base-ref`, vedere sotto)                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sì (cricchetto)                            |
| `check:route-validation:t06`      | Schemi Zod presenti su tutte le rotte (policy Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | SÌ                                         |
| `check:any-budget:t11`            | il conteggio `@ts-expect-error // any` non supera il budget (Catraca livello 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | SÌ                                         |
| `check:provider-consistency`      | Ogni provider in `providers.ts` ha una voce corrispondente in `providerRegistry.ts` (e viceversa, all'interno della lista consentita)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | SÌ                                         |
| `check:model-lifecycle`           | Le tre tabelle di routing gestite manualmente rimangono coerenti con lo snapshot del ciclo di vita archiviato (#11503): `FITNESS_TABLE` (`taskFitness.ts`) non assegna alcun ID ritirato che `REGISTRY` possa instradare; ogni destinazione `BUILT_IN_ALIASES` è presente in `REGISTRY` e assente nello snapshot id ritirato; ogni ID in pensione ancora in `REGISTRY` viene inoltrato o elencato in `allowedRetiredInCatalog`; e nessuna origine o destinazione `DEFAULT_DEGRADATION_MAP` appare ritirata in quell'istantanea. Ciò non prova che un modello sia attualmente servito da un upstream live. — offline viene confrontato con `config/quality/model-lifecycle.json`, aggiornato manualmente con `npm run quality:refresh-model-lifecycle` (rete; non collegato a CI). `allowedRetiredInCatalog` è un meccanismo burn-down: aggiungi una voce solo con un problema di tracciamento.                                                                                                                                                                              | SÌ                                         |
| `check:fetch-targets`             | Ogni `fetch("/api/...")` in `src/` lato client si risolve in un vero `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | SÌ                                         |
| `check:deps`                      | Tutti i punti `npm install` -able in ogni `package.json` nel repository sono in `dependency-allowlist.json`; nuovi pacchetti sbloccati o slopsquat contrassegnati                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | SÌ                                         |
| `audit:deps`                      | verifica npm di tutti e cinque i lockfile indipendenti (plugin root, Electron, OpenCode v1/v2 e provider). Gli avvisi alti e critici bloccano una richiesta pull che modifica `package.json` o `package-lock.json` di quelle radici e ogni esecuzione non PR (il Release-Green notturno apre base-rosso); altre richieste pull ricevono un avviso. Le eccezioni riviste e in scadenza in `config/quality/dependency-audit-exceptions.json` (condivise con `check:vuln-ratchet`) possono coprire gli avvisi elencati e non critici di un pacchetto solo per sviluppatori; vedere "Eccezioni di avvisi di dipendenza" di seguito. Gli audit mancanti o falliti sono INCOMPLETE e bloccati. Gli hash di blocco e i report per ambito vengono conservati.                                                                                                                                                                                                                                                                                                                       | SÌ                                         |
| `check:lockfile`                  | Integrità di ogni `package-lock.json` tracciato (root, Electron e pacchetti OpenCode ), registro https —, hash di integrità, indirizzi che corrispondono al nome del pacchetto, nessuna sostituzione dell'host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | SÌ                                         |
| `check:licenses`                  | Lista consentita della licenza SPDX per le dipendenze di produzione                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | SÌ                                         |
| `check:tracked-artifacts`         | Nessun artefatto di build/link simbolici `node_modules` impegnati (funziona anche in husky pre-commit; pre-push è intenzionalmente leggero — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | SÌ                                         |
| `check:ai-attribution`            | Nessun trailer AI/bot `Co-Authored-By` o piè di pagina di generazione AI nei commit PR, nel titolo o nel corpo — Hard Rule #16 (nel ciclo `quality.yml` fast-gates per PR→ `release/**` — legge il payload dell'evento, no-op off PRs — e un passaggio solo PR in `ci.yml` lint per PR→ `main`; anche l'hook husky `commit-msg` ; sono ammessi coautori umani; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sì (se applicabile)                        |
| `check:vitest-exclusions`         | Ogni esclusione Vitest indica un problema di tracciamento e viene visualizzata in `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | SÌ                                         |
| `check:file-size`                 | I file sorgente (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) rimangono all'interno di `cap` mentre i file di test (`*.test.ts(x)`) all'interno di `testCap`; i file congelati in `file-size-baseline.json` (`frozen` / `testFrozen`) non devono superare la dimensione registrata                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | SÌ                                         |
| `check:error-helper`              | Le risposte agli errori in executors/handlers utilizzano `buildErrorBody()` / `sanitizeErrorMessage()` (regola dura #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | SÌ                                         |
| `check:migration-numbering`       | Nomi dei file di migrazione: la vecchia serie `001`–`241` è congelata e i nuovi file sono `YYYYMMDDHHMMSS_<description>.sql`. Contro la base PR rifiuta una migrazione rimossa, una rinominata senza voce di compatibilità e una fuori servizio o modificata il cui schema finale non commuta. Viene eseguito anche nell'husky pre-commit hook quando il commit mette in scena un file sotto `src/lib/db/migrations/` (solo nomi, duplicati e serie congelate; il confronto con la base rimane in CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | SÌ                                         |
| `check:public-creds`              | Nessuna chiave OAuth `client_id`/`client_secret` letterale o Web Firebase esterna `publicCreds.ts` (regola dura #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | SÌ                                         |
| `check:db-rules`                  | Nessun SQL grezzo al di fuori dei moduli `src/lib/db/` ; nessuna importazione di barili da `localDb.ts` (regole dure #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | SÌ                                         |
| `check:known-symbols`             | Gli esecutori del provider, le strategie di routing e i traduttori registrati nelle loro tabelle di invio corrispondono ai file sul disco — senza simboli orfani o non dichiarati                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | SÌ                                         |
| `check:route-guard-membership`    | Ogni percorso che genera un processo figlio è classificato da `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | SÌ                                         |
| `check:test-discovery`            | Ogni file `*.test.ts` / `*.spec.ts` nel repository viene raccolto da almeno un test runner (il cricchetto: l'elenco orfano in `test-discovery-baseline.json` può solo ridursi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | SÌ                                         |
| `check:test-tla-order`            | Nessun file `node:test` sotto `tests/unit` registra un test, raggiunge uno `await` di livello superiore, quindi ne registra altri (#18045; cricchetto: `test-tla-order-allowlist.json` può solo ridursi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | SÌ                                         |
| `check:agent-skills-sync`         | Gli artefatti generati dalle abilità dell'agente corrispondono al catalogo di origine (nessuna deriva). La modalità di rilascio controlla ogni abilità; una funzionalità PR (modalità `pr` ) controlla solo le competenze di cui modifica il testo generato — vedere [File generati e linee di base derivate](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sì (se applicabile)                        |
| `check:provider-asset-provenance` | Il fornitore logos/assets riporta una voce di provenienza registrata                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | SÌ                                         |
| `lint:json`                       | I file di configurazione JSON analizzano e soddisfano le regole lint del repository                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | SÌ                                         |
| `typecheck:core`                  | Compilazione TypeScript senza errori (solo avvisi informativi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | SÌ                                         |
| `typecheck:noimplicit:core`       | Rigoroso `noImplicitAny` — lungimirante; molti siti di chiamata preesistenti necessitano ancora di annotazioni                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **Consultivo** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` ha come ambito `src/app/(dashboard)/**` (#7033) — La lista consentita di 27 file curata di `typecheck:core` non include alcun dashboard TSX e `next build` non lo controlla mai (`next.config.mjs` imposta `ignoreBuildErrors: true`), quindi le regressioni degli identificatori orfani lì (#6625/#6909) erano invisibili a CI. Differenze rispetto a una linea di base di conteggio per-file/per-TS-code congelata (`config/quality/dashboard-typecheck-baseline.json`, stesso modello di applicazione obsoleto di `check:known-symbols`) solo — errori NEW oltre il conteggio di base non superano il gate; abbassalo con `--update` quando viene corretto un errore preesistente.                                                                                                                                                                                                                                                                                                                                                                                 | SÌ                                         |
| `check:build-typecheck`           | Il controllo del tipo di produzione dell'intera app su `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), la lista consentita di 27 file di `typecheck:core` della superficie e il gate del dashboard non coprono. Differenze contro `config/quality/build-typecheck-baseline.json`; un conteggio nuovo o aumentato per (file, codice) fallisce, un conteggio inferiore richiede di aumentare. `--update` rifiuta mentre l'esecuzione contiene una coppia nuova o sollevata a meno che non venga passato `--force-regressions` e rifiuta un file appena silenziato a meno che non venga passato `--force-nocheck`, quindi ampliare la linea di base per diventare verde e garantire un silenzio permanente sono due atti deliberati separati. Un semplice `--force` viene rifiutato. Esegue inoltre la scansione dell'ambito di compilazione per `@ts-nocheck` rispetto a `config/quality/ts-nocheck-baseline.json`, poiché un file che lo utilizza non riporta alcuna diagnostica e altrimenti sarebbe invisibile a ogni gate. | SÌ                                         |

#### Due programmi di controllo della battitura rispondono in modo diverso

`typecheck:core` e `check:build-typecheck` compilano programmi diversi con opzioni diverse e lo stesso file può essere pulito in uno e pieno di errori nell'altro.

`tsconfig.build.json` imposta `"strict": false`, quindi `noImplicitAny` è disattivato. La configurazione principale compila una lista consentita di 27 file curata con opzioni più rigorose e segue il grafico di importazione di ciascuna voce, in modo che i file che non compaiono mai nel programma di compilazione vengano comunque controllati lì.

La conseguenza è importante quando si giudica se un file è stato digitato:** zero diagnostica sotto `check:build-typecheck` non significa zero** . L'estrazione di `@ts-nocheck` da 26 file ne ha mostrati 23 puliti nel programma di compilazione; sedici di questi sono emersi: circa 120 errori impliciti in quello rigoroso. Controllali entrambi prima di chiamare un file pulito.

### Lavoro: `quality-gate`

Funziona dopo `lint` (legge il report ESLint del lavoro lint), in parallelo con gli shards e `test-coverage` dell'unità: non attende la copertura. I blocchi si uniscono in caso di fallimento.

| Copione                      | Convalida                                                                                                                                                                                             | Blocco                      |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `quality:collect`            | Emette `quality-metrics.json` (ESLint warning/error conta dal rapporto del lavoro lint, copertura OpenAPI e i18n UI ; nessun rapporto di copertura in questo lavoro)                                  | Sì (a monte del cricchetto) |
| `quality:ratchet`            | Ogni metrica in `quality-baseline.json` tranne `coverage.*` non è regredita (`--allow-missing --except coverage.`; ESLint avvisi ≤ baseline)                                                          | SÌ                          |
| `check:duplication`          | La duplicazione del codice (jscpd@4) non supera la linea di base in `quality-baseline.json`                                                                                                           | SÌ                          |
| `check:complexity`           | La complessità ciclomatica a livello di file non supera il limite massimo (core ESLint `complexity` + `max-lines-per-function`)                                                                       | SÌ                          |
| `check:cognitive-complexity` | Cricchetto della complessità cognitiva (`eslint-plugin-sonarjs`) — passaggio ESLint separato; CI viene eseguito entrambi uniti come unico passaggio `check:complexity-ratchets`                       | SÌ                          |
| `check:dead-code`            | Il bloccaggio (knip) delle esportazioni/file inutilizzati non regredisce rispetto al valore di base                                                                                                   | SÌ                          |
| `check:compression-budget`   | I piani di risparmio dei token — del budget del benchmark di compressione per motore non devono regredire                                                                                             | SÌ                          |
| `check:type-coverage`        | Il cricchetto digitato in percentuale (`type-coverage`) non regredisce; sussume in gran parte `typecheck:noimplicit:core`                                                                             | SÌ                          |
| `check:codeql-ratchet`       | Il conteggio degli avvisi CodeQL aperti non regredisce (legge tramite `gh api`; salta con grazia senza token) cadenza di aggiornamento — e attivazione manuale: vedere "CodeQL cricchetto" di seguito | SÌ                          |
| `check:type-scale-ratchet`   | Scala del tipo di kit: le dimensioni inferiori a 12 px e `font-bold` in `src/` scendono solo (`typeScaleSubFloorSizes`, `typeScaleFontBold`); anche nel gancio pre-commit                             | SÌ                          |

#### Il cricchetto di copertura gira in `test-coverage`

Le metriche `coverage.*` di `quality-baseline.json` non vengono giudicate in `quality-gate`. Il lavoro `test-coverage` ("Coverage") li giudica da solo, subito dopo il passaggio che crea il report unito (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mantiene le metriche il cui nome inizia con il prefisso, `--except <prefix>` mantiene ogni altra metrica (`scripts/quality/lib/metric-filter.mjs`). Con `--only coverage.` il raccoglitore legge il riepilogo della copertura e nient'altro: nessuna camminata ESLint e nessun artefatto di lanugine, quindi `test-coverage` non dipende da `lint`.
- L'esecuzione in `test-coverage` è rigorosa: non ha `--allow-missing`, quindi una metrica `coverage.*` della linea di base che il report non riporta fallisce il lavoro. Un filtro che non seleziona alcuna metrica di base (un errore di battitura nel prefisso) esce 2 invece di passare con zero metriche.
- Ogni metrica della linea di base viene giudicata esattamente da uno dei due lavori; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` legge la linea di base e `ci.yml` e fallisce quando le due sezioni si sovrappongono o lasciano fuori una metrica.

Perché la divisione: `quality-gate` aspettava `test-coverage` solo per leggere il riepilogo della copertura, che poneva l'intero lavoro alla fine del percorso critico CI, e il suo `--allow-missing` trasformava un rapporto di copertura assente in un cricchetto di copertura saltata. I meccanismi deterministici ora gestiscono qualunque cosa accada ai frammenti dell'unità o al lavoro di copertura. Una regressione della copertura fallisce il lavoro `test-coverage` (selezionare "Coverage"), non più "Quality Ratchet".

#### Copertura dell'unità: fusa per frammento

Ogni frammento `test-unit` ripiega la propria copertura V8 grezza e `test-coverage` inserisce i 16 risultati nel rapporto che decide. Su ogni evento (una richiesta pull, un push, un candidato omni-queue, `merge_group`, un dispatch):

- ogni frammento esegue la suite con copertura V8 grezza, la sigilla (`prepare-v8-coverage.mjs pack`), piega l'artefatto sigillato in un aggregato parziale (`prepare-v8-coverage.mjs merge-shard`, con l'ammissione, la verifica e la piega utilizzata `prepare` ) e lo carica come `coverage-partial-<attempt>-<shard>`. Il partial contiene il manifest raw sigillato da cui è stato piegato (`pack-manifest.json`, byte per byte). Un frammento verde non carica nient'altro; un frammento rosso carica ancora i suoi file grezzi come `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` sceglie il produttore di ogni frammento con `select-v8-coverage.mjs <receipt> 16 partial` (l'ultimo tentativo del frammento, riuscito, con i passaggi di confezionamento, unione e caricamento completati: la regola seguita dagli artefatti grezzi, secondo la propria politica di ricezione `v8-shard-partial-provenance-v1`), scarica quei 16 parziali per ID artefatto, li piega (`prepare-v8-coverage.mjs combine`) ed esegue il rendering del report c8 con le soglie e il cricchetto di copertura sopra.

Non riesce a chiudersi. `combine` interrompe il lavoro prima che c8 venga eseguito quando manca un partial, è di un altro tentativo, esecuzione o candidato, è stato alterato (il suo hash compresso o grezzo), è un artefatto grezzo con il nome di un partial, non è quello scelto dalla ricevuta, è stato unito sotto un'altra root di checkout rispetto alle altre o indica input grezzi, byte o origini candidate diverse dal manifest sigillato che trasporta. `prepare` e `merge-shard` rifiutano un partial con il nome di un artefatto grezzo e ogni frammento previsto deve portare una copertura strumentata. Il controllo rispetto al manifest sigillato è dichiarativo: dimostra che il partial e il manifest che trasporta concordano, non che il partial è stato piegato da quei file grezzi, quindi un parziale forgiato e sigillato nuovamente con un manifest corrispondente passa, come un artefatto grezzo forgiato è passato prima. `tests/unit/build/v8-shard-partials.test.mjs` e `tests/unit/build/v8-partial-selection.test.mjs` appuntano i rifiuti; `tests/unit/build/ci-coverage-per-shard.test.mjs` blocca il flusso di lavoro ed esegue i passaggi dall'inizio alla fine.

Misurato sulle corse reali (46251359087 e 46277472990): un parziale pesa 25–29 MB mentre il manufatto grezzo del frammento pesava 2,6–2,8 GB. Uno shard dura 40–70 s in più: `merge-shard` impiega 55–90 s e il caricamento raw che sostituisce impiega 15–26 s. Lo shard più lento misurato con la fusione interna ha impiegato 27,8 minuti, circa 7 sotto il limite `test-unit` di 35 (su ogni evento). La fase di unione ha due massimali, quindi un'unione sospesa fallisce la fase e lo shard conserva ancora i suoi file non elaborati: il comando viene eseguito sotto `timeout --kill-after=30s 300` all'interno della shell del lavoro e `timeout-minutes` di 6 minuti della fase rimane come backstop dell'agente runner. Il soffitto dell'agente da solo non si è attivato quando si è bloccato il frammento 3 del candidato b156 (lavoro 142010779551, annullato al limite del lavoro 30 minuti dopo). Il suo heap è 2048 MB per isolato V8: il thread principale e fino a 4 thread di verifica rimangono all'interno dei 16 GB del corridore, dove 8192 MB ciascuno consentiva 40 GB. Il tempo ritorna in `test-coverage`: non scarica più gli artefatti grezzi (126–259 s; 211 MB di parziali invece di 21,8 GB), non libera più prima il disco del corridore (52–147 s; un corridore ospitato aveva 87 GB liberi prima dell'esecuzione di quel passaggio) e non esegue più la piega grezza, che ha fatto sì che Merge + report + gate impiegasse 711–764 s; `combine` ha impiegato 26–29 secondi.

**Un cambiamento nei numeri.** La piega per-shard concorda con la piega completa di ogni input non elaborato sul conteggio delle esecuzioni a ogni offset di ogni funzione (87.079 funzioni confrontate in quell'esecuzione, nessuna con un conteggio diverso), e così via istruzioni, righe e funzioni, che erano identiche. Non concorda su come sono annidati gli intervalli adiacenti: la libreria di unione unisce intervalli adiacenti di uguale conteggio ad ogni passaggio, quindi l'annidamento dipende dall'ordine in cui i campioni si incontrano e c8 conta un ramo per intervallo. In quella corsa il per-shard fold ha contato 1.360 rami coperti in più e 1.359 rami in più in totale: l'84,86% è diventato 84,93% (+ 0,07 punti). Si tratta di un cambiamento una tantum del metodo, non di rumore: riordinare gli stessi input dell'intera piega ha spostato il conteggio dei rami di un massimo di 5 su 10.838 su un campione di 159 file non elaborati. Il meccanismo di copertura non si muove per questo motivo: `coverage.branches` (linea di base 65.08, direzione verso l'alto) fallisce solo in caso di caduta e `--require-tighten` è consultivo mentre `_policy.requireTighten` è `false` (la fase di velocità). La linea di base viene rimisurata dal rilascio, mai da questo cambiamento.

**Come è stato deciso il passaggio.** Fino al passaggio, l'unione per-shard veniva eseguita in ombra sulle richieste pull, accanto alla piega completa, e `scripts/ci/compare-v8-coverage-shadow.mjs` ha confrontato i due (artefatto `coverage-shadow-compare`, mantenuto per 14 giorni). Il suo `acceptable` richiedeva inoltre che i totali dei rami rimanessero entro il rumore dell'ordine misurato (0,05% del riferimento), che la differenza di nidificazione di cui sopra supera per costruzione, quindi il criterio del passaggio è `equivalent`: stessi input, script, funzioni e mappe sorgente, lo stesso conteggio ad ogni offset e istruzioni, righe e funzioni identiche. La piega completa (`prepare`, che `select-v8-coverage.mjs` serve ancora quando non viene nominato alcun tipo) e il confronto rimangono per uso locale: piega gli stessi artefatti grezzi sigillati in entrambi i modi e confronta.

**Limite noto.** Un partial non porta prove di trasformazione, quindi `combine` non può proiettare il layout di un frammento di una fonte su quello di un altro: rifiuta i partial uniti sotto diverse radici di checkout in anticipo (`partial-checkout-roots-differ`). I corridori ospitati effettuano il check-out in un unico percorso, quindi i frammenti non differiscono mai. La variabile del repository che invia i frammenti di test di una richiesta pull agli slot self-hosted (disattivati dal 28-10-2026) li esegue sotto percorsi diversi: attivato, il lavoro di copertura di ogni richiesta pull di questo tipo fallisce con quel rifiuto finché i partial non portano quella prova (`docs/ops/RUNNER_BOX.md`).

È noto che un caso modifica i conteggi di esecuzione: un campione a livello di funzione (nessun dettaglio del blocco) che trasporta un conteggio. V8 riporta le funzioni senza dettagli sui blocchi solo quando non sono mai state eseguite e nessuna con un conteggio è apparsa in 171mila esempi di funzioni reali; l'unione incrementale manterrebbe il conteggio dei primi due campioni, quindi il risultato dipenderebbe da quali campioni si incontrano per primi.

### Lavoro: `quality-extended`

Lavoro misto, senza `continue-on-error` a livello di lavoro: un passaggio che supera `--ratchet` fallisce il lavoro su una regressione misurata rispetto `quality-baseline.json`. Solo `check:circular-deps` e il passaggio di installazione dello scanner sono consultivi (livello di passaggio `continue-on-error: true`). Gli scanner esterni si installano tramite `gh release download`; `check:secrets` salta automaticamente (uscita 0) quando gitleaks è assente, mentre `check:vuln-ratchet`, `check:workflows` e `check:openapi-breaking` non si chiudono quando manca la loro misurazione.

| Copione                  | Convalida                                                                                                                                                                                                                                          | Blocco                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `check:circular-deps`    | Nessuna dipendenza circolare (DPDM)                                                                                                                                                                                                                | **Consultivo**                                             |
| `check:bundle-size`      | La dimensione del pacco non supera il limite massimo; fallisce anche una dimensione non misurabile                                                                                                                                                 | **Blocco con --ratchet**                                   |
| `check:secrets`          | Scansione segreta (gileaks) — salta se il binario è assente                                                                                                                                                                                        | **Blocco con --ratchet**                                   |
| `check:vuln-ratchet`     | Le vulnerabilità delle dipendenze (osv-scanner) non regrediscono — `--ratchet` fallisce come INCOMPLETE (uscita 2) se non misurato                                                                                                                 | **Blocco con --ratchet**                                   |
| `check:workflows`        | Lint del flusso di lavoro (actionlint + zizmor); Gli scanner missing/broken, i report non validi o la linea di base del cricchetto mancante falliscono come INCOMPLETE. I risultati validi seguono la politica strict/advisory/ratchet selezionata | Esecuzione richiesta; bloccaggio a cricchetto zizmor in CI |
| `check:openapi-breaking` | Contratto pubblico API contro commit di eventi bloccati (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); la misurazione richiesta non viene chiusa                                                          | **Blocco con --ratchet**                                   |

#### Copertura della scansione segreta e cronologia Git

`check:secrets` esegue la scansione dell'elenco di directory delimitate (`SECRET_SCAN_DIRS`) più, in una directory temporanea, i file tracciati nella radice del repository. L'elenco include `tests/` e `docs/`. La directory root temporanea mantiene `node_modules/` e ogni altra directory fuori dal percorso, quindi il gate rimane all'interno del budget temporale del lavoro. Un test di regressione fallisce quando una di queste posizioni viene eliminata dalla scansione. I valori falsi noti nelle apparecchiature di test e negli esempi di documentazione sono consentiti individualmente in `.gitleaks.toml`, ciascuno con il suo motivo; un nuovo valore conta comunque come risultato.

La cronologia completa di Git è** non** scansionato in base a un programma. La scansione dell'albero di lavoro CI copre ogni posizione tracciata sopra e la scansione `--staged` pre-commit copre i file in staging di ogni commit, ma nessuno dei due rivendica la copertura storica. Una passeggiata storica `gitleaks git` ricorrente ripeterebbe la scansione di ogni blob storico a ogni esecuzione, avrebbe bisogno di una propria linea di base per i dispositivi di test i cui percorsi sono cambiati da quando sono stati impegnati e crescerebbe senza limiti man mano che la storia cresce; il costo corrente non è stato accettato per questo cancello. Se si sospetta una perdita nella cronologia, eseguire `gitleaks git` localmente sull'intervallo interessato e ruotare la credenziale.

### Lavoro: `docs-sync-strict`

Funziona per documenti o modifiche al codice ammessi da PRs a `main` o `release/**`. I blocchi si uniscono in caso di fallimento. Anche il lavoro `docs-gates` in `quality.yml` esegue `check:docs-all` per tali modifiche.

| Copione                        | Convalida                                                                                                                                                                          | Blocco                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Meta-gate che esegue in sequenza le 6 sotto-gate sottostanti                                                                                                                       | SÌ                            |
| ↳ `check:docs-sync`            | Coerenza delle versioni CHANGELOG e OpenAPI, mirror `llm.txt` rigorosi quando PR modifica la root e controlli mirror completi in modalità di rilascio                              | SÌ                            |
| ↳ `check:docs-counts`          | Conteggi in prosa (conteggio dei fornitori, conteggio delle migrazioni, ecc.). Due modalità: `pr` sulla funzione PRs, `release` altrove — vedere "Valori derivati" di seguito      | SÌ                            |
| ↳ `check:env-doc-sync`         | Ogni env var in `.env.example` è documentata in una tabella di documenti e viceversa                                                                                               | SÌ                            |
| ↳ `check:deprecated-versions`  | Versioni dei flag attribuite esplicitamente a OmniRoute (3.6.xe precedenti). Ignora le date.                                                                                       | Solo con `--strict`           |
| ↳ `check:doc-links`            | I collegamenti di markdown interni nei documenti si risolvono in file reali (modulo `[text]`/`(path)` )                                                                            | SÌ                            |
| ↳ `check:fabricated-docs`      | Nella codebase sono presenti percorsi, variabili env, comandi CLI, nomi di hook e percorsi di file citati nei documenti. Cancello rigido tramite `--strict`; soft-fail senza flag. | Sì (tramite `--strict` in CI) |
| `check:cli-i18n`               | Le chiavi CLI `t()` esistono in `bin/cli/locales/en.json` (entrambe le modalità); Parità pt-BR / zh-CN / zh-TW con `en.json` solo in modalità rilascio                             | SÌ                            |
| `check:openapi-coverage`       | Le specifiche OpenAPI coprono almeno un piano rialzato di percorsi reali                                                                                                           | SÌ                            |
| `check:openapi-security-tiers` | Le annotazioni del livello di sicurezza in `openapi.yaml` sono coerenti con le classificazioni `routeGuard.ts`                                                                     | **Blocco (una direzione)**    |
| `check:openapi-routes`         | Ogni percorso in `openapi.yaml` si risolve in un vero e proprio `route.ts` (anti-allucinazione)                                                                                    | SÌ                            |
| `check:docs-symbols`           | Ogni riferimento `/api/...` in `docs/**/*.md` si risolve in un vero `route.ts` (anti-allucinazione)                                                                                | SÌ                            |
| `i18n translation drift`       | `docs/i18n/**` mirror vs `.i18n-state.json` — advisory su PRs (i mirror vengono aggiornati dall'onda di traduzione), rigoroso su push e notturno                                   | **Consultivo** su PRs         |

#### I mirror di traduzione sono file derivati (modalità PR vs modalità di rilascio)

L'ondata di traduzione (`docs/i18n-*` / `chore/i18n-*`, incluso `i18n-mirror-refresh.yml` programmato) e l'aggiornamento del rilascio riscrivono i mirror e `.i18n-state.json` tradotti. La funzionalità PRs che modifica la radice `llm.txt` impegna anche le sue copie meccaniche. I mirror gate risolvono la loro modalità tramite `scripts/check/lib/gateMode.mjs` in questo ordine, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, quindi l'evento Actions. Le esecuzioni locali sono predefinite su `release`.

- `check:docs-sync` esegue tutti i controlli in modalità di rilascio. La modalità PR controlla le versioni package.json/OpenAPI, le intestazioni root CHANGELOG e i documenti sostituiti. Un ramo principale dichiarato come autore di traduzioni in `config/quality/derived-paths/*.json` esegue rigorosamente entrambi i controlli mirror. Uno PR che modifica `llm.txt` o le sue copie esegue il controllo rigoroso `llm.txt`, mentre uno PR che modifica i mirror CHANGELOG tradotti esegue il controllo rigoroso CHANGELOG. Entrambi i lavori di documentazione utilizzano il primo genitore del commit di unione Actions PR come base diff. Quando PR modifica la radice `llm.txt`, esegui `node scripts/i18n/sync-llm-mirrors.mjs` e conferma il suo output con la modifica della radice. Per gli altri PRs il controllo di consistenza tollera la deriva `llm.txt` ereditata quando esiste ogni mirror, mantiene il suo separatore `---` e trasporta il corpo root o il corpo condiviso dalla maggior parte dei mirror.
- `check:pr-derived-paths` consente queste copie meccaniche insieme a una modifica root `llm.txt` quando le copie impegnate corrispondono all'output della fotocopiatrice dalle versioni di base, comprese le intestazioni locali. Altre traduzioni seguono le regole esistenti della famiglia derivata.
- L'hook pre-commit esegue `check-docs-sync.mjs --mode=pr` perché una semplice esecuzione locale viene impostata automaticamente sulla modalità di rilascio, dove un mirror obsoleto ereditato dalla base bloccherebbe ogni commit successivo fino all'esecuzione dell'ondata di traduzione. La stessa regola si applica a qualsiasi gate in grado di riconoscere la modalità gestito da un hook Husky, con l'hook che passa `--mode=pr` e le esecuzioni in modalità di rilascio forniscono il verdetto rigoroso.
- Test unitari del contenuto mirror (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) La modalità di rilascio — asserisce ogni locale. La modalità PR asserisce solo i mirror che sono aggiornati con la fonte inglese secondo `.i18n-state.json` (hash dell'intero file o hash della sezione registrata della sezione dei pin di test) e salta quelli obsoleti con un motivo. I controlli di provenienza `target_hash` vengono eseguiti per ogni locale in entrambe le modalità. La freschezza è per `##` più una sezione spaziale, gli hash dell'unità `run-translation.mjs` ; una sezione lunga (l'inventario del gate di questo file ne è circa la metà) significa che qualsiasi modifica in essa lascia i mirror obsoleti e le loro asserzioni in modalità PR saltano fino all'ondata successiva. Un'ancora che la fonte inglese non contiene più rientra nel confronto dell'intero file.
- `i18n translation drift` — avviso su PRs, rigoroso su push, nightly e taglio del rilascio, quindi un mirror obsoleto non può essere spedito in un rilascio.

`scripts/i18n/sync-llm-mirrors.mjs` (esportato anche come `syncLlmMirrors()`, con `--dry-run`) riscrive i mirror `llm.txt` nello PR che ne modifica l'origine. Viene eseguito anche l'aggiornamento del rilascio, l'ondata di traduzione e lo `i18n-mirror-refresh.yml` pianificato. L'aggiornamento pianificato rileva la deriva ereditata con un'esecuzione di prova e sincronizza le copie prima di `check:docs-all`.

Vengono generati i dodici README SVGs sotto `docs/diagrams/` (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` li rigenera tutti). Ciascuno ha uno unit test di confronto byte (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) che fallisce quando il file sottoposto a commit è obsoleto in modalità di rilascio; in PR, `check:generated-artifacts` giudica un SVG le modifiche PR e la deriva della base viene lasciata all'aggiornamento del rilascio (vedere [File generati e linee di base derivate](#generated-files-and-derived-baselines-written-at-release) ) — e `check:docs-counts` leggono i numeri canonici dai rispettivi nodi `<text>` — motivo per cui il passaggio di definizione mantiene ogni stringa delineata nel file come invisibile `<text>`. Il controllo SVG canonical-numbers legge i file elencati in `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, più `public/images/tier-flow-dark.svg` e `tier-flow-light.svg`; le affermazioni free-forever, catalog-entry, recurring-pool e scoring-factors leggono anche `promise-pillars.svg`, `free-tier-budget.svg` e `strategies-grid.svg`. I conteggi tracciati da questi generatori (totale del provider, strumenti MCP, strategie di routing, provider free-forever, ...) provengono dall'istantanea dei fatti da `docs/reference/derived-facts.json` a `scripts/docs/readmeFacts.mjs`, non dai valori letterali, quindi la rigenerazione di un diagramma su qualsiasi ramo riproduce il file impegnato. `free-tier-budget.svg` disegna le sue righe dalla stessa istantanea (`code.freeTierBudget`, il riepilogo del catalogo registrato dai sondaggi dei fatti), quindi una modifica a `FREE_MODEL_BUDGETS` raggiunge la scheda al successivo aggiornamento invece di diventare CI rosso.

### Valori derivati: le modalità di porta `pr` e `release`

Una funzionalità PR non scrive mai un valore che dipende dallo stato della sua base: provider, migrazione, strumento MCP e conteggi della strategia, i numeri README SVG, l'istantanea dei fatti. Un passaggio li ricalcola tutti, `npm run release:refresh-derived`, eseguito dal rilascio e dall'aggiornamento notturno derivato PR. COSÌ** tra una release e l'altra la base è dietro il codice live in base alla progettazione** e un gate o un test che confrontasse l'albero con il codice live verrebbe rosso su ogni PR dopo che un fratello ha aggiunto un provider. Le porte che giudicano i valori derivati funzionano quindi in una delle due modalità, risolte da `scripts/check/lib/gateMode.mjs` (vince la prima corrispondenza):

1. `--mode=pr|release` sulla riga di comando;
2. la variabile d'ambiente `OMNIROUTE_GATE_MODE` (`pr` o `release`);
3. automatico, dall'evento GitHub Actions: uno `pull_request` la cui testa non è `release/v*`, a `merge_group`, o un push to `omni-queue/**` → `pr`; tutto il resto (push, pianificazione, invio, rilascio PR `release/v* → main`, qualsiasi esecuzione locale) → `release`.

Cosa `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) fallisce in ciascuna modalità:

| Modalità  | Fallisce                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Ha bisogno di fatti concreti |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `release` | Ogni controllo, rigorosa uguaglianza rispetto ai fatti raccolti dall'albero (il comportamento che ha sempre avuto il cancello): un conteggio, una versione, un piano di copertura o un numero SVG obsoleti sono una deriva STRICT                                                                                                                                                                                                                                                                                                                       | SÌ                           |
| `pr`      | Solo ciò che ha fatto la modifica, si è differenziato dalla base PR con gli stessi estrattori di attestazioni: (1) un valore gestito che non esisteva nella base per quel controllo e file ("PR ha modificato un numero gestito — ripristina la riga nel testo di base"); (2) una richiesta di risarcimento obbligatoria: la base è stata portata e la testa è stata persa. Le invarianti di contenuto che non necessitano di fatti vengono eseguite come nella modalità di rilascio; i controlli relativi al solo rilascio vengono elencati e ignorati | NO                           |

I file di istruzioni dell'agente contengono** NO** i derivati contano affatto: `AGENTS.md`, `llm.txt` (e le sue copie `docs/i18n/*/llm.txt` ), il fork bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` e ogni `skills/*/SKILL.md` punta alla sorgente (ad esempio `ROUTING_STRATEGY_VALUES` in `src/shared/constants/routingStrategies.ts`) e invece a `npm run facts`. L'invariante "Nessun conteggio derivato (file di istruzioni agente...)" fallisce un conteggio lì (provider, migrazioni, strumenti e ambiti MCP, strategie di instradamento, fattori di punteggio, pacchetti di modalità) in entrambe le modalità, quindi l'aggiornamento della versione non deve mai riscrivere un file di istruzioni.

In modalità `pr` i rami dello scrittore possono modificare i valori gestiti: `chore/derived-*` (l'aggiornamento notturno PR), `release/v*` e le onde di traduzione `docs/i18n-*` e `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). I lotti di coda (`merge_group`, Mergify drafts, `omni-queue/**`) non vengono giudicati nuovamente: sommano PRs le porte già giudicate una per una.

Codici di uscita: `0` clean · `1` STRICT drift (o soft drift con `--strict`) o una violazione del valore gestito · `2` infrastruttura — non è stato possibile raccogliere i fatti del codice (la sonda tsx è fallita o è scaduta; il timeout è `OMNIROUTE_FACTS_TIMEOUT_MS`, predefinito 600000 ms) o, in CI, non è stato possibile risolvere la base diff PR. Un'uscita 2 non rappresenta mai una divergenza nella documentazione: eseguire nuovamente il lavoro o correggere l'ambiente.

Dove viene eseguita ciascuna modalità:

| Dove                                                                                                                         | Modalità                                                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Funzionalità PR — `ci.yml` job `docs-sync-strict`, `quality.yml` passaggio "Precisione dei documenti"                        | `pr` (automatico); il lavoro passa la base come `BASE_SHA` ed esegue il check-out con `fetch-depth: 2`                                                                                                                                  |
| candidati `merge_group`, `omni-queue/**`, l'elenco completo dei gate del treno di fusione                                    | `pr`                                                                                                                                                                                                                                    |
| Rilascia PR (`release/v* → main`), push, esecuzioni pianificate e manuali                                                    | `release`                                                                                                                                                                                                                               |
| Rilascio-Verde (`scripts/quality/validate-release-green.mjs`)                                                                | gli elementi HARD vengono eseguiti con `OMNIROUTE_GATE_MODE=pr` ("la base si è rotta?"); l'elemento DRIFT `derived-refresh` esegue `npm run release:refresh-derived -- --check` (visualizzazione rigorosa, non apre mai una base rossa) |
| Rilascio (`/generate-release` fasi 0a e 1; il cablaggio della competenza è una modifica separata approvata dal proprietario) | `npm run release:refresh-derived` scrive i file derivati; i controlli della versione PR vengono quindi eseguiti in modalità `release`                                                                                                   |
| `nightly-derived-refresh.yml` (giornaliero, `release/vX.Y.Z` più alto, saltato in caso di congelamento del rilascio)         | `npm run release:refresh-derived -- --profile=nightly`; su un diff mantiene ONE PR aperto da `chore/derived-refresh`; non si fonde mai                                                                                                  |

I comandi dietro di esso:

- `npm run facts` stampa ogni numero derivato come JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` stampa un valore, `--snapshot` legge l'istantanea impegnata invece dell'albero live. Uscita 2 quando i fatti non possono essere raccolti.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ricalcola i file derivati in un unico passaggio, in questo ordine (ID dei passaggi per `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (l'istantanea), `docker-pulls`, `numbers` (il piano di riscrittura del gate dei conteggi applicato ai documenti, quindi trasferito ai rispettivi mirror `docs/i18n/` ), `readme-diagrams`, `skills` (generato `SKILL.md`), `e2e-timings` (saltato finché l'albero non spedisce `syncE2eTimings`), `ui-keys` (elimina le chiavi `en.json` rilasciate e, con `--rewritten-since=<ref>` — default `origin/main` — riaccoda i valori inglesi riscritti dall'ultimo rilascio; i valori vengono tradotti nella stessa esecuzione dal backend configurato nell'ambiente o in `.env` (`OMNIROUTE_TRANSLATION_*`, vengono lette solo quelle chiavi) o dal motore Google. Senza un backend non scrive mai i marcatori `__MISSING__` : il profilo di rilascio fallisce, il nightly salta le chiavi e `--allow-untranslated` le scrive su scopo), `llm-mirrors` e `verify-generated` (dopo una scrittura, `check:generated-artifacts` e `check:agent-skills-sync` in modalità di rilascio devono passare; saltato in `--check` e quando `--only` lo lascia fuori; un errore è l'uscita 2). Il passaggio `changelog` è l'attivazione (`--with-changelog`, solo profilo di rilascio). `--profile=nightly` non tocca mai una richiesta di versione. Con `-- --check` non scrive nulla ed esce 1 quando un file cambia o un valore gestito necessita di una modifica manuale (elencandoli entrambi); uscita 2 in caso di guasto dell'infrastruttura. `--json` stampa il risultato come JSON. Il passaggio `docker-pulls` somma i conteggi pull di `diegosouzapw/omniroute` e `cheaperinference/omniroute` su Docker Hub e scrive il badge formattato su `docs/badges/docker-pulls.json`. Il passaggio viene saltato in `--check` e l'aggiornamento continua con qualsiasi file badge esistente intatto se una richiesta dell'hub Docker non riesce.
- `docs/reference/derived-facts.json` è l'istantanea dei fatti utilizzata dall'ultimo aggiornamento. Solo l'aggiornamento lo scrive. I generatori README SVG lo leggono e gli unit test in tempo PR confrontano i documenti impegnati e i file generati con esso — mai con il codice live. L'unico confronto dal vivo della suite è "l'aggiornamento del rilascio chiude il ciclo" in `tests/unit/check-docs-counts-sync.test.ts`: con i fatti dal vivo, il piano di riscrittura dell'aggiornamento applicato in memoria non lascia alcuna deriva STRICT che non segnala e la ripianificazione non cambia nulla.

Per riprodurre localmente (una esecuzione locale viene impostata per impostazione predefinita su `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Senza una base risolvibile (no `BASE_SHA`/`BASE_REF`, no local `origin/release/v<version>`) un'esecuzione `pr` locale stampa un avviso e salta il diff invece di fallire.

### Lavoro: `i18n-ui-coverage`

| Copione                             | Convalida                                                                                                                                                                                                              | Blocco                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `check-ui-keys-coverage` (in linea) | La copertura dei tasti UI i18n è ≥ 65%                                                                                                                                                                                 | Sì (entrambe le modalità)      |
| `check:ui-icu`                      | Ogni messaggio di ogni catalogo UI viene compilato con `IntlMessageFormat`                                                                                                                                             | Sì (entrambe le modalità)      |
| `check-ui-value-drift` (in linea)   | Un inglese riscritto** valore** non lascia alcuna traduzione stantia                                                                                                                                                   | Sì (solo modalità di rilascio) |
| `check-new-key-coverage` (in linea) | UN** nuovo** La chiave inglese viene tradotta in ogni locale — un indicatore `__MISSING__:` viene rifiutato                                                                                                            | Sì (solo modalità di rilascio) |
| `check-key-completeness` (in linea) | Ogni catalogo UI (e, con `--catalog=cli`, ogni catalogo CLI ) contiene esattamente il set di chiavi del suo `en.json`; in modalità `pr`, ogni catalogo PR è cambiato rispetto a se stesso alla base dell'unione        | Sì (entrambe le modalità)      |
| `check-translation-ratio`           | Il rapporto di traduzione reale per impostazione locale (identico all'inglese/segnaposto/foglie mancanti all'esterno della lista consentita) non deve superare `config/quality/i18n-translation-baseline.json` + slack | Sì (solo modalità di rilascio) |

Ha bisogno `fetch-depth: 0` — il cancello della deriva del valore differisce `en.json` rispetto alla base di fusione.

**Due modalità (dal 13-11-2026).** Una funzionalità PR aggiunge o riscrive le chiavi in `en.json` (e `bin/cli/locales/en.json`) e non tocca altre impostazioni locali; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) non riesce a eseguire una funzionalità PR che lo fa. Le altre localizzazioni vengono completate una volta per rilascio da `release:refresh-derived`, che chiama `syncUiKeys()` in `scripts/i18n/sync-ui-keys.mjs` (aggiungi le chiavi mancanti, elimina quelle eliminate, contrassegna le traduzioni dell'inglese riscritto con `rewrittenSinceRef`, traduci) o da un'ondata di traduzione. Le porte leggono la modalità da `scripts/check/lib/gateMode.mjs`: in modalità `pr` (funzione PRs, `merge_group`, `omni-queue/**`) le porte della modalità di rilascio sopra stampano `SKIP reason=pr-mode` ed escono 0; in modalità `release` (la versione PR, spinge a `main`, `workflow_dispatch`, esecuzioni locali) sono rigidi come prima, e nella versione PR quelli in grado di riconoscere le differenze ottengono `BASE_REF=origin/main`, quindi giudicano ogni chiave aggiunta o riscritta dal ciclo. Visualizza in anteprima il verdetto sulle funzionalità PR localmente con `--mode=pr`.

Uno PR che cambia ancora i cataloghi locali in modalità `pr` (un'ondata di traduzione, l'aggiornamento del rilascio, una correzione di sola traduzione) non viene ignorato: `check-key-completeness` giudica ogni catalogo modificato rispetto allo stesso catalogo alla base di unione (`scripts/i18n/lib/touched-catalogs.mjs`) e fallisce su una chiave persa dal catalogo, una chiave mancante `en.json`, una traduzione reale trasformata in un indicatore `__MISSING__:` o nel testo inglese, o un valore che non interpola più placeholders/tags di una stringa inglese che PR non ha toccato. Un catalogo nuovo nello PR deve contenere l'intero set di chiavi `en.json`. Ciò copre, per i cataloghi un tocco PR, ciò che vedrebbero il rapporto e le porte di parità CLI.

Gli unit test di locale-parity (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) seguono le stesse modalità fino a `tests/_helpers/localeParityMode.ts`: in modalità `pr` saltano le asserzioni di parità di chiave e lasciano al rilascio l'aggiornamento della parità segnaposto delle chiavi il cui inglese è cambiato dalla base di unione (ogni chiave quando il checkout superficiale del lavoro di test unitario non riesce a leggerla). Quell'aiutante è il** soltanto** Salto condizionale in modalità sanzionato: `check:test-masking` conta `.skip(` e `{ skip: true }` ma non lo `{ skip: "<reason>" }` calcolato che restituisce, quindi `tests/unit/locale-parity-mode.test.ts` blocca l'elenco dei test autorizzati a usarlo — aggiungerne uno è una modifica rivista a quell'elenco.

#### `check-ui-value-drift` — gate di traduzione obsoleta

Cattura l'unica regressione i18n che le altre porte strutturalmente non possono vedere: un valore inglese viene riscritto e le traduzioni derivate dall'inglese _previous_ rimangono indietro, quindi gli utenti non inglesi continuano a leggere una copia con parole sicure, ora sbagliata.

Questo è stato spedito per davvero. `oauthModal.googleOAuthWarning` è stato riscritto quando è arrivato l'helper di accesso Antigravity (#5203);** 39 di 43 locali** mantenuto il testo che dice agli operatori di "copiare l'intero URL e incollarlo di seguito" — un flusso che non può essere completato per quel provider. È passato inosservato fino a #8463 perché:

- `sync-ui-keys` riempie solo le chiavi che lo sono** assente** , mai quelli che lo sono** stantio** ;
- `check-ui-keys-coverage` conta la chiave _presenza_, quindi una traduzione obsoleta viene considerata coperta;
- `check-translation-drift` tiene traccia dei mirror della documentazione `docs/i18n/<locale>/**.md` — non legge mai `src/i18n/messages/*.json`. Funziona nel job `docs-sync-strict`: advisory su PRs, strict su push e nightly; l'onda di traduzione aggiorna gli specchi, non la funzione PR.

**Consapevole delle differenze, non supportato dalla linea di base.** Confronta `en.json` alla base di fusione con l'albero di lavoro; per ogni chiave il cui valore inglese è cambiato, qualsiasi locale che conserva ancora una traduzione intatta diventa obsoleto. Questo deliberatamente** congela il debito preesistente** — a diff non può rivelare da quale inglese antico provenga una traduzione di vecchia data, quindi il cancello giudica solo ciò che tocca il cambiamento attuale. L'alternativa (una linea di base hash per chiave) costerebbe un file generato ~ 600 KB, 3 × la linea di base esistente più grande, che si agita su ogni i18n PR.

Due modi per soddisfarlo:

1. aggiornare le traduzioni interessate, o
2. impostarli su `__MISSING__:<new english>` — il runtime quindi fornisce l'inglese corretto (`src/i18n/request.ts::deepMergeFallback`, #7258) e le code chiave per la traduzione.

Se la stringa è** Senso** cambiato, preferisco** rinominare la chiave** : una nuova chiave non può ereditare una traduzione obsoleta. Questo è il modello utilizzato #8463.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Esce da 0 con `SKIP reason=base-unresolved` quando il catalogo di base non può essere letto (clone poco profondo senza il riferimento di base), rispecchiando `check-openapi-breaking`. Solo modalità di rilascio: una funzionalità PR riscrive l'inglese e si ferma lì; l'aggiornamento del rilascio segna le traduzioni lasciate (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, stesso `findStaleTranslations`).

### Lavoro: `i18n`

Matrice di convalida i18n completa (un lavoro per locale). L'intero lavoro è di consulenza.

| Copione                         | Convalida                               | Blocco                                                        |
| ------------------------------- | --------------------------------------- | ------------------------------------------------------------- |
| `validate_translation.py quick` | Completezza della traduzione per lingua | **Consultivo** (`continue-on-error: true` sull'intero lavoro) |

### Lavoro: `pr-test-policy`

Viene eseguito solo su richieste pull.

| Copione                | Convalida                                                                                                                                 | Blocco |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `check:pr-test-policy` | PRs che modifica il codice di produzione in `src/`, `open-sse/`, `electron/` o `bin/` deve includere o aggiornare i test (regola dura #8) | SÌ     |
| `check:test-masking`   | I file di test modificati non riducono il conteggio delle asserzioni nette né aggiungono tautologie `assert.ok(true)`                     | SÌ     |
| `check:pr-evidence`    | Il corpo PR cita le prove test/VPS del cambiamento (meccanizza Hard Rule #18 grepping PR prosa — fragile, vedere Backlog)                 | SÌ     |

### Lavoro: `test-vitest`

Corre dietro `build`. I blocchi si uniscono in caso di fallimento.

| Suite            | Convalida                                    | Blocco                                                                                                                         |
| ---------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | server MCP, autoCombo, cache — vitest runner | SÌ                                                                                                                             |
| `test:vitest:ui` | test dei componenti UI — vitest runner       | **Blocco** — gli errori preesistenti sono esplicitamente esclusi in `vitest.config.ts`; nuovi fallimenti falliscono nel lavoro |

### Lavoro: `test-doc-pinned`

Viene eseguito su una richiesta pull senza codice che modifica documenti o cataloghi di messaggi (`code != 'true'` e `docs == 'true'` o `i18n == 'true'`). I blocchi si uniscono in caso di fallimento (condizione di ammissione `pr-without-code`, che rispecchia `if` del lavoro).

Tale PR salta i processi unit, Vitest e integrazione, ma alcuni test leggono un documento o un catalogo come file (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Fino al 28-11-2026 funzionavano solo nel batch omni-queue, dove un documento PR che ne rompeva uno faceva diventare rosso l'intero batch.

| Copione                                       | Fa                                                                                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Elenca i file di test rilevati che denominano un documento o catalogo modificato o una directory che lo contiene                     |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Esegue l'elenco con i comandi `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` e `test:vitest:ui`, letto da `package.json` |

I file modificati vengono letti dal commit di unione della richiesta pull, primo genitore contro l'unione (`git diff --name-only --no-renames HEAD^1 HEAD`): ciò che PR cambia sopra il suggerimento di base, con entrambi i percorsi di ridenominazione. Il lavoro non nomina alcun evento SHA e non recupera nulla, e fallisce se il checkout non è un'unione a due genitori.

Un test nomina un file tramite un percorso letterale, tramite un'importazione (relativa o tramite gli alias `@/` e `@omniroute/open-sse/` ) o tramite un modello con interpolazione, la cui directory statica conta (`docs/i18n/${locale}/...` nomina `docs/i18n`). Viene seguito un livello di helper: un modulo non di test sotto `tests/` o `scripts/` che nomina il file modificato blocca ogni test che lo importa o ne nomina il percorso. La selezione commette errori nell'esecuzione di un test. Un file che nessuna suite di questo lavoro raccoglie (una specifica e2e, un test di un sottopacchetto) è elencato nel riepilogo del lavoro e non viene eseguito.

Una selezione vuota termina il lavoro prima di qualsiasi installazione. Con il codice nel diff il lavoro salta: i lavori unit, Vitest e integrazione eseguono ogni test.

Ciò che la selezione non riesce ancora a vedere e quindi viene eseguito solo nel batch:

- un documento raggiunto attraverso due o più moduli helper (un helper di un helper);
- un documento letto da uno script generato dal test senza nominare il percorso dello script come letterale o da un modulo sotto `src/` o `open-sse/` importato dal test.

### Flussi di lavoro notturni (programmati, avvisi)

Questi vengono eseguiti secondo una pianificazione cron (e `workflow_dispatch`), mai su PRs. Sono tutti consultivi.

| Flusso di lavoro       | Convalida                                                                                                                                                                         | Blocco         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `nightly-property`     | test di proprietà a controllo rapido con un numero di corse elevato di seed casuale +                                                                                             | **Consultivo** |
| `nightly-resilience`   | cancello di crescita dell'heap, iniezione di guasti al caos, k6 load/soak                                                                                                         | **Consultivo** |
| `nightly-llm-security` | promptfoo injection guard (modalità blocco) + garak sonde (saltato senza un segreto del provider)                                                                                 | **Consultivo** |
| `nightly-schemathesis` | OpenAPI fuzzing del contratto (schematesi) contro uno OmniRoute live utilizzando `docs/openapi.yaml` violazioni delle specifiche delle superfici — / 500 non gestiti (Fase 8 B.4) | **Consultivo** |
| `nightly-mutation`     | Il punteggio del test di mutazione Stryker sulla corsia veloce dell'unità — mutanti sopravvissuti emergono affermazioni deboli                                                    | **Consultivo** |
| `nightly-compat`       | Matrice di compatibilità del motore dei nodi tra le gamme `engines.node` supportate                                                                                               | **Consultivo** |

Anche Release-Green (`nightly-release-green.yml`) esegue `check:fresh-install-natives` nelle sue operazioni programmate, mai in spinta. Risolve le nostre dipendenze dichiarate come fa `npm install -g omniroute`, senza il nostro lockfile o `overrides` e non scarica alcun pacchetto. Un pacchetto nativo che si risolve in diverse versioni è HARD. Viene elencato solo un pacchetto nativo più recente di `package-lock.json`. Quando npm non viene risolto, l'elemento viene segnalato come DRIFT, `not measured`.

`tests/unit/build/package-rehearsal-contract.test.ts` mantiene `ci.yml`, `preview-artifact.yml`, Release-Green e `preflight-build.sh` nel pacchetto fornito da `npm-publish.yml` : gli stessi script che ne modificano il contenuto, nello stesso ordine, e le stesse opzioni di avvio. `check:pack-boot` genera i comandi CLI per il proprio pacchetto e quindi ripristina i file sottoposti a commit.

Le linee di base delle prestazioni (heap, TTFB, tempo di compilazione) vengono registrate, non delimitate: vedere [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fase di velocità (2026-08-30 → v4.0 LTS): ogni linea di base allentata del 20%

Decisione del proprietario (30-08-2026): fino alla modularizzazione della versione v4.0, la velocità di spedizione conta più del mantenimento della linea di debito. Ogni** numerico** La linea di base del cricchetto è stata allentata del 20% in un passaggio verificabile e la fase è dichiarata in `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Cosa è cambiato                                                                                                                                                                                                            | Dove                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — conteggi “più basso è meglio” × 1,2, percentuali più alto è meglio ÷ 1,2 (copertura minima 60 mantenuta, `eslintErrors` rimane 0, `eslintWarnings` 0 → 20% del conteggio della soppressione congelata) | `quality-baseline.json` (`_relax_velocity_2026_08_30` elenca le note ogni prima → dopo)                |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                           | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, ogni limite di riga `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                                  | `file-size-baseline.json`                                                                              |
| conta per file/per codice TS × 1.2                                                                                                                                                                                         | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                        | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` diventa consultivo mentre `_policy.requireTighten === false`                                                                                                                                           | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` notturno fa una pausa (incasserebbe la riduzione misurata e annullerebbe l'headroom)                                                                                                                | `.github/workflows/nightly-release-green.yml`                                                          |

Le liste consentite (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, ...) lo sono** non** budget e non sono stati toccati. I cancelli della politica Pass/fail (segreti, regole SQL, contratto docs/env, parità i18n, test unitari) sono invariati — un test rosso è ancora un test rosso.

**Utensileria**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — il rilassamento one-shot (`scripts/quality/relax-baselines.mjs`); si rifiuta di eseguire due volte con la stessa nota.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — misura ogni porta numerica come fa CI e stampa l'headroom rimanente per porta (`scripts/quality/baseline-headroom.mjs`). Il lavoro `baseline-headroom` notturno pubblica la tabella nel riepilogo dell'esecuzione del flusso di lavoro e carica il report JSON/Markdown come `baseline-headroom-<run_id>`, conservato per 90 giorni. Le righe di avviso e critiche identificano i cancelli entro il 10% del loro limite o già oltre esso. Esaminare questi rapporti come allarme preventivo per i budget consumati; ispezionare le note `_rebaseline_*` del cancello incriminato. Il lavoro non crea o aggiorna più un problema permanente; #12149 conserva la cronologia del report precedente.

**Modalità nuovo codice (Clean-as-You-Code) — dal 30-08-2026, solo percorso rapido PR**

`pull_request` eventi `quality.yml` passa `--base-ref <PR base SHA>` a `check:file-size`, `check:complexity-ratchets` e `check:dead-code`. Per `check:complexity-ratchets` e `check:dead-code` il gate confronta HEAD con la base di unione** limitato ai file toccati da PR** (`scripts/check/newCodeMode.mjs`: la base di unione è materializzata in uno `git worktree` usa e getta, ESLint/knip viene eseguito lì e su HEAD, i conteggi per file sono differenziati):

- **blocco** — PR ha aggiunto violazioni cyclomatic/cognitive o esportazioni inattive nei file modificati (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` nel registro);
- **consultivo** — il totale globale rispetto al riferimento congelato. La deriva ereditata non diventa mai un innocente PR; la deriva viene nuovamente congelata durante la riconciliazione del rilascio e monitorata dal lavoro sull'headroom.

`check:file-size` utilizza il riferimento di base alle sue condizioni (`scripts/check/check-file-size.mjs`, #8522): controlla ogni sorgente e file di test nell'albero, legge il conteggio delle righe di ciascuno sulla base PR con `git show` e fallisce un file solo quando supera il limite massimo della linea di base (`frozen` / `testFrozen` o `cap` / `testCap` per un file esterno alla linea di base) e la dimensione di base. Un file che è già alla deriva sulla base quindi non riporta mai un innocente PR.

`check:boundary:ratchet` applica la stessa regola al suo singolo numero (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): negli eventi PR sia i gate veloci `quality.yml` che il job lint `ci.yml` passano la base PR SHA, il commit di base viene misurato da un'esportazione `git archive` e PR fallisce solo quando il conteggio dei bordi `open-sse → src` supera il maggiore tra `metrics.boundaryOpenSseToSrc` e il conteggio sulla base. Viene segnalata una deriva della base sopra il soffitto (`base drift herdado`) ma non raggiunge mai un innocente PR; push → main mantiene il tetto assoluto e una base irrisolvibile SHA vi ritorna con un avvertimento. In caso di fallimento relativo, il gate elenca fino a dieci bordi di importazione che sono assenti dalla base come `[boundary] new edge: <from> → <to>` prima del verdetto e segnala quanti ne ha omessi. In GitHub Actions, ciascun bordo elencato produce anche un'annotazione di errore, collegata al file di importazione quando il suo percorso rientra nel limite di visualizzazione di 200 caratteri e non contiene alcun indicatore di comando del flusso di lavoro `##[` legacy.

Un candidato in coda omni (un push a `omni-queue/**`, vedere [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) riceve lo stesso trattamento di una richiesta pull: entrambi i flussi di lavoro passano la base candidata (`needs.changes.outputs.candidateBase`) come `--base-ref` e anche `check:ts7-diagnostics-ratchet` viene eseguito contro di essa. Per le due porte del nuovo codice la base di confronto è lo stesso SHA, non il primo genitore del commit di unione superiore, quindi viene giudicata ogni richiesta pull del batch.

`workflow_dispatch`, lo sweep release-green e il lavoro headroom notturno non hanno base PR e mantengono il confronto assoluto (globale). La copertura, la duplicazione e la copertura del tipo rimangono globali per ora (i loro strumenti non producono una differenza per file a buon mercato) candidati — per lo stesso trattamento.

**Chiusura della fase alla v4.0 (LTS = più stretto di prima, non "ritorno alla normalità")**

1. Sul puro suggerimento `release/v4.0.0` : `npm run quality:headroom --json` per la cronaca, quindi `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — di ogni porta di controllo del tipo scende al valore misurato.
2. Elimina `_policy` da `quality-baseline.json` (riarmi `--require-tighten` e il banking notturno), ripristina `THRESHOLD = 36` (o superiore) in `check-openapi-coverage.mjs`.
3. Rafforzare oltre misurato dove la modularizzazione ha dato i suoi frutti: dimensione del file `cap` tornata a 1000 (o 800), piani di copertura + 5, esportazioni inattive 0 per i pacchetti modularizzati.

## Baseline del ratchet (`quality-baseline.json`)

Il motore del ratchet (`scripts/quality/check-quality-ratchet.mjs`) legge `quality-baseline.json`
e lo confronta con il file `quality-metrics.json` appena raccolto. Qualsiasi metrica che regredisca
oltre il relativo epsilon fa fallire la build. In `ci.yml` il motore viene eseguito due volte, su
sottoinsiemi disgiunti del baseline: `--only coverage.` in `test-coverage` e `--except coverage.` in
`quality-gate` (vedere
[Il ratchet della coverage viene eseguito in `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Metriche attualmente monitorate:

| Metrica               | Direzione | Significato                                     |
| --------------------- | --------- | ----------------------------------------------- |
| `eslintWarnings`      | `down`    | Il numero di avvisi ESLint non deve crescere    |
| `coverage.statements` | `up`      | La coverage delle istruzioni non deve diminuire |
| `coverage.lines`      | `up`      | La coverage delle righe non deve diminuire      |
| `coverage.functions`  | `up`      | La coverage delle funzioni non deve diminuire   |
| `coverage.branches`   | `up`      | La coverage dei branch non deve diminuire       |

Per aggiornare il baseline dopo un miglioramento effettivo:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Il flag `--update` scrive i valori misurati correnti in `quality-baseline.json`.
Registrare un miglioramento è un'attività di release/nightly, non di una feature PR:
`--require-tighten` (Fase 6A.5) fa fallire un miglioramento non registrato solo in modalità release
(push, schedule, la release PR, esecuzioni locali). In una feature PR (modalità gate `pr`) stampa
il miglioramento come informazione e passa; una regressione fa fallire entrambe le modalità. Durante
la fase di velocità è consultivo ovunque
(`_policy.requireTighten: false`). Vedere
[File generati e baseline derivati scritti alla release](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL: cadenza di aggiornamento e attivazione manuale

**Ambito.** In una pull request (`CODEQL_RATCHET_SCOPE: auto` in `ci.yml` → `quality-gate` e
`quality.yml` → `lint-guard`) il gate valuta ciò che la PR introduce: gli avvisi CodeQL aperti
dell'analisi specifica della PR (`refs/pull/N/head`, al commit HEAD) il cui numero di avviso non è
aperto nel branch di base. Fallisce solo quando la PR introduce almeno un avviso e il conteggio del
branch di base più quelli introdotti supera `metrics.codeqlAlerts.value`. Attende fino a
`CODEQL_RATCHET_WAIT_SECONDS` (900 in entrambi i workflow; `--wait` ha la precedenza), eseguendo
il polling ogni 60 s, per l'analisi dell'HEAD. Un errore 5xx viene ritentato una volta. In assenza
di analisi, o in caso di un altro errore API, ripiega sull'ambito di release descritto di seguito e
lo indica nel log. Quando il conteggio di base è già oltre il limite, l'ambito PR stampa
un'annotazione `::warning` ("release over the CodeQL ceiling: N > M") sul controllo della PR senza
farla fallire. Riproduci localmente un verdetto PR con
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Dove l'ambito di release blocca.** L'ambito di release confronta gli avvisi aperti del branch
predefinito con il limite. Blocca solo i push su `main`: `ci.yml` e `quality.yml` vengono eseguiti
al push solo per `main` e `omni-queue/**`, il passaggio è `continue-on-error` per un candidato
omni-queue e Release-Green lo registra come elemento DRIFT, che non apre mai un base-red. Quindi,
prima di `main`, una release oltre il limite non blocca nulla: due PR che aggiungono ciascuna un
avviso a una base a 5 passano entrambe e la release arriva a 7 senza alcun controllo rosso, con
solo l'annotazione `::warning` sulle PR successive. L'opzione
`validate-release-green.mjs --codeql-hard` (disattivata per impostazione predefinita; a discrezione
del proprietario) rende HARD un conteggio misurato oltre il limite, quindi apre il problema
base-red che blocca i merge. Una misurazione saltata rimane DRIFT. Attivarla in
`nightly-release-green.yml` richiede inoltre `security-events: read` e `GH_TOKEN` nel passaggio di
validazione. In loro assenza il ratchet salta la misurazione e l'elemento riporta "not
measured".

L'ambito di release legge **lo stato del repository, aggiornato secondo una pianificazione — non
per PR.** `gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` restituisce
`state: configured`, `schedule: weekly`: si tratta della scansione default-setup di GitHub, non di
un'analisi per ogni push. Conseguenza: dopo il merge di una PR che **RISOLVE** gli avvisi, l'ambito
di release continua a leggere il conteggio precedente, più alto, fino all'esecuzione della
scansione pianificata successiva. Le PR aperte vengono valutate nell'ambito PR, quindi il conteggio
di release obsoleto non le rende più rosse.

**Aggiornamento manuale**: `gh workflow run codeql.yml --ref release/vX.Y.Z` esegue nuovamente
l'analisi e ripubblica gli avvisi entro pochi minuti. Leggi prima `.github/workflows/codeql.yml` —
la sua intestazione spiega che è solo `workflow_dispatch` **perché entra in conflitto con
"Default setup" di GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Il ripristino dei trigger `push`/`pull_request`/
`schedule` richiede prima un'**azione del proprietario**: Settings → Code security →
CodeQL: Default → Advanced. Non aggiungere un trigger `schedule:` senza questo passaggio — produrrà
solo esecuzioni non riuscite.

**Restringi il baseline dopo la diminuzione del conteggio** — `node scripts/check/check-codeql-ratchet.mjs
--update` scrive il nuovo conteggio misurato in `quality-baseline.json` →
`metrics.codeqlAlerts.value`, così il ratchet non consente silenziosamente una regressione verso
l'alto fino al vecchio limite. Esempio pratico (2026-09-02/03): la PR #12502 ha risolto 7 avvisi
reali (13 → 6 aperti misurati); la PR #12530 ha ristretto il baseline congelato da 11 → 6 per
allinearlo; i 6 rimanenti sono stati quindi rifiutati con una motivazione specifica per avviso,
fino ad arrivare a 0 aperti.

**I rifiuti spettano all'operatore (Hard Rule #14)** — non rifiutare mai un avviso CodeQL senza
registrare la motivazione tecnica nel commento del rifiuto: `won't fix` per un requisito del
protocollo upstream, `used in tests` per un fixture di test, `false positive` per un sanitizer che
CodeQL non è in grado di rilevare (precedente:
`docs/security/ERROR_SANITIZATION.md`).

---

## Politica di ripetizione dei test (WS5.4, v3.8.49)

La ripetizione è specifica per runner, mai globale e indiscriminata — una ripetizione indiscriminata trasforma regressioni reali
in flake invisibili:

| Runner           | Policy                                                                                                                                          | Perché                                                                                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` solo in CI, con `trace: on-first-retry`                                                                                            | I tempi di browser/rete sono realmente non deterministici; qualsiasi ripetizione con una traccia trasforma un flake in un artefatto diagnosticabile |
| Vitest           | NESSUNA ripetizione globale. Un test comprovato come flaky riceve una ripetizione esplicita per test (visibile nel diff e revisionata nella PR) | Mantiene l'elenco dei test in quarantena nel repository, senza renderlo mai opaco                                                                   |
| node:test (unit) | NESSUNA ripetizione, mai                                                                                                                        | Un test unitario flaky è un bug nel test: correggilo, non eseguirlo nuovamente                                                                      |

SLO obiettivo una volta disponibili i dati di telemetria sui flake (WS5.2/5.3): <1% di tasso di flake per test
(soglia «correggere subito»), ≥95% di tasso di superamento per pipeline. Valori di riferimento del settore —
ricalibrare in base alle nostre misurazioni.

## Deriva dei ratchet a livello di release (WS5.5, v3.8.49)

Quando un ratchet (dimensione dei file, complessità, avvisi eslint) regredisce sul tip PURO della release,
ovvero è la COMBINAZIONE dei merge ad aver causato la regressione e nessuna singola PR la riproduce
sul proprio branch, la correzione spetta al **responsabile della release, una sola volta, sul
branch di release**: preferire l'estrazione/refactoring; ridefinire la baseline solo con la voce di
giustificazione documentata. Non scaricare mai su una PR di un collaboratore la deriva dovuta alla combinazione e non
ridefinire mai la baseline per singola PR (ciò nasconde regressioni reali). Prima, distingui i casi: riproduci
l'errore sul tip puro in un worktree di verifica prima di presumere che sia stato causato dalla tua PR.

## File generati e baseline derivate (scritte al rilascio)

Piano 2026-11-13 ("numeri e testi derivati risolti solo al rilascio"): una PR di funzionalità modifica la
**sorgente** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, il catalogo delle skill, il
catalogo del piano gratuito, una nuova specifica e2e. Non rigenera i file calcolati da quella sorgente
e non accantona un miglioramento misurato in una baseline. Questi file vengono riscritti una volta, dal
refresh del rilascio (`release:refresh-derived`) o da una PR di refresh notturna. Prima di questo, ogni
PR omologa includeva la propria copia rigenerata, entrando in conflitto con il merge successivo
(2026-11-13: 30 delle 321 PR aperte riscrivevano `PROVIDER_REFERENCE.md`, 26–28 riscrivevano i
diagrammi del README).

**Il controllo.** `check:pr-derived-paths` (job `pr-test-policy`) fallisce una PR di funzionalità che modifica un
file di una famiglia in `config/quality/derived-paths/`:

| Famiglia    | File                                                                                                                                                                                                                                                                  | Riscritti da                                                                                                                                                                              |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; i dodici SVG generati del README; `skills/*/references/**`; i file `SKILL.md` che non hanno un blocco personalizzato | `release:refresh-derived` (fatti, docker-pulls), `node scripts/release/reach-facts.mjs` (notturno), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                     | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

Gli autori (`release/v*`, `chore/derived-*` e `chore/bank-ratchet-*` per le baseline) sono esenti; lo
è anche una PR che modifica solo una famiglia insieme ai relativi elementi di supporto (per
`generated`: gli script dei generatori, i relativi test, gli input delle agent-skill —
`src/shared/constants/agentSkills.ts`, la documentazione `skills/**` scritta manualmente,
`docs/openapi.yaml` — e `changelog.d/**`), ad esempio una modifica al layout hero con il relativo SVG
rigenerato, oppure una correzione delle skill il cui test legge i file `SKILL.md` rigenerati. Un file
`SKILL.md` con un blocco `<!-- skill:custom-start -->` scritto manualmente non appartiene alla
famiglia: il relativo blocco personalizzato resta modificabile accanto a una funzionalità.

La pulizia degli orfani non viene giudicata neppure in base alle famiglie: una PR può eliminare
`docs/i18n/<locale>/<doc>` quando la base del merge conteneva quel mirror e `<doc>` non esiste più
nell'head della PR, e può modificare `.i18n-state.json` solo per rimuovere tali documenti da `sources`.
Il controllo elenca questi file sotto `orphan-cleanup`. Eliminare il mirror di un documento che esiste
ancora resta una violazione: nessun'altra pipeline tiene traccia di quello stato, e i mirror di
`llm.txt` e `CHANGELOG.md` hanno i propri autori.

**I controlli, per modalità del gate** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Controllo                                                                                       | `release` (push, pianificazione, PR di rilascio, locale)                                             | `pr` (PR di funzionalità, batch della coda)                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                                       | ogni skill deve corrispondere all'output del generatore                                              | solo le skill il cui testo generato (al di fuori del blocco personalizzato) o `references/` viene modificato dalla PR; altrimenti `SKIP reason=pr-mode`                                                                                              |
| `check:generated-artifacts` (SVG del README + tempistiche e2e; richiede la cronologia completa) | ogni SVG deve corrispondere al relativo generatore; ogni spec deve avere una voce per le tempistiche | solo gli artefatti modificati dalla PR; per il resto `SKIP reason=pr-mode`; nessuna base diff → ogni artefatto viene valutato (fail-closed)                                                                                                          |
| Test di confronto dei byte degli SVG del README (`tests/unit/docs/readme-*-svg.test.ts`)        | ogni SVG                                                                                             | solo un SVG modificato dalla PR, quando la base viene risolta; il checkout superficiale della PR di `test-unit` non ha una base, quindi il test viene ignorato con `SKIP reason=base-unresolved` e `check:generated-artifacts` gestisce il confronto |
| Completezza delle tempistiche e2e (`tests/unit/balance-e2e-shards.test.ts`)                     | ogni spec deve avere una voce                                                                        | stessa regola dei test SVG (una nuova spec viene eseguita con il peso mediano)                                                                                                                                                                       |
| `check-quality-ratchet.mjs --require-tighten`                                                   | un miglioramento non registrato fallisce (a meno di `_policy`)                                       | il miglioramento viene segnalato, ma non causa mai un errore; una regressione continua invece a fallire                                                                                                                                              |

La modalità di rilascio mantiene i verdetti, i codici di uscita e i messaggi che questi controlli
avevano prima della suddivisione; al massimo viene aggiunta una riga che indica la modalità risolta
(`[agent-skills-sync] mode=release (auto: local run)`).
I test vengono ignorati tramite l'opzione `{ skip: releaseOnlyUnlessTouched(...) }` di node:test, che
`check:test-masking` elenca in un blocco informativo (non è né `.skip(` né `{ skip: true }`, quindi
non viene considerato un'ignorazione forzata). `check:generated-artifacts` viene eseguito dove la base
è risolvibile: nel job `lint` (`fetch-depth: 0`), subito dopo `check:agent-skills-sync`. In locale,
`npm run check:generated-artifacts -- --mode=pr` mostra quali elementi vengono valutati da questo passaggio
su una PR. Il controllo incrociato del totale dei provider di `check:docs-counts` ("Provider reference total (doc vs live modules)") fa parte del gate dei conteggi e segue le modalità proprie di quel gate.

Non appartengono a una famiglia, intenzionalmente: i file di policy decisi dalle persone
(`gate-manifest.json`, le allowlist, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) e i limiti che una
PR di funzionalità potrebbe dover modificare insieme al codice (`quality-baseline.json` per le metriche, i
baseline di typecheck/dimensione dei file/complessità, `eslint-suppressions.json` — ridotto dall'esecuzione di ESLint del pre-commit quando una PR corregge una violazione congelata). `src/i18n/routeNamespaces.generated.json` è anch'esso generato, ma rimane nelle PR di funzionalità: l'applicazione lo importa a runtime, quindi non può attendere un aggiornamento.

## Registrazione delle riduzioni dei ratchet: la direzione discendente (#8584)

Il ratchet è automatico solo a metà, ed è la metà sbagliata. **Alzare** un limite è una
modifica manuale al JSON che richiede dieci secondi ed è il modo più rapido per sbloccare una PR in errore.
**Abbassarne** uno richiede che qualcuno esegua `--update` ed effettui il commit del risultato; prima
dell'introduzione del job `bank-ratchet-shrinks`, nessun workflow lo eseguiva. La conseguenza misurata
(2026-07-25): 18 file congelati già pari o inferiori al limite di 800 righe per i nuovi file, con il caso peggiore
a 132× (`src/shared/validation/schemas.ts`, 19 righe con un limite di 2.523); il
limite massimo di complessità è passato da `1794 → 2169` in circa 37 note di ridefinizione della baseline, con una sola
riduzione (−1); inoltre, "restringere tramite `--update` nel prossimo ciclo" è stato scritto 31 volte e rispettato
una sola volta. Un limite che sopravvive al codice che lo aveva giustificato trasforma silenziosamente ogni decomposizione
completata in un margine di crescita per chi modificherà il file successivamente.

`nightly-release-green.yml` → il job **`bank-ratchet-shrinks`** chiude questo ciclo:

|               |                                                                                                                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Esecuzione    | `schedule` (3×/giorno) + `workflow_dispatch` — deliberatamente **non** `push`                                           |
| Misurazione   | il `release/vX.Y.Z` più alto, con la stessa risoluzione e protezione dall'iniezione di `release-green`                  |
| Scrittura     | `check:file-size --update` e `check:complexity-ratchets --update` (entrambi esclusivamente riduttivi per progettazione) |
| Verifica      | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                |
| Distribuzione | un'unica PR sempre aggiornata verso il branch di release: aggiornata forzatamente, senza mai generare spam              |

La registrazione viene eseguita in batch anziché a ogni push perché non ha requisiti di latenza (una riduzione
registrata entro 8 ore è accettabile), mentre un'esecuzione a ogni merge ricostruirebbe ripetutamente il branch della PR
durante le campagne di merge e comporterebbe ogni volta il costo di una scansione ESLint completa. Il rilevamento rimane sul
push (`release-green`); solo la registrazione viene eseguita in batch.

### Il verificatore di sicurezza

Il job scrive nelle baseline senza supervisione, quindi è `verify-ratchet-bank.mjs` a rendere
accettabile questa operazione. Confronta tramite diff l'albero successivo a `--update` con `HEAD` e **interrompe il job
prima che esista qualsiasi commit**, senza aprire alcuna PR, a meno che ogni modifica non sia una delle seguenti:

- una voce numerica `frozen` / `testFrozen` **ridotta** o **rimossa**
- `complexity-baseline.json` → `count` **ridotto**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **ridotto**

Qualsiasi altra modifica causa un errore: aumentare un numero, aggiungere una voce, modificare `cap`/`testCap` oppure
eliminare/riscrivere una nota `_rebaseline_*` (queste note costituiscono la traccia di audit del motivo per cui esiste ciascun
limite e sono archiviate nello stesso oggetto `frozen` delle voci dei file).
Un bot in grado di aumentare un limite sarebbe nettamente peggiore dello stato attuale. Protezione dalle
regressioni: `tests/unit/verify-ratchet-bank.test.ts`.

Il job non esegue mai il push verso `release/*`: una persona effettua il merge della PR, quindi una misurazione errata
non può essere integrata senza revisione.

## Politica sulla lista consentita

Ogni gate che non può fallire in caso di violazioni preesistenti utilizza una lista consentita congelata (ad esempio `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). La politica è:

**Correggere la causa principale; utilizzare la lista consentita solo quando la violazione è preesistente e non può essere risolta nella stessa PR.**

Quando aggiungi una voce a una lista consentita:

1. Includere un commento con la giustificazione.
2. Fai riferimento al problema di tracciamento (ad esempio, `// #3498 — Phase 2 feature, not yet implemented`).
3. Rimuovere la voce nello stesso PR che corregge la violazione — una voce obsoleta che non sopprime più una violazione attiva è essa stessa un difetto (6A.3 stale-enforcement fallirà il gate su una voce orfana della lista consentita una volta implementata).

Fare** non** aggiungi voci alla lista consentita per velocizzare il passaggio dei test. Un cancello verde con una lista consentita in crescita è un falso senso di qualità.

### Quando un cancello fallisce sulla tua PR

1. **Leggere attentamente l'uscita del gate** — ti dice esattamente quale file o simbolo ha violato la regola.
2. **Correggi la violazione** — la maggior parte delle porte sono controlli deterministici del filesystem che passano non appena il codice è corretto.
3. **Se la violazione è preesistente** (ovvero, non l'hai introdotto tu ma il cancello ora lo copre): aggiungi una voce nella lista consentita con un commento di giustificazione e un problema di tracciamento.
4. **Se il cancello è a cricchetto** (copertura, avvisi ESLint, duplicazione, complessità): la tua modifica ha peggiorato la metrica. Risolvi il problema sottostante o (raramente) esegui `npm run quality:ratchet -- --update` se la modifica è intenzionale e il degrado della metrica è accettabile — ma documenta il motivo nella descrizione PR.
5. **Cancelli consultivi** (`continue-on-error: true`) sono — informativi, non bloccano l'unione ma compaiono nel riepilogo CI. Risolvili comunque.

---

## Aggiunta di un nuovo gate

1. Creare `scripts/check/check-<name>.mjs` (oppure `.ts`). I gate dei criteri terminano con 0/1.
   I gate di tipo ratchet emettono una metrica in `quality-metrics.json` tramite `collect-metrics.mjs`.
2. Aggiungere `"check:<name>": "node scripts/check/check-<name>.mjs"` a `package.json`.
3. Integrarlo in `.github/workflows/ci.yml` nel job appropriato
   (criteri → `lint` o `docs-sync-strict`; ratchet → `quality-gate`).
4. Se dispone di una allowlist, applicare `reportStaleEntries()` da
   `scripts/check/lib/allowlist.mjs` affinché le voci obsolete vengano rilevate automaticamente.
5. Scrivere un test in `tests/unit/build/` che copra la logica di rilevamento del gate.
6. Aggiornare questo documento (aggiungere una riga alla tabella del job pertinente).

---

## Strumenti per gli agenti: LSP-in-the-loop (facoltativo)

Oltre ai gate della CI, OmniRoute include uno scaffold `agent-lsp` **facoltativo**
(un `.mcp.json` a livello di progetto, Fase 7 Attività 15). Creare `.mcp.json`
per esporre un server del linguaggio TypeScript agli agenti di programmazione, affinché risolvano simboli /
diagnostica **prima** di scrivere codice: un complemento a `typecheck:core` basato sulla compilazione prima delle asserzioni,
che elimina alla fonte gli errori relativi a "simboli inventati". Intenzionalmente
non viene caricato automaticamente (occorre scegliere e verificare il bridge MCP↔LSP); una voce non valida registra soltanto un
errore di connessione e non interrompe mai le sessioni.

---

## Backlog di razionalizzazione (revisione ROI — Fase 9 Onda 3)

Questo inventario è stato riconciliato con `ci.yml` il 2026-06-17 (la versione precedente ometteva
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Una revisione ROI dell'insieme riconciliato
ha individuato i seguenti candidati alla razionalizzazione. **Le unioni sono modifiche CI
meccaniche; le attivazioni/disattivazioni e le rimozioni sono decisioni di policy riservate
all'operatore.** Nulla di quanto segue è ancora stato applicato.

**Inoltre non documentati sopra** (advisory, con segnale debole): il job `docs-lint`
(markdownlint + Vale, l'intero job usa `continue-on-error`) e i workflow standalone degli scanner
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` è presente in
`quality-baseline.json`, ma non è collegato a un ratchet bloccante in `ci.yml` — la metrica è
attualmente orfana.

### Unione / deduplicazione (meccanica, rischio inferiore)

Ogni candidato è stato convalidato rispetto allo stato live dei gate il 2026-06-17 (fidarsi ma verificare);
diverse unioni "ovvie" nascondevano debito e **non sono sostituzioni dirette pulite**.

- **`check:docs-sync` viene eseguito due volte** — autonomamente nel job `lint` e nuovamente all'interno di `check:docs-all` (`docs-sync-strict`) e dell'hook pre-commit di husky. ✅ **FATTO** — rimossa l'invocazione standalone di `lint`.
- **Scansione CVE** — ❌ **NON è un'unione pulita.** `audit:deps` blocca gli advisory di livello alto e critico (nelle esecuzioni non-PR e nelle pull request che modificano un manifest delle dipendenze) e gli audit incompleti in tutti e cinque i lockfile. `check:vuln-ratchet` (osv) fallisce in caso di _regressione_ rispetto alla baseline inclusa nel repository e rifiuta le misurazioni mancanti quando richiesto. Mantenerli entrambi per conservare la soglia di severità npm fissa, le ricevute indipendenti degli audit dei pacchetti e il controllo della baseline OSV.

### Eccezioni per gli advisory delle dipendenze

`config/quality/dependency-audit-exceptions.json` contiene gli advisory che `audit:deps` e
`check:vuln-ratchet` accantonano mentre una correzione non può essere integrata (`scripts/lib/dependency-audit-exceptions.mjs`).
Una voce indica un pacchetto al di sotto di una versione, gli ID GHSA coperti, i genitori dev autorizzati
a richiederlo, un `expiresAt`, un issue di tracciamento e il motivo. Una voce si applica solo finché:

- ogni copia del pacchetto al di sotto della correzione in quel lockfile è `dev: true` ed è richiesta solo dai
  genitori dev elencati (un percorso di produzione fa fallire il gate);
- l'advisory è elencato e non è critico (un advisory nuovo o critico continua a bloccare);
- non è scaduto e le ultime release in `retireWhenLatest` non dipendono ancora dalla major corretta.

Aggiungere o estendere una voce è una decisione del proprietario. Voce attuale: `tar` al di sotto di 8.0.0 (#21921).

- **Rilevamento dei cicli** — ✅ **FATTO** (#15159 G-01/G-02). Il vecchio testo qui definiva `check:cycles` il gate "verde e curato" e ne giustificava il mantenimento come bloccante perché `check:circular-deps` (dpdm) segnalava 91 cicli. Quel verde era un **falso verde**: `check:cycles` analizzava 5 sottodirectory (450 file), riconosceva solo `import|export … from` statici e scartava ogni specificatore `@/` e `@omniroute/open-sse/`, quindi non poteva rilevare i cicli di import dinamico + alias che dominavano il repository. Corretto: ora il gate attraversa `src` + `open-sse` (5023 file), raccoglie gli specificatori dall'AST TypeScript (quindi `import("…")` viene conteggiato, mentre `typeof import("…")` in posizione di tipo no) e risolve i `paths` di tsconfig. Trova **14** cicli, non 0. Poiché i 14 cicli preesistenti non possono essere corretti in una gate PR, `check:cycles` è ora un **ratchet** (`--ratchet`, soglia `metrics.cycles.value = 14` in `quality-baseline.json`, `direction: down`) — blocca ogni _regressione_ e il conteggio può solo diminuire. CI esegue `npm run check:cycles:ratchet`. La riduzione progressiva procede con **A-01**. `check:circular-deps` (dpdm) resta advisory come seconda opinione più ampia.
- **Complessità** — ✅ **FATTO** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): un'unica scansione ESLint, con conteggi per ruleId, così le baseline ciclomatica+max-lines e cognitive restano indipendenti; i singoli `check:complexity` / `check:cognitive-complexity` restano disponibili per l'`--update` locale.
- **Anti-allucinazione `/api`** — ✅ **FATTO** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): un unico inventario FS di `src/app/api`, mentre openapi-routes + docs-symbols continuano a produrre report indipendenti; i singoli controlli restano disponibili per le esecuzioni locali.
- **`check:node-runtime` viene eseguito in 11 job** — ⚠️ **ROI basso.** Ognuno utilizza un runner separato e il controllo dura <1s; il risparmio totale è di ~10s, a fronte della perdita di una semplice protezione per job. Non vale il churn.
- **`typecheck:noimplicit:core` nel lint CI** — ✅ **rimosso dal job lint** (era advisory con `continue-on-error`); la superficie dei tipi bloccante è `typecheck:core` + `check:type-coverage`. Lo script locale è stato mantenuto.

### Attivare / decidere (policy dell'operatore)

- `check:openapi-security-tiers` (advisory) — ❌ **Non può essere attivato in modo pulito.** Termina con codice 0, ma avvisa che diverse route `traffic-inspector` sotto `LOCAL_ONLY_API_PREFIXES` non hanno l'annotazione `x-loopback-only: true`. Per imporne il rispetto è prima necessario aggiungere tali annotazioni a `openapi.yaml`.
- `typecheck:noimplicit:core` (advisory) — in gran parte assorbito dal ratchet bloccante `check:type-coverage`. Convertirlo in un ratchet oppure eliminare il secondo passaggio ridondante di `tsc`.
- `test:vitest:ui` (ora **bloccante**) — i fallimenti preesistenti sono esclusi esplicitamente in `vitest.config.ts` con commenti di tracciamento `// #8618`; i nuovi fallimenti fanno fallire il job.
- `check:secrets` (gitleaks, ratchet bloccante congelato a 3 falsi positivi documentati) — inserire i 3 nella allowlist per arrivare a 0, oppure declassarlo ad advisory. Si sovrappone a GitHub native secret-scanning + `check:public-creds`.
- `check:pr-evidence` (bloccante, cerca testo nel corpo della PR) — alto rischio di falsi positivi; se rimosso indebolisce l'applicazione della Regola rigida #18, quindi si tratta di una vera decisione di policy.
- `semgrep` (advisory standalone) — si sovrappone a CodeQL per le famiglie OWASP; collegare la baseline a un ratchet oppure rimuoverlo.

## Documentazione correlata

- Filiera (provenienza, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

### Porta di parità con set di chiavi `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, lavoro `i18n-ui-coverage`). Confronta il set di chiavi foglia di ogni `src/i18n/messages/<locale>.json` con `en.json` e fallisce su qualsiasi foglia assente o aggiuntiva, indipendentemente da quando è stata aggiunta la chiave. I segnaposto `__MISSING__:` contano come presenti (il loro contenuto è affare di ratio gate). È il complemento assoluto delle due porte diff-based/percentage : `check-ui-keys-coverage` impone un floor dell'80% per locale (43 chiavi assenti su 13.000 ~ leggono ancora il 99,7%) e `check-new-key-coverage` giudica solo le chiavi che a PR aggiunge a `en.json`. Un batch locale viene generato dallo `en.json` del giorno in cui il suo ramo viene tagliato e traduce per giorni mentre la base continua ad aggiungere chiavi; il batch PR non aggiunge alcuna chiave, quindi entrambi i fratelli sono rimasti in silenzio quando il batch 1 (#13044) ha ottenuto 43 chiavi in meno in nove impostazioni locali e il batch 2 (#13660) 10 chiavi in meno in otto (2026-09-15). Correggi un rosso con `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; una foglia `extra` significa che la sorgente l'ha rilasciata — `sync-ui-keys` l'ha rilasciata (`--prune-extra`, l'impostazione predefinita). `--warn` riporta senza fallire. `--catalog=cli` esegue lo stesso confronto su `bin/cli/locales` (`npm run i18n:check-keys:cli`); entrambi i passaggi risiedono in job `i18n-ui-coverage`. Il controllo assoluto è solo in modalità di rilascio: una funzionalità PR vede `SKIP reason=pr-mode` e la correzione viene eseguita nell'aggiornamento del rilascio o in un'ondata di traduzione, mai in una funzionalità PR; uno PR che modifica i cataloghi locali ha invece ciascuno di essi giudicato rispetto alla base di unione (vedere "Due modalità" nel lavoro `i18n-ui-coverage`).

### `check-new-key-coverage` — i18n a chiave nuova

Fratello di `check-ui-value-drift`. Quello cattura un valore inglese che era** riscritto** mentre le sue traduzioni furono lasciate indietro; questo cattura una chiave inglese che era** aggiunto** mentre alcune località non l'hanno mai ricevuto.

`check-ui-keys-coverage` non può vedere questa classe: applica una percentuale minima per locale e undici chiavi assenti su 13.000 ~ lasciano la copertura al 99,9%. Una percentuale per lingua non può esprimere "questa funzionalità è stata spedita non tradotta" — un'intera funzionalità può arrivare in una nuova lingua senza testo e non spostare mai il numero.

L'incidente che codifica: la Fase 3 dell'Orchestration Canvas ha tradotto le sue undici chiavi nelle 42 località esistenti all'epoca. Ore dopo, il batch in lingua UE (#13044) ha portato il repository in 51 versioni locali e i nove nuovi arrivati (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) non li hanno mai ricevuti. `deepMergeFallback` sostituisce l'inglese con una chiave assente, quindi la modalità di errore non è stata tradotta UI anziché vuota UI — reale e silenziosa per costruzione.

Come suo fratello lo è** consapevole delle differenze** , confrontando l'inglese alla base dell'unione con l'albero di lavoro, in modo che le lacune preesistenti rimangano congelate e il cancello non abbia bisogno di migrazione per essere attivato.

**Un indicatore `__MISSING__:<english>` non lo soddisfa (dal 17-09-2026).** In passato era il differimento documentato — il runtime torna all'inglese corretto — fino a quando otto funzionalità PRs il 16/09/2026 hanno aggiunto 61 chiavi e timbrato il marcatore in tutte le 65 lingue invece di tradurre: questo gate li ha accettati tutti, nulla ha bloccato PRs e il gate di blocco del rapporto di traduzione reale ha quindi fallito sul suggerimento di rilascio per tutti (pt-BR 3,2% > 2,5% + 0,5). Un marcatore viene ora giudicato come una traduzione assente. Modalità di rilascio solo dal 13-11-2026: una funzione PR vede `SKIP reason=pr-mode` e al rilascio PR (`BASE_REF=origin/main`) il gate giudica ogni tasto aggiunto dal ciclo. Risolto un problema rosso nell'aggiornamento del rilascio o in un'ondata di traduzione con `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` o in tutte le versioni locali in parallelo con `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, distaccato-safe, si rifiuta di avviarsi senza `OMNIROUTE_TRANSLATION_*` env). Una chiave che deve rimanere inglese (un nome product/engine/flag appuntato) appartiene a `scripts/i18n/untranslatable-keys.json`, mai dietro un marcatore. `vi` vieta definitivamente i marcatori (`tests/unit/i18n-vi-completeness.test.ts`).

### `check-vitest-exclusions` — cancello di prova parcheggio

Un file nell'elenco `exclude` di `vitest.config.ts` è un test che non viene eseguito e sembra una copertura a chiunque legga l'albero. Sessantadue file accumulati dietro il commento `// #8618 — pre-existing failure; remove this exclusion when fixed`. Il problema #8618 è stato chiuso l'11-08-2026 mentre l'elenco tracciato è cresciuto da 45 a 62 voci, ciascuna delle quali eredita un commento che indica un problema morto. Quando l'elenco è stato finalmente misurato file per file (#13204),** 51 dei 62 sono passati contro l'albero attuale senza modificare la fonte** .

Il cancello richiede che ogni esclusione che si risolve in un file reale per (a) denominare un problema di tracciamento e (b) apparire in `config/quality/vitest-exclusions.json` con il suo stato misurato, quindi aggiungerne una è una differenza rivedibile in un file dedicato anziché un'altra riga in un array di 60 voci. Non riesegue deliberatamente i test esclusi — che costano ~ 10 minuti e appartengono a un lavoro periodico; i registri dell'inventario quando ciascuno è stato misurato l'ultima volta.
