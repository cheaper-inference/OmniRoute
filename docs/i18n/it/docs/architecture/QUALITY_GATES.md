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

### Ammissione dei candidati

I workflow CI e Quality Gates emettono ciascuno un verdetto stabile: `Gate / CI` e
`Gate / Quality`. La loro policy di ammissione versionata enumera ogni job upstream
come obbligatorio o consultivo. Un job obbligatorio applicabile deve avere esito positivo:
risultati mancanti, annullati, ignorati, in sospeso e sconosciuti non possono stabilire PASS. Una
classificazione valida come solo-documentazione o solo-catalogo può rendere una lane di codice non applicabile;
una PR senza codice deve invece eseguire il job `test-doc-pinned` (condizione `pr-without-code`);
una PR in bozza non è un candidato accettato. Un'etichetta `hotfix` non esonera dalla presentazione delle
evidenze.

Entrambi i workflow coprono le PR verso i branch main/release, i push su `main`, l'avvio manuale
e gli eventi merge-group. Push, dispatch e merge-group eseguono la selezione completa. I push verso
`release/**` non li avviano (2026-10-18): ogni modifica ha già eseguito la matrice nella propria PR
e la combinazione risultante è compito di Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
I fork e i merge group usano runner hosted per i job che altrimenti selezionerebbero runner self-hosted;
prima del rollout è necessario verificare che la capacità hosted sia sufficiente.

Una PR ordinaria esegue la selezione rapida. Le lane `full-code` della policy di ammissione
(artefatto del pacchetto, smoke test Electron, Bun SQLite, client dell'ecosistema e del protocollo)
vengono eseguite solo su una bozza di coda Mergify o durante un'esecuzione completa:
`gh workflow run ci.yml --ref <branch>`. La suite di integrazione (`test-integration`, due
shard) ha lasciato quelle lane il 2026-11-28 e viene eseguita su ogni PR con codice pronta: quando
veniva eseguita solo nel batch omni-queue, una PR che rompeva un test di integrazione risultava verde
da sola e rossa nel batch.

L'E2E del browser (`test-e2e`, nove shard, condizione `e2e-surface`) le ha lasciate il 2026-11-29 per
lo stesso motivo: #21442 modificava una modale della dashboard, saltava l'E2E nella propria CI e
falliva una specifica nel batch omni-queue. Un'esecuzione completa la esegue comunque per ogni diff con
codice che non sia solo test. Una PR pronta la esegue, e `Gate / CI` la richiede, quando il diff
tocca la superficie E2E; le altre PR la saltano. La superficie è un unico risultato del classificatore,
`e2eSurface` (`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), letto sia dall'`if`
del job sia dalla condizione di ammissione. Legge ciò che la PR modifica sopra il tip del base: i file
del commit di merge che l'esecuzione effettua il checkout, confrontati con il suo primo parent
(`scripts/quality/pr-merge-files.mjs`, passato con `--e2e-surface-from`). Gli altri flag leggono
`base.sha..head.sha` e, in una PR rimasta indietro rispetto al proprio base, quel diff elenca anche,
in ordine inverso, ciò che il base ha modificato dal punto di diramazione (#21344, 103 commit indietro:
333 file contro 8). Quando non è possibile leggere l'elenco del commit di merge, `e2eSurface` è `true`. La superficie:

- l'interfaccia: il dominio di modifica `ui` (`src/app/(dashboard)/**` e
  `src/shared/components/**`), il resto di `src/app/**` senza `src/app/api/**` e senza i gestori
  delle route (le pagine esterne alla dashboard, i layout, `globals.css`, le pagine di errore) e
  il kit vendorizzato `packages/ui-kit/**`, in ogni caso senza i relativi test e documenti;
- gli elementi attraversati da ogni pagina: `src/proxy.ts` e `src/server/authz/**` (la pipeline authz
  decide l'accesso a ogni pagina, incluso il percorso verso `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (un aggiornamento di `next`, `react` o `@playwright/test`
  modifica l'app o il runner della suite stessa), `src/i18n/request.ts` e
  `src/i18n/routeNamespaces.generated.json`, senza i relativi test e documenti;
- i file propri della suite: `tests/e2e/**` senza i file `*.test.*` al suo interno (`ecosystem`,
  `protocol-clients` e `system-failover` appartengono ad altri job; `testMatch` di Playwright è
  `**/*.spec.ts`, quindi contano le specifiche e i moduli accanto a esse che importano),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` e `scripts/dev/run-next-playwright.mjs` (il server
  avviato da Playwright).

Esclusi intenzionalmente, così una PR di questo tipo soddisfa comunque prima le specifiche E2E nel batch omni-queue:

- il solo `package.json`: i suoi script cambiano spesso e non modificano l'app (un aggiornamento
  delle dipendenze modifica anche `package-lock.json`, che conta);
- `public/**`: file statici che il server fornisce così come sono;
- `src/i18n/messages/**`: un diff solo-catalogo non è codice, quindi la build necessaria al job E2E
  non viene eseguita per questo diff, e l'ondata di traduzioni appartiene al rilascio;
- hook e store condivisi al di fuori di quei percorsi: nessun prefisso di percorso li delimita senza
  un grafo degli import;
- codice backend: `src/app/api/**` e ogni gestore di route Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) altrove sotto `src/app/**`, come `src/app/a2a/route.ts`
  e `src/app/healthz/route.ts`. Un gestore sotto `src/app/(dashboard)/**` rimane nel dominio
  `ui`.

Le PR che, a causa di questa condizione, devono eseguire i nove shard prima di `Gate / CI`, oltre alle PR
di funzionalità sulla superficie:

- la PR di rilascio verso `main`, una volta uscita dalla bozza: il suo commit di merge contiene l'intero ciclo;
- le PR di sincronizzazione inversa (`main` nel successivo `release/vX.Y.Z`) il cui merge porta un file
  dell'interfaccia o una delle voci sopra;
- la PR automatica da `chore/derived-refresh` quando modifica `config/quality/e2e-timings.json`.

Ogni ricevuta JSON identifica lo SHA sottoposto a checkout, l'esecuzione del workflow e il tentativo.
La CLI rifiuta una mancata corrispondenza tra lo SHA del checkout e quello dell'evento. I test del workflow
vincolano l'appartenenza alla policy all'elenco `needs` del job del verdetto, così una lane nuova o rimossa
non può scomparire silenziosamente. Le ricevute coprono il proprio workflow, non la pubblicazione,
la distribuzione o gli aspetti interni di uno scanner consultivo esistente. L'attivazione di entrambi i
nomi dei check nelle regole del branch è una modifica amministrativa separata; l'aggiunta di questi job
non protegge di per sé un branch.

### Coda di merge

> **2026-11-19: la coda di merge di Mergify è stata ritirata** (decisione del proprietario). `.mergify.yml` non
> definisce più una coda e rifiuta i comandi Mergify che eseguono il merge o la riscrittura di una pull request.
> Le PR di rilascio vengono unite manualmente secondo il ruleset del repository "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) finché omni-queue non verrà eseguito in modalità live, e tramite
> omni-queue in seguito ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). La gestione dei draft Mergify nei workflow descritta di seguito è ancora presente in `ci.yml` e `quality.yml`, ma non viene più aperto alcun draft Mergify.

L'etichetta `queue` invia una PR nella coda di Mergify (`.mergify.yml`). Mergify apre una PR draft su
un branch `mergify/merge-queue/`, CI esegue lì la selezione completa e la PR originale viene unita
quando `Gate / CI`, `Gate / Quality` e `Merge integrity (changelog + generated skills)` hanno esito positivo.

Dopo una rimozione dalla coda, un push non reinserisce sempre la PR nella coda. Commentare `@mergifyio queue` su di essa.

### Modifiche al titolo/corpo della PR e retarget

`ci.yml`, `quality.yml` e `api-route-typecheck.yml` ascoltano l'evento `edited` di `pull_request`,
che GitHub invia per due motivi diversi:

- **Una modifica della base** (un retarget, come a ogni congelamento del rilascio). L'evento contiene
  `changes.base`. L'esecuzione convalida l'head sulla nuova base esattamente come un `synchronize`, nel
  gruppo di concorrenza condiviso, quindi annulla l'esecuzione obsoleta sulla vecchia base.
- **Una modifica del titolo o del corpo** (`changes.title` o `changes.body`, senza `changes.base`). I
  bot ne effettuano diverse per ogni pull request: Mergify scrive il riepilogo della coda nei suoi
  draft, CodeRabbit il suo riepilogo, l'app Blacksmith il suo piè di pagina. Tale esecuzione usa un
  proprio gruppo di concorrenza (`-metadata-edit-<run_id>`), quindi non può annullare l'esecuzione reale
  sullo stesso head, e ogni job viene saltato, incluso `Merge integrity`. L'esecuzione termina con
  `skipped`.

Un evento `edited` che non indica alcuna delle due modifiche esegue tutto.

Un job saltato riceve il nome dalla propria espressione `name:` non valutata, quindi ogni job il cui
check viene letto per nome da un consumer (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) ha un nome espresso tramite un'espressione. Il job saltato di un'esecuzione
di modifica non assume quindi mai il nome richiesto, e il check dell'esecuzione reale rimane il più recente
con quel nome per il branch rules, Mergify e omni-queue. Un check saltato con il nome richiesto verrebbe
letto come superato dal branch rules e come fallito da Mergify, che ha rimosso dalla coda la #18961 in un caso
(2026-11-04). omni-queue non consente a un'esecuzione terminata con `skipped` di sostituire le esecuzioni
reali su quell'head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Il contratto è fissato da `tests/unit/ci-mergify-candidate.test.mjs` e
`tests/unit/merge-queue/workflows.test.mjs`.

### Evidenze conservate nel reducer di accettazione

`scripts/quality/validate-release-acceptance.mjs` riduce un piano fornito e i relativi manifest; non
stabilisce che il piano copra l'intera pipeline di rilascio. I suoi report impostano esplicitamente
`releaseAcceptance: false`, anche quando il piano è `VERIFIED`. Il workflow `release-acceptance.yml` usa ancora
fixture shadow, non ricevute reali di build, pacchettizzazione, avvio o promozione.

La CLI richiede `--evidence-root` per verificare le evidenze conservate. I file vengono risolti come
`<evidence-root>/<artifact_id>/<member>` e sottoposti ad hashing SHA-256. Un record PASS senza evidenza,
un file mancante o modificato, un percorso non sicuro o un symlink impediscono la verifica. I file mancanti
non equivalgono a log vuoti con esito positivo. I controlli esistenti su SHA/run/attempt rimangono
indipendenti: la corrispondenza dei byte non può rendere valida una ricevuta obsoleta. L'integrità del
file non dimostra l'autenticità dell'esecuzione né la promozione dell'artefatto.

### Inventario della scansione statica

L'inventario versionato degli alias npm e l'appartenenza alla scansione statica risiedono in
`config/quality/gate-manifest.json`. Eseguire `npm run check:gate-manifest` per convalidare i nomi degli
script e i comandi esatti rispetto a `package.json`; aggiunte, rimozioni e variazioni dei comandi fanno
fallire sia l'hook locale sia i job di classificazione delle modifiche in CI. Un alias non è un job del
workflow, un'istanza della matrice o un caso di test: questi conteggi non devono essere presentati come
intercambiabili.

Usare `npm run quality:scan -- --list` o `npm run quality:scan:fast -- --list` per esaminare gli alias
selezionati senza eseguirli. Il runner invoca l'entrypoint npm, quindi il relativo runtime (incluso Bun
quando configurato) viene preservato. Il manifest registra separatamente gli alias esterni a quei profili
come invocati separatamente, e i comandi di manutenzione sono vietati nei profili di scansione in sola lettura.

Questi profili coprono esclusivamente la scansione statica. Non certificano i test del prodotto, la
coverage, la pacchettizzazione, i check esterni o l'accettazione completa di rilascio di un candidato.
L'ammissione del workflow utilizza il file `config/quality/admission-policy.json` collegato e
`scripts/quality/admission-verdict.mjs`. I profili release-observer rimangono separati; esaminare
indipendentemente i check e le ricevute applicabili. I comandi statici dell'observer completo sono
dichiarati in `config/quality/release-green-static-profile.json`, inclusi `audit:deps`, la selezione dei
mutation test e i controlli delle traduzioni. Il loader convalida i comandi npm rispetto a package.json e
alle dichiarazioni CI/Quality modellate; rifiuta le variazioni invece di eseguire i token della shell come
argomenti. L'output SKIP/INCOMPLETE obbligatorio dello scanner non può stabilire un PASS. Il profilo
registra le proprie esclusioni esterne e non sostituisce la coverage ospitata, le matrici di test, le
evidenze di pacchettizzazione o di deployment. L'inventario in prosa riportato di seguito è un riferimento,
non una prova che un gate sia stato effettivamente eseguito.

Gli script risiedono in `scripts/check/` (gate di policy) e `scripts/quality/` (motore di ratchet).
La fonte di verità di CI è `.github/workflows/ci.yml`.

### Percorso rapido delle PR di rilascio (`quality.yml`)

`.github/workflows/quality.yml` completa la CI sulle PR di main/release, sui push a `main`,
sul dispatch e sui gruppi di merge. Le PR usano controlli rapidi filtrati in base ai percorsi. La
build duplicata permanentemente disabilitata è stata rimossa; i controlli reali di build/package/boot
rimangono nella CI. La suite di unit test e vitest vengono eseguiti solo nella CI
(`Unit Tests (N/16)` e `Vitest`).

| Job                                              | Scope                                                                                                                                                             | Blocking           |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `Docs Gates (fast-path)`                         | PR di documentazione/codice; riferimenti alla documentazione API e docs-all                                                                                       | Sì                 |
| `Fast Quality Gates`                             | PR di codice; i controlli statici che nessun job di ci.yml esegue, i ratchet del nuovo codice, il ratchet TS7, i test adiacenti dimenticati (a scopo informativo) | Sì                 |
| `Impacted unit tests (TIA shadow)`               | PR di codice; i test unitari interessati dalla modifica, come evidenza per #8084 (al di fuori di `Gate / Quality`)                                                | No                 |
| `Merge integrity (changelog + generated skills)` | PR non in bozza; sincronizzazione del changelog e delle skill generate                                                                                            | Sì, inclusi i fork |

#### Report sui test adiacenti dimenticati

`npm run check:forgotten-sibling-tests` viene eseguito come passaggio a scopo informativo di `Fast Quality Gates` e riutilizza
il resolver degli import alla base della mappa dell'impatto dei test.
Per ogni modulo di produzione modificato, segnala catene deterministiche
`changed module/symbol -> static consumer -> candidate sibling test` quando il test candidato
è assente dal diff della pull request. Il riepilogo Markdown e il risultato JSON vengono conservati come
artefatto del workflow `forgotten-sibling-tests` per la calibrazione prima di qualsiasi attivazione del blocco.

Le riesportazioni barrel e gli import dinamici sono solo diagnostica della risoluzione; non generano mai
una segnalazione bloccante. Le eccezioni esaminate risiedono in
`config/quality/forgotten-sibling-allowlist.json`. Ogni voce deve indicare il consumer e il test candidato,
fornire una motivazione specifica e collegare un issue o una pull request GitHub. Le voci malformate
causano un fallimento chiuso. Le eccezioni non possono sopprimere un test candidato eliminato né un diff
che aggiunge `.skip`/`.todo`; l'indebolimento delle asserzioni e altre forme di mascheramento rimangono di competenza del gate
`check:test-masking`, bloccante in modo indipendente.

### Job: `lint`

Viene eseguito per le modifiche al codice nelle PR ammesse verso `main` o `release/**`. Impedisce il merge in caso di errore.

| Script (`npm run ...`)            | Convalida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bloccante                                  |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `check:node-runtime`              | La versione di Node.js rientra nell'intervallo supportato                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Sì                                         |
| `check:cycles`                    | Importazioni circolari in tutto `src/` + `open-sse/` (basate su AST, con i `paths` di tsconfig risolti). L'esecuzione semplice restituisce sempre il codice 1 quando esiste un ciclo (fail-closed a partire da #15281) ed elenca le SCC. `check:cycles:ratchet` (ciò che esegue CI) blocca quando il conteggio supera il limite `metrics.cycles` in `quality-baseline.json` — attualmente 14, `direction: down`, quindi può solo diminuire (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sì (ratchet)                               |
| `check:boundary`                  | Accoppiamento `open-sse → src`: importazioni univoche da file a file dal motore all'app (`scripts/quality/measure-boundary.mjs`; l'elenco degli archi costituisce il backlog di remediation della suddivisione core/moduli v4). L'esecuzione semplice produce un report informativo (come `quality:boundary`). `check:boundary:ratchet` (ciò che esegue CI, incluso nel ciclo ratchet dei fast-gates di `quality.yml`) blocca quando il conteggio supera il limite `metrics.boundaryOpenSseToSrc` in `quality-baseline.json` — inizializzato al valore misurato di 771, `direction: down`; `--update` può solo ridurlo; relativo alla base nelle PR (`--base-ref`, vedi sotto)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sì (ratchet)                               |
| `check:route-validation:t06`      | Schemi Zod presenti su tutte le route (criterio della policy Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sì                                         |
| `check:any-budget:t11`            | Il conteggio di `@ts-expect-error // any` non supera il budget (catraca di livello 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sì                                         |
| `check:provider-consistency`      | Ogni provider in `providers.ts` ha una voce corrispondente in `providerRegistry.ts` (e viceversa, all'interno dell'elenco consentito)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Sì                                         |
| `check:model-lifecycle`           | Le tre tabelle di routing gestite manualmente rimangono coerenti con lo snapshot del ciclo di vita sottoposto al controllo (#11503): `FITNESS_TABLE` (`taskFitness.ts`) non assegna un punteggio a nessun id ritirato che `REGISTRY` possa instradare; ogni destinazione di `BUILT_IN_ALIASES` è presente in `REGISTRY` e assente dallo snapshot degli id ritirati; ogni id ritirato ancora presente in `REGISTRY` viene inoltrato oppure elencato in `allowedRetiredInCatalog`; e nessuna origine o destinazione di `DEFAULT_DEGRADATION_MAP` risulta ritirata in quello snapshot. Questo non dimostra che un modello sia attualmente fornito da un upstream attivo. Offline — confronta con `config/quality/model-lifecycle.json`, aggiornato manualmente con `npm run quality:refresh-model-lifecycle` (rete; non integrato in CI). `allowedRetiredInCatalog` è un meccanismo di riduzione progressiva: aggiungere una voce solo insieme a un issue di tracciamento.                                                                                                                                                                                                                              | Sì                                         |
| `check:fetch-targets`             | Ogni `fetch("/api/...")` in `src/` lato client risolve in un vero `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sì                                         |
| `check:deps`                      | Tutte le dipendenze installabili con `npm install` presenti in ogni `package.json` del repository sono incluse in `dependency-allowlist.json`; i nuovi pacchetti non bloccati o sottoposti a slopsquatting vengono segnalati                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sì                                         |
| `audit:deps`                      | npm audit di tutti e cinque i lockfile indipendenti (root, Electron, plugin OpenCode v1/v2 e provider). Gli avvisi di gravità alta e critica bloccano una pull request che modifica un `package.json` o `package-lock.json` di tali root, nonché ogni esecuzione che non sia una PR (la Release-Green notturna apre una base-red); le altre pull request ricevono un avviso. Le eccezioni revisionate e con scadenza in `config/quality/dependency-audit-exceptions.json` (condivise con `check:vuln-ratchet`) possono coprire gli avvisi elencati e non critici di un pacchetto utilizzato solo in fase di sviluppo; vedere la sezione "Eccezioni agli avvisi sulle dipendenze" più avanti. Gli audit mancanti o non riusciti sono INCOMPLETI e bloccano. Gli hash dei lockfile e i report per ambito vengono conservati.                                                                                                                                                                                                                                                                                                                                                                           | Sì                                         |
| `check:lockfile`                  | Integrità di `package-lock.json` — registro https, hash di integrità, nessuna sostituzione dell'host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Sì                                         |
| `check:licenses`                  | Elenco di licenze SPDX consentite per le dipendenze di produzione                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Sì                                         |
| `check:tracked-artifacts`         | Nessun artefatto di compilazione / nessun symlink `node_modules` sottoposto a commit (viene eseguito anche nell'hook pre-commit di husky; pre-push è intenzionalmente leggero — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Sì                                         |
| `check:ai-attribution`            | Nessun trailer `Co-Authored-By` di AI/bot o piè di pagina generato dall'AI nei commit della PR, nel titolo o nel corpo — Regola rigida #16 (nel ciclo dei fast-gates di `quality.yml` per PR→`release/**` — legge il payload dell'evento, non esegue alcuna operazione al di fuori delle PR — e in un passaggio riservato alle PR nel lint di `ci.yml` per PR→`main`; anche nell'hook `commit-msg` di husky; i coautori umani sono consentiti; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `check:vitest-exclusions`         | Ogni esclusione di Vitest indica un issue di tracciamento e compare in `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Sì                                         |
| `check:file-size`                 | I file sorgente (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) devono rimanere entro `cap` e i file di test (`*.test.ts(x)`) entro `testCap`; i file congelati in `file-size-baseline.json` (`frozen` / `testFrozen`) non devono superare le dimensioni registrate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sì                                         |
| `check:error-helper`              | Le risposte di errore negli executor/handler usano `buildErrorBody()` / `sanitizeErrorMessage()` (Regola rigida — Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Sì                                         |
| `check:migration-numbering`       | Nomi dei file di migrazione: la vecchia serie `001`–`241` è congelata e i nuovi file sono `YYYYMMDDHHMMSS_<description>.sql`. Rispetto alla base della PR, rifiuta una migrazione rimossa, una rinominata senza una voce di compatibilità e una fuori ordine o modificata il cui schema finale non sia commutativo. Viene inoltre eseguito nell’hook pre-commit di husky quando il commit include un file sotto `src/lib/db/migrations/` (solo nomi, duplicati e serie congelata; il confronto con la base rimane in CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:public-creds`              | Nessun `client_id`/`client_secret` OAuth letterale né chiave Web di Firebase al di fuori di `publicCreds.ts` (Regola rigida — Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Sì                                         |
| `check:db-rules`                  | Nessun SQL grezzo al di fuori dei moduli `src/lib/db/`; nessuna importazione tramite barrel da `localDb.ts` (Regole rigide — Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sì                                         |
| `check:known-symbols`             | Gli executor dei provider, le strategie di routing e i translator registrati nelle rispettive tabelle di dispatch corrispondono ai file presenti sul disco — nessun simbolo orfano o non dichiarato                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Sì                                         |
| `check:route-guard-membership`    | Ogni route che avvia un processo figlio è classificata da `isLocalOnlyPath()` (Regole rigide — Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Sì                                         |
| `check:test-discovery`            | Ogni file `*.test.ts` / `*.spec.ts` nel repository viene raccolto da almeno un test runner (ratchet: l'elenco degli orfani in `test-discovery-baseline.json` può solo ridursi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sì                                         |
| `check:test-tla-order`            | Nessun file `node:test` sotto `tests/unit` registra un test, raggiunge un `await` di primo livello e poi ne registra altri (#18045; ratchet: `test-tla-order-allowlist.json` può solo ridursi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Sì                                         |
| `check:agent-skills-sync`         | Gli artefatti generati delle competenze degli agenti corrispondono al catalogo di origine (nessuna divergenza). La modalità di rilascio controlla ogni competenza; una PR di funzionalità (modalità `pr`) controlla solo le competenze il cui testo generato viene modificato — vedi [File generati e baseline derivate](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:provider-asset-provenance` | I loghi e gli asset dei provider hanno una voce di provenienza registrata                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `lint:json`                       | I file di configurazione JSON vengono analizzati e rispettano le regole di lint del repository                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `typecheck:core`                  | Compilazione TypeScript senza errori (solo avvisi indicativi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Sì                                         |
| `typecheck:noimplicit:core`       | `noImplicitAny` rigoroso — orientato al futuro; molti call site preesistenti necessitano ancora di annotazioni                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Indicativo** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` limitato a `src/app/(dashboard)/**` (#7033) — la lista consentita curata di 27 file di `typecheck:core` non include alcun TSX della dashboard, e `next build` non esegue mai il controllo dei tipi neppure su di esso (`next.config.mjs` imposta `ignoreBuildErrors: true`), quindi le regressioni degli identificatori orfani presenti lì (#6625/#6909) erano invisibili alla CI. Confronta le differenze con una baseline congelata del conteggio per file/codice TS (`config/quality/dashboard-typecheck-baseline.json`, stesso modello di applicazione obsoleta di `check:known-symbols`) — solo i NUOVI errori oltre il conteggio della baseline fanno fallire il gate; riduci progressivamente il conteggio con `--update` quando viene corretto un errore preesistente.                                                                                                                                                                                                                                                                                                                                                                                                                 | Sì                                         |
| `check:build-typecheck`           | Controllo dei tipi dell'intera app in produzione su `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), superfici che la lista consentita di 27 file di `typecheck:core` e il gate della dashboard non coprono. Confronta le differenze con `config/quality/build-typecheck-baseline.json`; un nuovo conteggio per (file, codice) o un suo incremento fa fallire il controllo, mentre un conteggio inferiore richiede una riduzione progressiva. `--update` rifiuta l'operazione se l'esecuzione contiene una nuova coppia o una coppia con conteggio incrementato, a meno che non venga passato `--force-regressions`, e rifiuta un file appena silenziato a meno che non venga passato `--force-nocheck`; in questo modo ampliare la baseline per ottenere un risultato positivo e concedere un silenziamento permanente sono due azioni deliberate e separate. Un semplice `--force` viene rifiutato. Esegue inoltre una scansione dell'ambito di build alla ricerca di `@ts-nocheck` rispetto a `config/quality/ts-nocheck-baseline.json`, perché un file che lo utilizza non segnala alcuna diagnostica e sarebbe altrimenti invisibile a ogni gate. | Sì                                         |

#### Due programmi di controllo dei tipi rispondono in modo diverso

`typecheck:core` e `check:build-typecheck` compilano programmi diversi con opzioni diverse,
e lo stesso file può essere privo di errori in uno e pieno di errori nell'altro.

`tsconfig.build.json` imposta `"strict": false`, quindi `noImplicitAny` è disattivato. La
configurazione core compila una lista consentita curata di 27 file con opzioni più rigorose e segue
il grafo delle importazioni di ogni voce, quindi i file che non compaiono mai nel programma di
build vengono comunque controllati lì.

La conseguenza è importante quando si valuta se un file è tipizzato: **zero diagnostiche
in `check:build-typecheck` non significa zero errori**. Rimuovere `@ts-nocheck` da 26
file ha mostrato che 23 di essi erano privi di errori nel programma di build; sedici di
questi hanno fatto emergere circa 120 errori di tipo any implicito in quello rigoroso. Controlla
entrambi prima di dichiarare un file privo di errori.

### Job: `quality-gate`

Viene eseguito dopo `lint` (legge il report ESLint del job di lint), in parallelo con gli shard dei test unitari e
`test-coverage`: non attende la coverage. Blocca il merge in caso di errore.

| Script                       | Convalida                                                                                                                                                                                                        | Bloccante               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `quality:collect`            | Emette `quality-metrics.json` (conteggi degli avvisi/errori ESLint dal report del job di lint, copertura dell'interfaccia utente OpenAPI e i18n; nessun report di copertura in questo job)                       | Sì (a monte di ratchet) |
| `quality:ratchet`            | Ogni metrica in `quality-baseline.json`, ad eccezione di `coverage.*`, non è regredita (`--allow-missing --except coverage.`; avvisi ESLint ≤ baseline)                                                          | Sì                      |
| `check:duplication`          | La duplicazione del codice (jscpd@4) non supera la baseline in `quality-baseline.json`                                                                                                                           | Sì                      |
| `check:complexity`           | La complessità ciclomatica a livello di file non supera il limite (`complexity` di ESLint core + `max-lines-per-function`)                                                                                       | Sì                      |
| `check:cognitive-complexity` | Il ratchet della complessità cognitiva (`eslint-plugin-sonarjs`) — passaggio ESLint separato; CI esegue entrambi uniti come singolo passaggio `check:complexity-ratchets`                                        | Sì                      |
| `check:dead-code`            | Il ratchet delle esportazioni/file inutilizzati (knip) non regredisce rispetto alla baseline                                                                                                                     | Sì                      |
| `check:compression-budget`   | Budget del benchmark di compressione — i limiti inferiori del risparmio di token per motore non devono regredire                                                                                                 | Sì                      |
| `check:type-coverage`        | Il ratchet della percentuale tipizzata (`type-coverage`) non regredisce; in gran parte assorbe `typecheck:noimplicit:core`                                                                                       | Sì                      |
| `check:codeql-ratchet`       | Il conteggio degli avvisi CodeQL aperti non regredisce (letto tramite `gh api`; salta senza errori se manca il token) — per la frequenza di aggiornamento e l'attivazione manuale: vedere "Ratchet CodeQL" sotto | Sì                      |
| `check:type-scale-ratchet`   | Scala dei tipi del kit: le dimensioni inferiori a 12 px e `font-bold` in `src/` diminuiscono soltanto (`typeScaleSubFloorSizes`, `typeScaleFontBold`); presente anche nell'hook pre-commit                       | Sì                      |

#### Il ratchet della copertura viene eseguito in `test-coverage`

Le metriche `coverage.*` di `quality-baseline.json` non vengono valutate in `quality-gate`. Il job
`test-coverage` ("Copertura") le valuta autonomamente, subito dopo il passaggio che crea il report
unito (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` mantiene le metriche il cui nome inizia con il prefisso, mentre `--except <prefix>`
  mantiene tutte le altre metriche (`scripts/quality/lib/metric-filter.mjs`). Con `--only coverage.`
  il collector legge il riepilogo della copertura e nient'altro: nessuna scansione ESLint e nessun
  artefatto di lint, quindi `test-coverage` non dipende da `lint`.
- L'esecuzione in `test-coverage` è rigorosa: non usa `--allow-missing`, quindi una metrica `coverage.*` della
  baseline che il report non contiene fa fallire il job. Un filtro che non seleziona alcuna metrica della baseline
  (un errore di battitura nel prefisso) termina con 2 invece di passare con zero metriche.
- Ogni metrica della baseline viene valutata da esattamente uno dei due job;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` legge la baseline e `ci.yml` e
  fallisce quando le due sezioni si sovrappongono o lasciano fuori una metrica.

Perché la suddivisione: in precedenza `quality-gate` aspettava `test-coverage` solo per leggere il riepilogo
della copertura, collocando l'intero job alla fine del percorso critico della CI, e il suo `--allow-missing`
trasformava l'assenza del report di copertura in un ratchet della copertura saltato. Ora i ratchet deterministici
vengono eseguiti indipendentemente da ciò che accade agli shard delle unità o al job di copertura. Una regressione
della copertura fa fallire il job `test-coverage` (controllo "Copertura"), non più "Quality Ratchet".

#### Copertura delle unità: unita per shard

Ogni shard `test-unit` aggrega la propria copertura V8 grezza e `test-coverage` aggrega i 16
risultati nel report che determina l'esito. A ogni evento (una pull request, un push, un candidato
omni-queue, `merge_group`, un dispatch):

- ogni shard esegue la suite con la copertura V8 grezza, la sigilla (`prepare-v8-coverage.mjs pack`),
  aggrega l'artefatto sigillato in un unico aggregato parziale (`prepare-v8-coverage.mjs merge-shard`,
  con l'ammissione, la verifica e l'aggregazione usate da `prepare`) e lo carica come
  `coverage-partial-<attempt>-<shard>`. Il parziale contiene il manifest grezzo sigillato da cui è stato
  aggregato (`pack-manifest.json`, byte per byte). Uno shard con esito positivo non carica altro; uno shard
  con esito negativo carica comunque i propri file grezzi come `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` seleziona il produttore di ogni shard con `select-v8-coverage.mjs <receipt> 16
partial` (l'ultimo tentativo dello shard, riuscito, con i passaggi di packaging, aggregazione e caricamento
  completati: la regola seguita dagli artefatti grezzi, secondo la propria policy di ricevute
  `v8-shard-partial-provenance-v1`), scarica i 16 parziali tramite l'ID dell'artefatto, li aggrega
  (`prepare-v8-coverage.mjs combine`) e genera il report c8 con le soglie e il ratchet della copertura sopra.

Fallisce in modalità chiusa. `combine` interrompe il job prima dell'esecuzione di c8 quando manca un parziale, appartiene a un altro tentativo, esecuzione o candidato, è stato alterato (il suo hash packed o raw), è un artefatto raw con il nome di un parziale, non è uno di quelli scelti dalla ricevuta, è stato unito sotto una radice di checkout diversa da quella degli altri, oppure dichiara input raw, byte o sorgenti candidate diverse dal manifest sigillato che trasporta. `prepare` e `merge-shard` rifiutano un parziale con il nome di un artefatto raw, e ogni shard previsto deve portare coverage strumentata. Il controllo rispetto al manifest sigillato è dichiarativo: dimostra che il parziale e il manifest che trasporta concordano, non che il parziale sia stato ottenuto da quei file raw; pertanto un parziale falsificato e nuovamente sigillato con un manifest corrispondente supera il controllo, proprio come prima lo superava un artefatto raw falsificato. `tests/unit/build/v8-shard-partials.test.mjs` e
`tests/unit/build/v8-partial-selection.test.mjs` fissano i rifiuti;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fissa il workflow ed esegue i suoi passaggi dall'inizio alla fine.

Misurato sulle esecuzioni reali (46251359087 e 46277472990): un parziale pesa 25–29 MB, mentre
l'artefatto raw dello shard pesava 2.6–2.8 GB. Uno shard impiega 40–70 s in più: `merge-shard` richiede
55–90 s e il caricamento raw che sostituisce richiedeva 15–26 s. Lo shard più lento misurato con
l'unione al suo interno ha impiegato 27.8 minuti, circa 7 in meno rispetto al limite di 35 di
`test-unit` (in ogni evento). Il passaggio di unione ha due limiti, quindi un'unione bloccata fa
fallire il passaggio e lo shard conserva comunque i propri file raw: il comando viene eseguito con
`timeout --kill-after=30s 300` nella shell del job, mentre il `timeout-minutes` di 6 minuti del passaggio
rimane come protezione dell'agente runner. Il solo limite dell'agente non è scattato quando lo shard 3 del candidato b156 si è bloccato (job 142010779551, annullato al limite del job 30 minuti
dopo). Il suo heap è di 2048 MB per isolate V8: il thread principale e fino a 4 thread di verifica
rimangono entro i 16 GB del runner, mentre consentirne 8192 MB ciascuno avrebbe richiesto 40 GB. Il
tempo viene recuperato in `test-coverage`: non scarica più gli artefatti raw
(126–259 s; 211 MB di parziali invece di 21.8 GB), non libera più prima il disco del runner (52–147 s;
un runner hosted aveva 87 GB liberi prima dell'esecuzione di quel passaggio) e non esegue più
l'unione raw, che portava Merge + report + gate a 711–764 s; `combine` ha richiesto 26–29 s.

**Un cambiamento nei numeri.** L'unione per shard concorda con l'unione completa di ogni input raw sul
conteggio delle esecuzioni a ogni offset di ogni funzione (87,079 funzioni confrontate in
quell'esecuzione, nessuna con un conteggio diverso), e altrettanto per istruzioni, righe e funzioni,
che erano identiche. Non concorda invece su come vengono annidati gli intervalli adiacenti: la
libreria di unione combina a ogni passaggio gli intervalli adiacenti con conteggio uguale, quindi
l'annidamento dipende dall'ordine in cui i campioni si incontrano, e c8 conta un ramo per intervallo.
In quell'esecuzione l'unione per shard ha contato 1,360 rami coperti in più e 1,359 rami in più in
totale: 84.86% è diventato 84.93% (+0.07 punti). È uno spostamento una tantum del metodo, non
rumore: riordinare gli stessi input dell'unione completa ha modificato il conteggio dei rami di al
massimo 5 su 10,838 in un campione di 159 file raw. Il ratchet della coverage non cambia per questo:
`coverage.branches` (baseline 65.08, direzione verso l'alto) fallisce solo in caso di diminuzione, e
`--require-tighten` è consultivo mentre `_policy.requireTighten` è `false` (la fase di velocità). La
baseline viene rimisurata dalla release, mai da questa modifica.

**Come è stato deciso il passaggio.** Fino al passaggio, l'unione per shard veniva eseguita in
modalità shadow sulle pull request, accanto all'unione completa, e
`scripts/ci/compare-v8-coverage-shadow.mjs` confrontava le due (artefatto
`coverage-shadow-compare`, conservato per 14 giorni). Il suo campo `acceptable` richiedeva inoltre
che i totali dei rami rimanessero entro il rumore d'ordine misurato (0.05% del riferimento), che la
differenza di annidamento sopra descritta supera per costruzione; pertanto il criterio del passaggio è
`equivalent`: stessi input, script, funzioni e source map, stesso conteggio a ogni offset, e
istruzioni, righe e funzioni identiche. L'unione completa
(`prepare`, che `select-v8-coverage.mjs` continua a fornire quando non viene indicato alcun kind) e il
confronto rimangono disponibili per l'uso locale: unire gli stessi artefatti raw sigillati in entrambi
i modi e confrontarli.

**Limite noto.** Un parziale non trasporta informazioni sulla trasformazione, quindi `combine` non può
proiettare la disposizione di uno shard di una sorgente su quella di un altro: rifiuta in anticipo i
parziali uniti sotto radici di checkout diverse (`partial-checkout-roots-differ`). I runner hosted
effettuano il checkout sotto un unico percorso, quindi gli shard su tali runner non differiscono mai.
La variabile del repository che invia gli shard di test di una pull request agli slot self-hosted
(disattivata dal 2026-10-28) li esegue sotto percorsi diversi: se attivata, il job Coverage di ogni
pull request di questo tipo fallisce con quel rifiuto finché i parziali non trasporteranno tali
informazioni (`docs/ops/RUNNER_BOX.md`).

È noto un caso che modifica i conteggi delle esecuzioni: un campione a livello di funzione (senza
dettagli dei blocchi) che trasporta un conteggio. V8 segnala funzioni senza dettagli dei blocchi solo
quando non sono mai state eseguite, e in 171 mila campioni di funzioni reali non ne è comparso
nessuno con un conteggio; l'unione incrementale conserverebbe il conteggio dei primi due campioni di
questo tipo, quindi il risultato dipenderebbe da quali campioni si incontrano per primi.

### Job: `quality-extended`

Job misto, senza `continue-on-error` a livello di job: un passaggio che passa `--ratchet` fa fallire il
job in caso di regressione misurata rispetto a `quality-baseline.json`. Solo `check:circular-deps` e il
passaggio di installazione dello scanner sono consultivi (`continue-on-error: true` a livello di
passaggio). Gli scanner esterni vengono installati tramite `gh release download`; `check:secrets` si
auto-salta (exit 0) quando gitleaks è assente, mentre `check:vuln-ratchet`, `check:workflows` e
`check:openapi-breaking` falliscono in modalità chiusa quando manca la loro misurazione.

| Script                   | Convalida                                                                                                                                                                                                                                                   | Blocco                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `check:circular-deps`    | Nessuna dipendenza circolare (dpdm)                                                                                                                                                                                                                         | **Di consulenza**                                          |
| `check:bundle-size`      | La dimensione del bundle non supera il limite; anche una dimensione non misurabile determina un errore                                                                                                                                                      | **Bloccante con --ratchet**                                |
| `check:secrets`          | Scansione dei segreti (gitleaks): viene ignorata se il binario è assente                                                                                                                                                                                    | **Bloccante con --ratchet**                                |
| `check:vuln-ratchet`     | Le vulnerabilità delle dipendenze (osv-scanner) non regrediscono — `--ratchet` restituisce INCOMPLETE (uscita 2) se non è stata effettuata la misurazione                                                                                                   | **Bloccante con --ratchet**                                |
| `check:workflows`        | Lint dei workflow (actionlint + zizmor); scanner mancanti o non funzionanti, report non validi o baseline ratchet mancante determinano INCOMPLETE. I risultati validi seguono la policy strict/advisory/ratchet selezionata                                 | Esecuzione obbligatoria; ratchet di zizmor bloccante in CI |
| `check:openapi-breaking` | Contratto API pubblico rispetto ai commit degli eventi fissati (merge-base della PR, precedente del push, base del merge-group; checkout pianificato/manuale del primo genitore); una misurazione obbligatoria non riuscita viene chiusa con esito negativo | **Bloccante con --ratchet**                                |

### Job: `docs-sync-strict`

Viene eseguito per modifiche alla documentazione o al codice nelle PR ammesse verso `main` o `release/**`. Blocca il merge in caso di errore.
Anche il job `docs-gates` in `quality.yml` esegue `check:docs-all` per queste modifiche.

| Script                         | Convalida                                                                                                                                                                                                  | Blocco                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | Meta-gate che esegue in sequenza i 6 sub-gate riportati di seguito                                                                                                                                         | Sì                            |
| ↳ `check:docs-sync`            | Coerenza tra CHANGELOG e versione OpenAPI, mirror rigorosi di `llm.txt` quando la PR modifica la radice e controlli completi dei mirror in modalità release                                                | Sì                            |
| ↳ `check:docs-counts`          | Conteggi nella prosa (numero di provider, numero di migrazioni, ecc.). Due modalità: `pr` nelle PR delle funzionalità, `release` altrove — vedi "Valori derivati" di seguito                               | Sì                            |
| ↳ `check:env-doc-sync`         | Ogni variabile d'ambiente in `.env.example` è documentata in una tabella della documentazione e viceversa                                                                                                  | Sì                            |
| ↳ `check:deprecated-versions`  | Segnala le versioni esplicitamente attribuite a OmniRoute (3.6.x e precedenti). Ignora le date.                                                                                                            | Solo con `--strict`           |
| ↳ `check:doc-links`            | I link markdown interni nella documentazione risolvono in file reali (formato `[text]`/`(path)`)                                                                                                           | Sì                            |
| ↳ `check:fabricated-docs`      | Route, variabili d'ambiente, comandi CLI, nomi degli hook e percorsi dei file citati nella documentazione esistono nella codebase. Gate rigido tramite `--strict`; fallimento non bloccante senza il flag. | Sì (tramite `--strict` in CI) |
| `check:cli-i18n`               | Le chiavi `t()` della CLI esistono in `bin/cli/locales/en.json` (entrambe le modalità); parità tra pt-BR / zh-CN / zh-TW ed `en.json` solo in modalità release                                             | Sì                            |
| `check:openapi-coverage`       | La specifica OpenAPI copre almeno una soglia minima ratcheted delle route reali                                                                                                                            | Sì                            |
| `check:openapi-security-tiers` | Le annotazioni dei livelli di sicurezza in `openapi.yaml` sono coerenti con le classificazioni di `routeGuard.ts`                                                                                          | **Di consulenza**             |
| `check:openapi-routes`         | Ogni percorso in `openapi.yaml` risolve in un `route.ts` reale (anti-allucinazione)                                                                                                                        | Sì                            |
| `check:docs-symbols`           | Ogni riferimento `/api/...` in `docs/**/*.md` risolve in un `route.ts` reale (anti-allucinazione)                                                                                                          | Sì                            |
| `i18n translation drift`       | Mirror `docs/i18n/**` rispetto a `.i18n-state.json` — di consulenza nelle PR (i mirror vengono aggiornati dal ciclo di traduzione), rigoroso su push e durante l'esecuzione notturna                       | **Di consulenza** nelle PR    |

#### I mirror delle traduzioni sono file derivati (modalità PR vs modalità release)

L’ondata di traduzione (`docs/i18n-*` / `chore/i18n-*`, incluso il job pianificato
`i18n-mirror-refresh.yml`) e l’aggiornamento della release riscrivono i mirror tradotti e `.i18n-state.json`.
I PR delle funzionalità che modificano il file `llm.txt` nella radice includono anche le sue copie
generate meccanicamente. I gate dei mirror risolvono la propria modalità tramite
`scripts/check/lib/gateMode.mjs` in questo ordine: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, quindi l’evento di Actions. Le esecuzioni locali usano `release` come
impostazione predefinita.

- `check:docs-sync` esegue ogni controllo in modalità release. La modalità PR controlla le versioni di package.json/OpenAPI, le intestazioni del CHANGELOG nella radice e la documentazione superata. Un branch di testa dichiarato come autore di traduzioni in `config/quality/derived-paths/*.json` esegue entrambi i controlli dei mirror in modo rigoroso. Un PR che modifica `llm.txt` o le sue copie esegue il controllo rigoroso di `llm.txt`, mentre un PR che modifica i mirror tradotti del CHANGELOG esegue il controllo rigoroso del CHANGELOG. Entrambi i job della documentazione usano il primo genitore del commit di merge del PR di Actions come base del diff. Quando un PR modifica il file `llm.txt` nella radice, esegui
  `node scripts/i18n/sync-llm-mirrors.mjs` e includi il suo output nel commit insieme alla modifica della radice. Per gli altri
  PR, il controllo di coerenza tollera le discrepanze ereditate di `llm.txt` quando ogni mirror
  esiste, mantiene il relativo separatore `---` e contiene il corpo della radice oppure il corpo condiviso dalla maggior parte dei mirror.
- `check:pr-derived-paths` consente queste copie meccaniche insieme a una modifica del file `llm.txt` nella radice quando le copie incluse nel commit corrispondono all’output del copiatore calcolato a partire dalle versioni di base, incluse le intestazioni delle relative lingue. Le altre traduzioni seguono le regole esistenti per le famiglie di file derivati.
- L’hook di pre-commit esegue `check-docs-sync.mjs --mode=pr`, perché una normale esecuzione locale usa per impostazione predefinita la modalità release, nella quale un mirror obsoleto ereditato dalla base bloccherebbe ogni commit successivo finché non viene eseguita l’ondata di traduzione. La stessa regola si applica a qualsiasi gate consapevole della modalità eseguito da un hook Husky, con l’hook che passa `--mode=pr` e le esecuzioni in modalità release che forniscono il verdetto rigoroso.
- I test unitari del contenuto dei mirror (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — la modalità release asserisce ogni lingua. La modalità PR asserisce solo i mirror che sono
  aggiornati rispetto alla sorgente inglese secondo `.i18n-state.json` (hash dell’intero file oppure hash registrato della sezione fissata dal test) e ignora quelli obsoleti indicando il motivo. I controlli di provenienza di `target_hash` vengono eseguiti per ogni lingua in entrambe le modalità. L’aggiornamento è determinato per sezione `## `;
  l’unità `run-translation.mjs` calcola gli hash; una sezione lunga (l’inventario dei gate di questo file ne costituisce circa la metà) significa che qualsiasi modifica al suo interno rende obsoleti quei mirror, e le relative asserzioni in modalità PR vengono ignorate fino all’ondata successiva. Un’ancora che la sorgente inglese non contiene più ricade nel confronto dell’intero file.
- `i18n translation drift` — consultivo sui PR, rigoroso sui push, durante le esecuzioni notturne e nel taglio della release, in modo che un mirror obsoleto non possa essere incluso in una release.

`scripts/i18n/sync-llm-mirrors.mjs` (esportato anche come `syncLlmMirrors()`, con `--dry-run`)
riscrive i mirror di `llm.txt` nel PR che ne modifica la sorgente. Anche l’aggiornamento della release,
l’ondata di traduzione e il job pianificato `i18n-mirror-refresh.yml` lo eseguono. L’aggiornamento pianificato
rileva le discrepanze ereditate con un’esecuzione a secco e sincronizza le copie prima di
`check:docs-all`.

I dodici SVG dei README sotto `docs/diagrams/` sono generati (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` li rigenera tutti). Ognuno ha un test unitario di confronto byte per byte
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) che fallisce quando il file incluso nel commit è
obsoleto in modalità release; in un PR, `check:generated-artifacts` valuta un SVG modificato dal PR e la discrepanza della base viene lasciata all’aggiornamento della release (vedi [File generati e baseline derivate scritte durante la release](#generated-files-and-derived-baselines-written-at-release)) — mentre `check:docs-counts` legge i numeri canonici dai relativi nodi `<text>` — motivo per cui il passaggio di
conversione in contorni mantiene ogni stringa convertita nel file come `<text>` invisibile. Il controllo dei numeri canonici degli SVG legge i file elencati in
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, oltre a `public/images/tier-flow-dark.svg` e `tier-flow-light.svg`;
anche le dichiarazioni relative a free-forever, catalog-entry, recurring-pool e scoring-factors leggono
`promise-pillars.svg`, `free-tier-budget.svg` e `strategies-grid.svg`. I conteggi disegnati da questi
generatori (totale dei provider, strumenti MCP, strategie di routing, provider free-forever, …) provengono
dallo snapshot dei fatti `docs/reference/derived-facts.json` tramite
`scripts/docs/readmeFacts.mjs`, non da valori letterali; pertanto, rigenerare un diagramma in qualsiasi branch
riproduce il file incluso nel commit. `free-tier-budget.svg` disegna le proprie righe dallo stesso snapshot
(`code.freeTierBudget`, il riepilogo del catalogo registrato dal probe dei fatti), quindi una modifica a
`FREE_MODEL_BUDGETS` raggiunge la scheda al successivo aggiornamento invece di far diventare rosso CI.

### Valori derivati: le modalità dei gate `pr` e `release`

Un PR di funzionalità non scrive mai un valore che dipende dallo stato della propria base: conteggi di provider, migrazioni,
strumenti MCP e strategie, numeri degli SVG del README, snapshot dei fatti. Un passaggio li ricalcola tutti,
`npm run release:refresh-derived`, eseguito dalla release e dal PR di aggiornamento notturno
dei derivati. Pertanto, **tra una release e l’altra la base è intenzionalmente indietro rispetto al codice in esecuzione**, e un
gate o un test che confrontasse l’albero con il codice in esecuzione diventerebbe rosso a ogni PR dopo che un branch parallelo
ha aggiunto un provider. I gate che valutano i valori derivati vengono quindi eseguiti in una delle due modalità,
risolte da `scripts/check/lib/gateMode.mjs` (vince la prima corrispondenza):

1. `--mode=pr|release` nella riga di comando;
2. la variabile d'ambiente `OMNIROUTE_GATE_MODE` (`pr` o `release`);
3. automaticamente, dall'evento GitHub Actions: una `pull_request` il cui head non è `release/v*`,
   un `merge_group` o un push a `omni-queue/**` → `pr`; tutto il resto (push, schedule,
   dispatch, la PR di release `release/v* → main`, qualsiasi esecuzione locale) → `release`.

Cosa fa fallire `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) in ciascuna modalità:

| Modalità  | Fallimenti                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Richiede i dati reali |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `release` | Ogni controllo, con uguaglianza strict rispetto ai dati raccolti dall'albero (il comportamento che il gate ha sempre avuto): un conteggio, una versione, una soglia minima di copertura o un numero SVG obsoleti costituiscono una deriva STRICT                                                                                                                                                                                                                                                                      | Sì                    |
| `pr`      | Solo ciò che la modifica ha cambiato, confrontato con la base della PR usando gli stessi estrattori delle dichiarazioni: (1) un valore gestito che non esisteva nella base per quel controllo e file ("PR edited a managed number — restore the line to the base text"); (2) una dichiarazione obbligatoria presente nella base ma assente nell'head. Gli invarianti del contenuto che non richiedono dati vengono eseguiti come nella modalità release; i controlli esclusivi della release sono elencati e ignorati | No                    |

I file di istruzioni dell'agente non contengono alcun conteggio derivato: `AGENTS.md`, `llm.txt` (e le
relative copie `docs/i18n/*/llm.txt`), il fork di bs `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` e ogni `skills/*/SKILL.md` rimandano alla fonte (ad esempio
`ROUTING_STRATEGY_VALUES` in `src/shared/constants/routingStrategies.ts`) e a
`npm run facts`. L'invariante "No derived counts (agent-instruction file …)" rileva un conteggio
lì (provider, migrazioni, strumenti e ambiti MCP, strategie di routing, fattori di scoring, pacchetti
di modalità) in entrambe le modalità, quindi il refresh della release non deve mai riscrivere un file
di istruzioni.

In modalità `pr`, i rami che scrivono possono modificare i valori gestiti: `chore/derived-*` (la PR di
refresh notturno), `release/v*` e le ondate di traduzione `docs/i18n-*` e `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). I batch di coda (`merge_group`, bozze Mergify,
`omni-queue/**`) non vengono giudicati nuovamente: sommano PR che il gate ha già giudicato
una alla volta.

Codici di uscita: `0` pulito · `1` deriva STRICT (o deriva soft con `--strict`) o violazione di un valore
gestito · `2` infrastruttura — non è stato possibile raccogliere i dati del codice (la sonda tsx ha
fallito o è scaduta; il timeout è `OMNIROUTE_FACTS_TIMEOUT_MS`, valore predefinito 600000 ms) oppure, in CI, non è stato possibile risolvere la base della differenza della PR. Un'uscita 2 non è mai una divergenza della documentazione: esegui nuovamente il job o correggi
l'ambiente.

Dove viene eseguita ciascuna modalità:

| Dove                                                                                                                         | Modalità                                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR della funzionalità — job `ci.yml` `docs-sync-strict`, passaggio "Docs accuracy" di `quality.yml`                          | `pr` (automatico); il job passa la base come `BASE_SHA` ed effettua il checkout con `fetch-depth: 2`                                                                                                                                                          |
| Candidati `merge_group`, `omni-queue/**`, elenco completo dei gate del merge train                                           | `pr`                                                                                                                                                                                                                                                          |
| PR di rilascio (`release/v* → main`), push, esecuzioni pianificate e manuali                                                 | `release`                                                                                                                                                                                                                                                     |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                                 | Gli elementi HARD vengono eseguiti con `OMNIROUTE_GATE_MODE=pr` ("la base ha introdotto il problema?"); l'elemento DRIFT `derived-refresh` esegue `npm run release:refresh-derived -- --check` (visualizzazione rigorosa, non apre mai una base in stato red) |
| Release (fasi 0a e 1 di `/generate-release`; il collegamento della skill è una modifica separata approvata dal proprietario) | `npm run release:refresh-derived` scrive i file derivati; i controlli della stessa PR di rilascio vengono quindi eseguiti in modalità `release`                                                                                                               |
| `nightly-derived-refresh.yml` (ogni giorno, il valore più alto `release/vX.Y.Z`, ignorato durante `release-freeze`)          | `npm run release:refresh-derived -- --profile=nightly`; in caso di differenze mantiene aperta UNA PR da `chore/derived-refresh`; non esegue mai il merge                                                                                                      |

I comandi alla base sono:

- `npm run facts` stampa ogni valore derivato come JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` stampa un singolo valore, `--snapshot` legge lo snapshot sottoposto a commit invece dell'albero
  attivo. Restituisce il codice 2 quando non è possibile raccogliere i facts.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ricalcola i
  file derivati in un unico passaggio, nel seguente ordine (gli ID dei passaggi per `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (lo snapshot), `docker-pulls`, `numbers`
  (il piano di riscrittura del gate dei conteggi applicato alla documentazione, quindi riportato nei relativi mirror
  `docs/i18n/`), `readme-diagrams`, `skills` (`SKILL.md` generato), `e2e-timings` (ignorato finché l'albero non
  includerà `syncE2eTimings`), `ui-keys` (rimuove le chiavi eliminate da `en.json` e, con
  `--rewritten-since=<ref>` — il valore predefinito è `origin/main` — riaccoda i valori inglesi riscritti dall'ultima
  release; i valori vengono tradotti nella stessa esecuzione dal backend configurato nell'ambiente o in `.env`
  (`OMNIROUTE_TRANSLATION_*`, vengono lette solo quelle chiavi) oppure dal motore Google. In assenza di un backend non scrive mai
  indicatori `__MISSING__`: il profilo di release fallisce, l'esecuzione nightly ignora le chiavi e
  `--allow-untranslated` li scrive intenzionalmente), `llm-mirrors` e `verify-generated` (dopo una scrittura,
  `check:generated-artifacts` e `check:agent-skills-sync` in modalità release devono superare il controllo; vengono
  ignorati con `--check` e quando `--only` li esclude; un errore restituisce il codice 2). Il passaggio
  `changelog` è facoltativo (`--with-changelog`, solo profilo release). `--profile=nightly`
  non modifica mai una dichiarazione di versione. Con `-- --check` non scrive nulla e restituisce 1 quando un file
  verrebbe modificato o un valore gestito richiederebbe una modifica manuale (elencando entrambi); restituisce 2 in caso di
  errore dell'infrastruttura. `--json` stampa il risultato come JSON. Il passaggio `docker-pulls` somma i
  conteggi dei pull di `diegosouzapw/omniroute` e `cheaperinference/omniroute` su Docker Hub e scrive il badge formattato in
  `docs/badges/docker-pulls.json`. Il passaggio viene ignorato con `--check` e
  l'aggiornamento prosegue mantenendo intatto l'eventuale file del badge se una richiesta a Docker Hub fallisce.
- `docs/reference/derived-facts.json` è lo snapshot dei facts usati dall'ultimo aggiornamento. Solo
  l'aggiornamento lo scrive. I generatori SVG del README lo leggono e i test unitari in fase di PR confrontano la
  documentazione sottoposta a commit e i file generati con esso — mai con il codice attivo. L'unico confronto con il codice
  attivo della suite è "l'aggiornamento della release chiude il ciclo" in
  `tests/unit/check-docs-counts-sync.test.ts`: con i facts attivi, il piano di riscrittura dell'aggiornamento applicato in memoria
  non lascia alcuna deriva STRICT che non venga segnalata, e la nuova pianificazione non modifica nulla.

Per riprodurre localmente (un'esecuzione locale usa `release` per impostazione predefinita):

```bash
npm run check:docs-counts                                       # release: rigoroso, facts attivi
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # ciò su cui viene valutata una PR della funzionalità
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ciò che la release riscriverebbe
```

Senza una base risolvibile (nessun `BASE_SHA`/`BASE_REF`, nessun `origin/release/v<version>` locale), un'esecuzione locale
in modalità `pr` stampa un avviso e ignora la differenza invece di fallire.

### Job: `i18n-ui-coverage`

| Script                            | Convalida                                                                                                                                                                                                                                             | Bloccante                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (inline) | La copertura delle chiavi i18n dell'interfaccia utente è ≥ 65%                                                                                                                                                                                        | Sì (entrambe le modalità)  |
| `check:ui-icu`                    | Ogni messaggio di ogni catalogo dell'interfaccia utente viene compilato con `IntlMessageFormat`                                                                                                                                                       | Sì (entrambe le modalità)  |
| `check-ui-value-drift` (inline)   | Una **valore** inglese riscritto non lascia alcuna traduzione obsoleta                                                                                                                                                                                | Sì (solo modalità release) |
| `check-new-key-coverage` (inline) | Una chiave inglese **nuova** è tradotta in ogni locale — un marcatore `__MISSING__:` viene rifiutato                                                                                                                                                  | Sì (solo modalità release) |
| `check-key-completeness` (inline) | Ogni catalogo dell'interfaccia utente (e, con `--catalog=cli`, ogni catalogo CLI) contiene esattamente l'insieme di chiavi del proprio `en.json`; in modalità `pr`, ogni catalogo modificato dalla PR viene confrontato con sé stesso alla merge base | Sì (entrambe le modalità)  |
| `check-translation-ratio`         | Il rapporto di traduzione reale per locale (identico all'inglese / segnaposto / mancante, esclusi gli elementi della allowlist) non deve superare `config/quality/i18n-translation-baseline.json` + margine                                           | Sì (solo modalità release) |

Richiede `fetch-depth: 0` — il controllo del drift dei valori confronta `en.json` con la merge base.

**Due modalità (dal 2026-11-13).** Una PR di funzionalità aggiunge o riscrive chiavi in `en.json` (e
`bin/cli/locales/en.json`) e non modifica altri locali; `check:pr-derived-paths` (job
`pr-test-policy`, famiglia `config/quality/derived-paths/translation.json`) fallisce una PR di funzionalità che
lo fa. Gli altri locali vengono completati una volta per release da `release:refresh-derived`, che chiama
`syncUiKeys()` in `scripts/i18n/sync-ui-keys.mjs` (aggiunge le chiavi mancanti, elimina quelle rimosse, contrassegna
le traduzioni dell'inglese riscritto con `rewrittenSinceRef`, traduce), oppure da un'ondata di traduzione.
I controlli leggono la modalità da `scripts/check/lib/gateMode.mjs`: in modalità `pr` (PR di funzionalità,
`merge_group`, `omni-queue/**`) i controlli in modalità release sopra elencati stampano `SKIP reason=pr-mode` ed escono con
0; in modalità `release` (la PR di release, i push su `main`, `workflow_dispatch`, le esecuzioni locali) sono
rigorosi come prima e, nella PR di release, quelli consapevoli delle differenze ricevono `BASE_REF=origin/main`, quindi
valutano ogni chiave aggiunta o riscritta dal ciclo. Visualizza localmente il risultato della PR di funzionalità con
`--mode=pr`.

Una PR che modifica comunque i cataloghi dei locali in modalità `pr` (un'ondata di traduzione, l'aggiornamento della release, una
correzione che riguarda solo la traduzione) non viene ignorata: `check-key-completeness` valuta ogni catalogo modificato
rispetto allo stesso catalogo alla merge base (`scripts/i18n/lib/touched-catalogs.mjs`) e fallisce se manca una chiave persa dal
catalogo, una chiave assente in `en.json`, una traduzione reale trasformata in un marcatore `__MISSING__:`
o nel testo inglese, oppure un valore che non interpola più i segnaposto/tag di una stringa inglese che la PR non ha
modificato. Un catalogo nuovo nella PR deve contenere l'intero insieme di chiavi di `en.json`. Questo copre, per i cataloghi
modificati da una PR, ciò che vedrebbero i controlli del rapporto e della parità CLI.

I test unitari di parità dei locali (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) seguono le stesse modalità tramite `tests/_helpers/localeParityMode.ts`: in
modalità `pr` ignorano le asserzioni sulla parità delle chiavi e lasciano all'aggiornamento della release la parità dei
segnaposto delle chiavi il cui inglese è cambiato dalla merge base (ogni chiave quando il checkout superficiale del job dei
test unitari non può leggerla). Questo helper è l'**unico** salto condizionale alla modalità autorizzato:
`check:test-masking` conta `.skip(` e `{ skip: true }`, ma non il valore calcolato
`{ skip: "<reason>" }` che restituisce, quindi `tests/unit/locale-parity-mode.test.ts` fissa l'elenco dei
test autorizzati a utilizzarlo — aggiungerne uno è una modifica all'elenco che richiede revisione.

#### `check-ui-value-drift` — controllo delle traduzioni obsolete

Rileva l'unica regressione i18n che gli altri controlli non sono strutturalmente in grado di vedere: un valore inglese
viene riscritto e le traduzioni derivate dall'inglese _precedente_ rimangono indietro, così gli utenti non anglofoni
continuano a leggere un testo formulato con sicurezza ma ormai errato.

Questo controllo è stato effettivamente introdotto. `oauthModal.googleOAuthWarning` è stato riscritto quando è stato
aggiunto l'helper di accesso Antigravity (#5203); **39 locali su 43** hanno mantenuto un testo che diceva agli operatori di
«copiare l'URL completo e incollarlo qui sotto» — un flusso che non può essere completato per quel provider. È
passato inosservato fino a #8463 perché:

- `sync-ui-keys` integra solo le chiavi **assenti**, mai quelle **obsolete**;
- `check-ui-keys-coverage` conta la _presenza_ delle chiavi, quindi una traduzione obsoleta risulta coperta;
- `check-translation-drift` tiene traccia dei mirror della documentazione `docs/i18n/<locale>/**.md` —
  non legge mai `src/i18n/messages/*.json`. Viene eseguito nel job `docs-sync-strict`: con esito consultivo nelle PR,
  rigoroso nei push e nelle esecuzioni notturne; l'ondata di traduzione aggiorna i mirror, non la PR di funzionalità.

**Basato sulle differenze, non sulla baseline.** Confronta `en.json` al merge base con
l'albero di lavoro; per ogni chiave il cui valore inglese è cambiato, qualsiasi locale che
conservi ancora una traduzione non modificata è obsoleto. Questo **congela deliberatamente
il debito preesistente** — una differenza non può rivelare da quale inglese precedente
provenisse una traduzione di lunga data, quindi il controllo valuta solo ciò che la modifica
attuale interessa. L'alternativa (un hash baseline per chiave) costerebbe un file generato
di ~600 KB, 3× la baseline esistente più grande, con modifiche a ogni PR i18n.

Due modi per soddisfare il controllo:

1. aggiornare le traduzioni interessate, oppure
2. impostarle su `__MISSING__:<new english>` — in questo modo il runtime fornisce l'inglese
   corretto (`src/i18n/request.ts::deepMergeFallback`, #7258) e la chiave viene accodata per
   la traduzione.

Se è cambiato il **significato** della stringa, è preferibile **rinominare la chiave**: una
nuova chiave non può ereditare una traduzione obsoleta. Questo è il modello usato da #8463.

```bash
npm run i18n:check-value-drift          # strict (ciò che esegue CI)
npm run i18n:check-value-drift:warn     # solo report
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Termina con 0 e `SKIP reason=base-unresolved` quando il catalogo di base non può essere letto
(clone superficiale senza il riferimento di base), replicando il comportamento di
`check-openapi-breaking`. Solo modalità release: una PR di funzionalità riscrive l'inglese e
si ferma lì; l'aggiornamento della release contrassegna le traduzioni rimaste indietro
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, stesso
`findStaleTranslations`).

### Job: `i18n`

Matrice completa di validazione i18n (un job per locale). L'intero job è a scopo informativo.

| Script                          | Convalida                               | Bloccante                                                           |
| ------------------------------- | --------------------------------------- | ------------------------------------------------------------------- |
| `validate_translation.py quick` | Completezza della traduzione per locale | **A scopo informativo** (`continue-on-error: true` sull'intero job) |

### Job: `pr-test-policy`

Viene eseguito solo sulle pull request.

| Script                 | Convalida                                                                                                                                            | Bloccante |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | Le PR che modificano codice di produzione in `src/`, `open-sse/`, `electron/` o `bin/` devono includere o aggiornare i test (Hard Rule #8)           | Sì        |
| `check:test-masking`   | I file di test modificati non riducono il conteggio netto delle asserzioni né aggiungono tautologie `assert.ok(true)`                                | Sì        |
| `check:pr-evidence`    | Il corpo della PR cita evidenze di test/VPS per la modifica (rende operativa la Hard Rule #18 cercando nel testo della PR — fragile, vedere Backlog) | Sì        |

### Job: `test-vitest`

Viene eseguito dopo `build`. Blocca il merge in caso di errore.

| Suite            | Convalida                                                    | Bloccante                                                                                                                      |
| ---------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | Server MCP (110 strumenti), autoCombo, cache — runner vitest | Sì                                                                                                                             |
| `test:vitest:ui` | Test dei componenti UI — runner vitest                       | **Bloccante** — gli errori preesistenti sono esplicitamente esclusi in `vitest.config.ts`; i nuovi errori fanno fallire il job |

### Job: `test-doc-pinned`

Viene eseguito su una pull request senza codice che modifichi documenti o cataloghi dei
messaggi (`code != 'true'` e `docs == 'true'` o `i18n == 'true'`). Blocca il merge in caso
di errore (condizione di ammissione `pr-without-code`, che rispecchia l'`if` del job).

Una PR di questo tipo ignora i job unit, Vitest e di integrazione, ma alcuni test leggono un
documento o un catalogo come file (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Fino al 2026-11-28 venivano eseguiti solo nel batch
omni-queue, dove una PR relativa alla documentazione che ne rompeva uno rendeva rosso
l'intero batch.

| Script                                        | Operazione                                                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Elenca i file di test tracciati che nominano un documento o catalogo modificato, oppure una directory che lo contiene                       |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Esegue quell'elenco con i comandi di `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` e `test:vitest:ui`, letti da `package.json` |

I file modificati vengono letti dal merge commit della pull request, confrontando il primo
genitore con il merge (`git diff --name-only --no-renames HEAD^1 HEAD`): ciò che la PR modifica
rispetto all'ultimo commit della base, con entrambi i percorsi di una ridenominazione. Il job
non nomina alcun SHA dell'evento e non esegue alcun fetch; fallisce se il checkout non è un
merge a due genitori.

Un test nomina un file tramite un literal di percorso, tramite un import (relativo oppure
attraverso gli alias `@/` e `@omniroute/open-sse/`) o tramite un template con interpolazione,
la cui directory statica viene conteggiata (`docs/i18n/${locale}/...` nomina `docs/i18n`).
Viene seguito un livello di helper: un modulo non di test sotto `tests/` o `scripts/` che
nomina il file modificato vincola ogni test che lo importa o ne nomina il percorso. La
selezione sceglie deliberatamente di eseguire un test in caso di dubbio. Un file che non
viene raccolto da nessuna suite di questo job (una specifica e2e, un test di un sottopacchetto)
viene elencato nel riepilogo del job e non viene eseguito.

Una selezione vuota termina il job prima di qualsiasi installazione. Con del codice nel diff, il job salta: i job unit, Vitest e di integrazione eseguono ogni test.

Ciò che la selezione non riesce ancora a vedere e che quindi viene ancora eseguito solo nel batch:

- un documento raggiunto attraverso due o più moduli helper (un helper di un helper);
- un documento letto da uno script avviato dal test senza indicare il percorso dello script come valore letterale, oppure da un modulo sotto `src/` o `open-sse/` importato dal test.

### Workflow notturni (pianificati, consultivi)

Questi vengono eseguiti secondo una pianificazione cron (e con `workflow_dispatch`), mai sulle PR. Sono tutti consultivi.

| Workflow               | Convalida                                                                                                                                                                | Bloccante      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| `nightly-property`     | test delle proprietà fast-check con un seed casuale + un numero elevato di esecuzioni                                                                                    | **Consultivo** |
| `nightly-resilience`   | controllo della crescita dell'heap, fault injection caotica, carico/soak con k6                                                                                          | **Consultivo** |
| `nightly-llm-security` | protezione contro le injection di promptfoo (modalità block) + probe di garak (saltate senza un secret del provider)                                                     | **Consultivo** |
| `nightly-schemathesis` | fuzzing del contratto OpenAPI (schemathesis) su un OmniRoute attivo usando `docs/openapi.yaml` — rileva violazioni della specifica / errori 500 non gestiti (Fase 8 B.4) | **Consultivo** |
| `nightly-mutation`     | punteggio dei test di mutazione Stryker sul lane unitario rapido — i mutanti sopravvissuti evidenziano assert deboli                                                     | **Consultivo** |
| `nightly-compat`       | matrice di compatibilità del motore Node tra gli intervalli `engines.node` supportati                                                                                    | **Consultivo** |

Le baseline delle prestazioni (heap, TTFB, tempo di build) vengono registrate, non usate come gate: vedere [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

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

#### Porta di parità con set di chiavi `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, lavoro `i18n-ui-coverage`). Confronta il set di chiavi foglia di ogni `src/i18n/messages/<locale>.json` con `en.json` e fallisce su qualsiasi foglia assente o aggiuntiva, indipendentemente da quando è stata aggiunta la chiave. I segnaposto `__MISSING__:` contano come presenti (il loro contenuto è affare di ratio gate). È il complemento assoluto delle due porte diff-based/percentage : `check-ui-keys-coverage` impone un floor dell'80% per locale (43 chiavi assenti su 13.000 ~ leggono ancora il 99,7%) e `check-new-key-coverage` giudica solo le chiavi che a PR aggiunge a `en.json`. Un batch locale viene generato dallo `en.json` del giorno in cui il suo ramo viene tagliato e traduce per giorni mentre la base continua ad aggiungere chiavi; il batch PR non aggiunge alcuna chiave, quindi entrambi i fratelli sono rimasti in silenzio quando il batch 1 (#13044) ha ottenuto 43 chiavi in meno in nove impostazioni locali e il batch 2 (#13660) 10 chiavi in meno in otto (2026-09-15). Correggi un rosso con `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; una foglia `extra` significa che la sorgente l'ha rilasciata — `sync-ui-keys` l'ha rilasciata (`--prune-extra`, l'impostazione predefinita). `--warn` riporta senza fallire. `--catalog=cli` esegue lo stesso confronto su `bin/cli/locales` (`npm run i18n:check-keys:cli`); entrambi i passaggi risiedono in job `i18n-ui-coverage`. Il controllo assoluto è solo in modalità di rilascio: una funzionalità PR vede `SKIP reason=pr-mode` e la correzione viene eseguita nell'aggiornamento del rilascio o in un'ondata di traduzione, mai in una funzionalità PR; uno PR che modifica i cataloghi locali ha invece ciascuno di essi giudicato rispetto alla base di unione (vedere "Due modalità" nel lavoro `i18n-ui-coverage`).

#### `check-new-key-coverage` — i18n a chiave nuova

Fratello di `check-ui-value-drift`. Quello cattura un valore inglese che era** riscritto** mentre le sue traduzioni furono lasciate indietro; questo cattura una chiave inglese che era** aggiunto** mentre alcune località non l'hanno mai ricevuto.

`check-ui-keys-coverage` non può vedere questa classe: applica una percentuale minima per locale e undici chiavi assenti su 13.000 ~ lasciano la copertura al 99,9%. Una percentuale per lingua non può esprimere "questa funzionalità è stata spedita non tradotta" — un'intera funzionalità può arrivare in una nuova lingua senza testo e non spostare mai il numero.

L'incidente che codifica: la Fase 3 dell'Orchestration Canvas ha tradotto le sue undici chiavi nelle 42 località esistenti all'epoca. Ore dopo, il batch in lingua UE (#13044) ha portato il repository in 51 versioni locali e i nove nuovi arrivati (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) non li hanno mai ricevuti. `deepMergeFallback` sostituisce l'inglese con una chiave assente, quindi la modalità di errore non è stata tradotta UI anziché vuota UI — reale e silenziosa per costruzione.

Come suo fratello lo è** consapevole delle differenze** , confrontando l'inglese alla base dell'unione con l'albero di lavoro, in modo che le lacune preesistenti rimangano congelate e il cancello non abbia bisogno di migrazione per essere attivato.

**Un indicatore `__MISSING__:<english>` non lo soddisfa (dal 17-09-2026).** In passato era il differimento documentato — il runtime torna all'inglese corretto — fino a quando otto funzionalità PRs il 16/09/2026 hanno aggiunto 61 chiavi e timbrato il marcatore in tutte le 65 lingue invece di tradurre: questo gate li ha accettati tutti, nulla ha bloccato PRs e il gate di blocco del rapporto di traduzione reale ha quindi fallito sul suggerimento di rilascio per tutti (pt-BR 3,2% > 2,5% + 0,5). Un marcatore viene ora giudicato come una traduzione assente. Modalità di rilascio solo dal 13-11-2026: una funzione PR vede `SKIP reason=pr-mode` e al rilascio PR (`BASE_REF=origin/main`) il gate giudica ogni tasto aggiunto dal ciclo. Risolto un problema rosso nell'aggiornamento del rilascio o in un'ondata di traduzione con `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` o in tutte le versioni locali in parallelo con `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, distaccato-safe, si rifiuta di avviarsi senza `OMNIROUTE_TRANSLATION_*` env). Una chiave che deve rimanere inglese (un nome product/engine/flag appuntato) appartiene a `scripts/i18n/untranslatable-keys.json`, mai dietro un marcatore. `vi` vieta definitivamente i marcatori (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — cancello di prova parcheggio

Un file nell'elenco `exclude` di `vitest.config.ts` è un test che non viene eseguito e sembra una copertura a chiunque legga l'albero. Sessantadue file accumulati dietro il commento `// #8618 — pre-existing failure; remove this exclusion when fixed`. Il problema #8618 è stato chiuso l'11-08-2026 mentre l'elenco tracciato è cresciuto da 45 a 62 voci, ciascuna delle quali eredita un commento che indica un problema morto. Quando l'elenco è stato finalmente misurato file per file (#13204),** 51 dei 62 sono passati contro l'albero attuale senza modificare la fonte** .

Il cancello richiede che ogni esclusione che si risolve in un file reale per (a) denominare un problema di tracciamento e (b) apparire in `config/quality/vitest-exclusions.json` con il suo stato misurato, quindi aggiungerne una è una differenza rivedibile in un file dedicato anziché un'altra riga in un array di 60 voci. Non riesegue deliberatamente i test esclusi — che costano ~ 10 minuti e appartengono a un lavoro periodico; i registri dell'inventario quando ciascuno è stato misurato l'ultima volta.
