# Release Checklist (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Flusso di rilascio semplificato che sfrutta le competenze Claude Code per l'automazione.
>
> **Mantieni la queue/branch verde tra una release e l'altra:** vedere [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` family + `npm run check:release-green` + `/babysit` + ogni notte). Eseguendo questo periodicamente — e soprattutto** Prima** questa lista di controllo — fa sì che il rilascio PR inizi in verde.

## In breve

```bash
# 1. Incrementa la versione + genera il CHANGELOG (skill)
/version-bump-cc patch    # oppure minor/major

# 2. Esegui localmente il controllo di qualità
npm run check              # lint + test
npm run test:coverage      # controllo completo della copertura (60/60/60/60)

# 3. Esegui la build e lo smoke test
npm run build
npm run test:e2e           # facoltativo ma consigliato

# 4. Genera il rilascio (skill)
/generate-release-cc

# 5. Esegui il deployment (skill)
/deploy-vps-both-cc        # oppure akamai-cc / local-cc

# 6. Acquisisci le evidenze del rilascio (skill)
/capture-release-evidences-cc
```

## npm Trusted Publishing (impostazione predefinita dalla v3.8.51) — organizzato su richiesta, diretto come fallback

`npm-publish.yml` pubblica tramite** npm Pubblicazione attendibile (OIDC)** per impostazione predefinita: il lavoro `stage-npm` (ospitato da github) scambia il token id di GitHub con una credenziale npm di breve durata per quell'esecuzione — nessun token npm di lunga durata nei segreti del repository, nessun prompt 2FA, provenienza allegata. Questa è l'esclusione delle sanzioni npm ora che i token che saltano 2FA vengono ritirati; ripristina il flusso completamente automatico che il progetto aveva fino alla v3.8.48 mantenendo la garanzia WS1.3 (un token trapelato non può essere pubblicato da solo — non esiste alcun token).

**Configurazione una tantum (proprietario):** npmjs.com pacchetto → `omniroute` → Impostazioni → _Trusted Publisher_ → GitHub: proprietario `diegosouzapw`, repository `OmniRoute`, flusso di lavoro `npm-publish.yml` (ambiente: nessuno). Finché non esiste, il passaggio automatico fallisce con `ENEEDAUTH`: reinviare con `publish_mode=staged` (sotto) o `direct`.

**Obbligatorio prima di ogni tag:** invia `npm-publish.yml` con `dry_run=true` al commit finale. Costruisce, comprime, avvia e installa il tarball come fa la pubblicazione, senza pubblicare; il riepilogo della corsa registra SHA-256.

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Verde** significa che `publish` e ogni tappa `validate-npm-install` sono riuscite e i lavori di pubblicazione sono stati saltati.
- **Rosso** significa nessun tag: correggi il ramo di rilascio e prova la nuova testa.
- Prova di nuovo quando un file spedito è cambiato dopo la prova o quando è vecchio di più di 24 ore: `npm install` risolve gli intervalli di dipendenza nel giorno in cui viene eseguito.
- Il tag va su un commit di `main`. Esegui `git fetch origin main`. Se `git diff --name-only <rehearsed commit> origin/main` elenca un file fornito, prova anche `main` (`--ref main`).

### Pubblicazione graduale (su richiesta — `publish_mode=staged`)

Il flusso di lavoro npm-publish non pubblica più direttamente: avvia il tarball compresso (`check:pack-boot`) e quindi esegue `npm stage publish` — i byte esatti vengono parcheggiati nel registro,** non installabile** finché il proprietario non approva. Il cancello umano 2FA si è spostato su AFTER la prova, non prima.

**Flusso del proprietario dopo che il flusso di lavoro diventa verde:**

1. `npm stage list omniroute` — trova l'id della fase (stampato anche nel riepilogo del flusso di lavoro).
2. Verificare i byte organizzati (consigliato): `npm stage download <id>`, quindi installare il tarball scaricato in un prefisso temporaneo e avviarlo (`npm run check:pack-boot` automatizza lo stesso pacchetto → install → boot verdect in CI).
3. `npm stage approve <id>` — il prompt 2FA IS la pubblicazione. `npm stage reject <id>` scarta.
4. Rete post-pubblicazione: il verificatore post-pubblicazione (WS1.4 del piano v3.8.49) installa la versione pubblicata dal registro pubblico in un contenitore pulito e la avvia.

**Ripiego di emergenza:** `workflow_dispatch` con `publish_mode=direct` ripristina immediatamente `npm publish` legacy (da utilizzare solo se lo staging stesso si comporta in modo anomalo; registrare il motivo).

**Rafforzamento una tantum (proprietario, npmjs.com):** configurare l'editore attendibile per `omniroute` in modalità di sola fase in modo che un token di lunga durata trapelato non possa `npm publish` direttamente da qualsiasi luogo — CI possa solo eseguire fasi; solo le versioni 2FA del proprietario.

**Playbook dell'artefatto rotto (invariato):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` come riflesso predefinito (minuti, reversibile); `npm unpublish` solo all'interno della finestra 72h/no-dependents e mai come prima mossa. Docker: non riscrivere mai un tag di versione — Il rollback rimanda `latest` all'ultimo digest valido.

**Docker Hub `latest` (richiesto su ogni pubblicazione SemVer stabile):** il flusso di lavoro `docker-publish` deve essere taggato** Entrambi** `X.Y.Z` e, quando `should-promote-latest.sh` è d'accordo, questo è il SemVer stabile più alto, `:latest` con il** stesso digerito** . Dopo il lavoro: Hub `latest` digest equivale al nuovo SemVer digest e `last_updated` spostato. Non lasciare `:latest` su una build precedente mentre le note di rilascio parlano di correzioni che esistono solo su git. Componi le guide di avvio rapido usa `:latest`; GitOps dovrebbe continuare a bloccare `X.Y.Z`. Vedi [canali di rilascio Docker](../guides/DOCKER_GUIDE.md#release-channels) e #10317.

**Repository dell'organizzazione Docker Hub (`cheaperinference/omniroute`):** Docker Hub non può spostare un repository tra spazi dei nomi, quindi `diegosouzapw/omniroute` conserva la cronologia dei pull e ogni rilascio e il lavoro `mirror-org-dockerhub` di `docker-publish` copia ogni versione rilasciata (e `:latest` quando promossa) da `ghcr.io/cheaper-inference/omniroute` al repository dell'organizzazione. Ha bisogno dei segreti `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` ; senza di essi il lavoro rimane verde con un avviso "Docker Hub org mirror skipped" e gli altri registri pubblicano normalmente. Per pubblicare lì una versione rilasciata in un secondo momento, esegui** Azioni → Specchia l'immagine Docker nell'org Docker Hub → Esegui il flusso di lavoro** con `version=X.Y.Z` (e `promote_latest` per la versione stabile più alta): copia le immagini esistenti, senza ricostruirle. La panoramica dell'hub Docker di quel repository è impostata manualmente: lo API che la modifica rifiuta i token di accesso dell'organizzazione. Incolla il contenuto di `deploy/dockerhub/README.md`, lo stesso file che il flusso di lavoro di pubblicazione invia a `diegosouzapw/omniroute`.

Lo stesso flusso di lavoro copia anche ogni versione del pacchetto GHCR `ghcr.io/diegosouzapw/omniroute` legacy fino al 30/06/2027, quindi le installazioni ancora bloccate continuano ad aggiornarsi; il suo indice riporta la descrizione "spostato in `ghcr.io/cheaper-inference/omniroute`". Necessita del segreto `GHCR_LEGACY_TOKEN` (un classico token di accesso personale di `diegosouzapw` con `write:packages`); senza di esso il lavoro salta con un avviso "Legacy GHCR mirror skipped".

### Immagine candidata per una versione congelata

`docker-publish` salta i push su un ramo di rilascio una volta che smette di essere il ramo predefinito. Prima di taggare, esegui manualmente** Immagine candidata Docker** con `ref` impostato sul ramo di rilascio congelato o sul commit completo SHA. Il flusso di lavoro crea l'immagine, esegue il test del fumo sull'accesso e sulle chiavi di accesso e, per impostazione predefinita, mantiene l'immagine come artefatto eseguito per 3 giorni senza pubblicarla.

### DigitalOcean Immagine del mercato

Una volta che il flusso di lavoro raggiunge il ramo predefinito, il [flusso di lavoro delle immagini DigitalOcean Marketplace](../../.github/workflows/digitalocean-marketplace.yml) può seguire con successo** Pubblica su Docker Hub** correre per un tag stabile. La variabile del repository `DO_MARKETPLACE_AUTO` viene impostata per impostazione predefinita sull'invio manuale solo quando non è impostata o `off`. Utilizzare `build` per l'istantanea e il test del fumo HTTPS o `submit` per inviare anche l'istantanea testata per la revisione. Le esecuzioni automatiche ignorano le versioni con uno snapshot esistente.

Invia manualmente con la versione di rilascio da ricostruire. La `submit=false` predefinita costruisce e testa il fumo; Anche `submit=true` invia. Entrambi i trigger richiedono digest corrispondenti per il tag di rilascio e `cheaperinference/omniroute:latest`. Consulta il [kit di immagini](../../deploy/digitalocean/README.md) per le credenziali e la verifica dell'elenco.

## Corsia rapida per hotfix (etichetta `hotfix`)

Una PR con etichetta `hotfix` salta la pesante matrice CI (E2E a 9 shard, incremento progressivo della copertura,
quality-gate, quality-extended) e mantiene i controlli rapidi e ad alto valore informativo: build,
shard unitari, integrazione, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
e il test rapido di avvio del tarball (`check:pack-boot`). Obiettivo: ottenere il verde in ≤15 min anziché ~33 min.

**Criteri di accesso — tutti e quattro obbligatori (modellati sulle corsie di emergenza di Chromium/VS Code/Node):**

1. **Gravità**: la produzione è compromessa — un artefatto pubblicato va in crash all'avvio / una
   correzione di sicurezza / ogni utente della release è interessato. "Importante" non significa "compromesso".
2. **Autorità**: solo il proprietario del repository applica l'etichetta `hotfix`. L'etichetta È
   l'approvazione — non applicarla mai autonomamente a una PR di campagna.
3. **Prove**: il corpo della PR contiene un link alla precedente esecuzione completa con tutti i controlli superati (la suite che
   i job saltati convaliderebbero nuovamente), oltre al test specifico della correzione, prima fallito e poi superato.
4. **Ambito**: esclusivamente cherry-pick — la correzione minima, senza refactoring né modifiche accessorie.

La copertura e la superficie di incremento progressivo saltate vengono convalidate nuovamente dalla successiva esecuzione completa sul
branch di release (release sempre verde) — la corsia salta l'ATTESA, mai la convalida.
Le modifiche relative esclusivamente ai test (tutti i file sotto `tests/`, nessuno sotto `tests/e2e/`) saltano automaticamente la matrice
E2E, senza alcuna etichetta.

## Lista di controllo dettagliata

### Pre-release

- [ ] Tutti PRs destinati a questa versione vengono uniti in `release/vX.Y.0`
- [ ] Tutti gli elementi Linear/issue aperti per questa versione vengono chiusi o spostati al traguardo successivo
- [ ] CI verde sul ramo `release/vX.Y.0`
- [ ] Nessun indicatore `TODO(release)` nel codice: `grep -r "TODO(release)" src/ open-sse/`
- [ ] immagine di base Docker `runtime-os` aggiornata (attualmente `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Versione e registro modifiche

- [ ] Esegui `/version-bump-cc <patch|minor|major>` (abilità Claude Code )
  - Dossi `package.json`, `electron/package.json`
  - Rigenera `CHANGELOG.md` dai commit git dall'ultimo tag
  - Aggiorna i badge README.md
- [ ] Esamina manualmente CHANGELOG.md e pulisci i messaggi di commit, se necessario
- [ ] Assicurarsi che l'ultima sezione del semestre in `CHANGELOG.md` sia uguale alla versione `package.json`
- [ ] Mantieni `## [Unreleased]` come prima sezione del registro delle modifiche per i prossimi lavori
- [ ] L'aggiornamento `docs/openapi.yaml` → `info.version` deve essere uguale alla versione `package.json`

### Qualità del codice

- [ ] errori `npm run lint` — 0 (gli avvisi sono preesistenti)
- [ ] `npm run typecheck:core` — pulito
- [ ] `npm run typecheck:noimplicit:core` — pulito (severo)
- [ ] `npm run check:cycles:ratchet` — all'interno del soffitto `metrics.cycles` congelato ( `check:cycles` nudo esce 1 su qualsiasi ciclo, #15281)
- [ ] `npm run check:any-budget:t11` — nel rispetto del budget
- [ ] `npm run check:route-validation:t06` — pulito
- [ ] `npm run check:node-runtime` — supportato runtime floor met (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; allineato con `package.json` `engines`)

### Test

- [ ] passaggio `npm run test:unit` —
- [ ] passaggio `npm run test:vitest` — (server MCP, autoCombo, cache)
- [ ] `npm run test:coverage` — cancello 60/60/60/60 soddisfatto (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (se cambia tocca DB /handlers)
- [ ] `npm run test:combo:matrix` — pass (matrice della strategia combinata: dimostra in modo deterministico tutte le 22 decisioni di selezione delle strategie di routing pubbliche; esegui quando si tocca il routing combinato, la risoluzione della strategia o la logica di fallback)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (fumo reale a monte con gate; genera un'istantanea DB di sola lettura da VPS `root@192.168.0.15`; colpisce fornitori reali, costa crediti; non viene mai eseguito in CI; salta in modo pulito senza il gate)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS live smoke: 7 scenari HTTP contro il server `.15` live tramite il semplice nodo ESM; richiede `ssh root@192.168.0.15`; creates/deletes solo combo `__live_test__*` ; colpisce fornitori reali; non viene mai eseguito in CI)
- [ ] passaggio `npm run test:e2e` — (modifiche UI )
- [ ] passaggio `npm run test:protocols:e2e` — (modifiche MCP/A2A )
- [ ] passaggio `npm run test:ecosystem` —

### Ganci (convalidati Husky)

Gli hook Husky risiedono in `.husky/` e vengono eseguiti automaticamente sulle operazioni git.

- **impegno preliminare:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **pre-spinta:** cancelli deterministici veloci — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (attivato il 13-06-2026). Esclude intenzionalmente `test:unit` (lento; coperto dal lavoro CI `test-unit` ).
  - Esegui `npm run test:unit` manualmente prima di premere i rami di rilascio.

Se un hook fallisce: risolvi il problema di fondo, non aggirarlo con `--no-verify`.

### Impegni convenzionali

Tutti i commit legati al rilascio devono seguire il formato `type(scope): subject`.

**Tipi validi:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Ambiti validi:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`

Modifiche importanti: aggiungi il piè di pagina `BREAKING CHANGE:` o `!` dopo l'ambito (ad esempio `feat(api)!: drop /v0`).

### Documentazione

- [ ] Pass `npm run check:docs-sync` (esecuzione automatica tramite pre-commit)
- [ ] `npm run check:docs-all` passa. Il suo avviso `check:deprecated-versions` segnala le versioni esplicitamente attribuite a OmniRoute (3.6.xe precedenti) e ignora le date.
- [ ] `npm run check:env-doc-sync` esce 0 codice — ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` il contratto env è intatto
- [ ] `npm run check:doc-links` esce 0 — nessun riferimento di ribasso interno interrotto dopo la ristrutturazione
- [ ] `docs/architecture/ARCHITECTURE.md` recensito per storage/runtime drift
- [ ] `docs/guides/TROUBLESHOOTING.md` rivisto per env var e deriva operativa
- [ ] Se `.env.example` è cambiato: `docs/reference/ENVIRONMENT.md` aggiornato
- [ ] Se la nuova funzionalità ha uno UI: `docs/guides/USER_GUIDE.md` lo menziona
- [ ] Se la nuova funzionalità ha API: `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` aggiornato
- [ ] Se la nuova funzionalità è un modulo: esiste `docs/<MODULE>.md` dedicato
- [ ] In caso di modifica sostanziale: `docs/guides/TROUBLESHOOTING.md` ha una nota di migrazione

### i18n

- [ ] `npm run i18n:check` esce da 0 — stato di traduzione (`.i18n-state.json`) in sincronia con i documenti di origine (nessuna fonte derivata in modalità rigorosa; l'avviso in modalità di avviso è accettabile per i ritocchi dei documenti dell'ultimo minuto, ma dovrebbe essere 0 prima dell'etichettatura)
- [ ] `npm run i18n:check-ui-coverage` esce da 0 — ogni locale UI pari o superiore al livello di copertura dell'80%.
- [ ] `npm run i18n:sync-ui:dry` segnala 0 chiavi mancanti in tutte le 66 impostazioni locali di destinazione (tutte le impostazioni locali tranne l'origine `en` )
- [ ] Se i documenti di origine in inglese sono cambiati, esegui `npm run i18n:run` (richiede `OMNIROUTE_TRANSLATION_API_KEY` in `.env`) prima di taggare
- [ ] I contributi di traduzione possono essere rinviati alla prossima versione se minori (traccia in CHANGELOG)

### Migrazioni dei database

- [ ] Se `src/lib/db/migrations/` ha nuovi file:
  - [ ] Ogni migrazione è idempotente (`CREATE TABLE IF NOT EXISTS`, ecc.)
  - [ ] Migrazioni racchiuse in transazioni
  - [ ] Numerato correttamente (senza spazi vuoti in sequenza)
- [ ] Test su una nuova installazione: elimina `~/.omniroute/omniroute.db` ed esegui `npm run dev`
- [ ] Test sull'installazione esistente: backup DB, esecuzione della migrazione, verifica dello schema
- [ ] I file WAL (`-wal`, `-shm`) vengono gestiti correttamente se la migrazione riscrive le tabelle

### Catalogo dei fornitori (convalidato da Zod)

- [ ] schema `src/shared/constants/providers.ts` Zod valido al momento del caricamento
  - [ ] Tutti i fornitori hanno campi obbligatori (`id`, `label`, `kind`, ecc.)
  - [ ] `freeNote` prevedeva nuovi fornitori gratuiti
  - [ ] I fornitori OAuth hanno `oauthConfig` registrato in `src/lib/oauth/constants/oauth.ts`
- [ ] Se viene aggiunto un nuovo provider: esecutore corrispondente in `open-sse/executors/`
- [ ] Se formato non OpenAI: traduttore in `open-sse/translator/`
- [ ] Modelli registrati in `open-sse/config/providerRegistry.ts`
- [ ] I test unitari in `tests/unit/` coprono la classificazione e il routing dei provider

### Desktop (Electron)

Se `electron/` è cambiato:

- [ ] `npm run electron:smoke:packaged` passa
- [ ] Build testate per almeno uno tra `:win`, `:mac`, `:linux`
- [ ] I certificati di firma del codice non sono scaduti (se firmati)
- [ ] La versione `electron/package.json` corrisponde alla radice `package.json`
- [ ] Puntatore del canale di aggiornamento automatico aggiornato se rilasciato su `stable`

### Costruisci layout

Il repository utilizza tre directory di output distinte — non mescolarle mai:

| Direttorio | Scopo                                                        | Tracciato?       |
| ---------- | ------------------------------------------------------------ | ---------------- |
| `src/`     | Origine dell'applicazione (TypeScript / TSX)                 | SÌ               |
| `.build/`  | Costruisci intermedi — `next build` output (`distDir`)       | No (gitignorato) |
| `dist/`    | Pacchetto npm spedibile — assemblato da `assembleStandalone` | No (gitignorato) |

> **Nota per l'operatore:** la directory delle immagini VPS remota rimane `/usr/lib/node_modules/omniroute/app/`. Solo il** nel repository** l'output della build è stato spostato (`app/` → `dist/`). Le competenze di distribuzione sincronizzano i contenuti `dist/` nella directory `app/` remota — senza che siano necessarie modifiche al percorso VPS.

**Flusso di creazione singola:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Esegui NOT `npm run build` seguito da uno `npm run build:cli` separato per distribuire — usa `npm run build:release` che esegue una ricostruzione pulita + sentinel in un comando.

### Convalida degli artefatti

- [ ] `npm run build:release` riesce e `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` pulire — senza `app.__qa_backup`, `scripts/scratch`, `package-lock.json` o altri residui locali
- [ ] `dist/server.js` esiste dopo la compilazione
- [ ] Smoke locale opzionale in fase di runtime del pacchetto: `npm run dev:candidate -- validate` dopo che `npm run dev:candidate -- build` avvia il tarball compresso su un `DATA_DIR` isolato e controlla `/api/health` + `/v1/models` (vedi [Contributo Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Etichettatura e rilascio

- [ ] Prima di unire la versione PR: ogni gamba di** Convalida dell'installazione di Docker** è riuscito in testa. La chiusura di uno PR annulla le esecuzioni ancora in coda o in corso
- [ ] Prima del tag: la prova `npm-publish.yml` (`dry_run=true`) è verde per il commit da taggare ( [dettagli](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Nella testa del rilascio PR, i lavori `Lint`, `Build` e `Unit Tests` sono terminati come `success`. `Gate / CI` passa anche quando sono stati saltati
- [ ] Dopo l'unione, esegui `git fetch origin main` e confronta i file: `git diff --name-only <release PR head> origin/main`. Nessun output significa che `main` ha gli stessi file di PR. Prima del tag, attendi l'esecuzione di ogni job di `main`, perché alcuni vengono eseguiti solo lì, come `Ecosystem E2E` e `Electron Package Smoke`. Le eccezioni sono `Unit Tests`, che ha già trasmesso PR, e i lavori che ne hanno bisogno: `Coverage`, `SonarQube`, `Gate / CI` e `CI Dashboard`. Leggili quando la corsa finisce. Un lavoro rosso ferma il tag finché qualcuno non lo legge. Qualsiasi output significa attendere l'intera corsa. In ogni caso, le prove npm e le installazioni Docker di cui sopra rimangono obbligatorie
- [ ] Esegui `/generate-release-cc` (abilità Claude Code ):
  - Crea il tag `vX.Y.Z`
  - Spinge tag e ramo
  - Apre la versione GitHub con il corpo del log delle modifiche
  - Allega i programmi di installazione Electron (se creati)

Le statistiche di rilascio provengono dallo `CHANGELOG.md` del tag, quindi controlla i totali prima di taggare. Un organismo redatto prima dell'ultima riconciliazione può avere altri conteggi. Rendering di entrambi i file insieme** dopo aver taggato** e si interrompe se il rendering fallisce. Il registro completo può superare il limite del corpo di 125.000 caratteri di GitHub, quindi viene inserito nell'allegato e il corpo conserva la bozza curata con le statistiche contrassegnate.

- [ ] Oppure manualmente:

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Il terzo argomento è la bozza curata di Markdown: note di aggiornamento, punti salienti e crediti. Senza di esso, il corpo ha solo le statistiche contrassegnate e un puntatore all'allegato.

Utilizzare una nuova directory di output. La bozza deve includere una sezione `Release by the numbers` con entrambe le righe del contributore. Se è presente la sua etichetta `Entries by type` adiacente, deve essere seguita dalla sua tabella. Il renderer sostituisce le tabelle generate con la versione taggata e mantiene le evidenziazioni circostanti; non legge mai il registro delle modifiche dell'albero di lavoro né ricalcola i totali dei contributori. Ispeziona il corpo e la risorsa sottoposti a rendering prima di pubblicare o aggiornare una versione GitHub. Non pubblicare la bozza precedente.

### Distribuire

Le competenze di distribuzione utilizzano il flusso rsync leggero — no `npm pack`, no `npm i -g`:

- [ ] Utilizza l'abilità di distribuzione che corrisponde al target:
  - `/deploy-vps-local-cc` — locale VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — entrambi
- [ ] Prima della distribuzione, conferma `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] La build deve essere eseguita dove `node_modules` è reale (checkout principale o `npm ci`'d worktree — NOT un worktree con collegamento simbolico)
- [ ] Istanza distribuita del test del fumo:
  - Apri `/dashboard/health` → controlla che la stringa della versione corrisponda alla versione
  - Esegui una richiesta `/v1/chat/completions` contro un provider noto
  - Verificare `/api/monitoring/health` restituisca gli interruttori automatici `CLOSED`
  - Conferma la risposta dei trasporti MCP (`/mcp` HTTP, `/mcp-sse` SSE)

### Post-rilascio

- [ ] Prima di aprire PR che riporta `main` nel ramo di rilascio successivo, eseguire la regola del catalogo che PR dovrà affrontare. Eseguilo sul ramo di PR(sul ramo di rilascio stampa `SKIP`), con `BASE_SHA` impostato sulla punta del ramo di rilascio: `node scripts/i18n/check-key-completeness.mjs --mode=pr`, poi di nuovo con `--catalog=cli`. Apri lo PR pronto per la revisione, non come bozza
- [ ] Esegui `/capture-release-evidences-cc` (abilità Claude Code )
  - Cattura WebP screenshots/recordings di nuove funzionalità
  - Si allega alle note sulla versione/al post del blog
- [ ] Aggiornamento GitHub Discussions / Discord con annuncio di rilascio
- [ ] Pietra miliare aperta per la prossima versione
- [ ] Se critico: aggiungi la discussione o pubblica in `news.json` per il banner in-app

### Cancello di lancio pubblico del radar

L'annuncio Radar è intenzionalmente impegnato con `active: false`. L'attivazione è una modifica separata dopo che è stato evidenziato ogni elemento seguente:

- [ ] Tutti i radar PRs in pila vengono uniti e il suggerimento di rilascio CI è verde
- [ ] Distribuisci e conferma che le schermate radar sono visibili per impostazione predefinita e che la sincronizzazione dei feed rimane inattiva fino all'attivazione
- [ ] Fuma `GET /planos`, `/termos`, `/privacidade` e `/reembolso` sull'host Radar denominato
- [ ] Operatore discografico identity/contact/address e revisione legale approvata dal proprietario nel servizio privato
- [ ] Esercita Stripe Checkout e il webhook firmato solo in modalità test
- [ ] Esercita un invio di e-mail transazionali crittografate con la sender/domain approvata
- [ ] Dimostra il ripristino del backup e un'esecuzione di ricerca supervisionata e con un budget limitato
- [ ] Approvare la politica di revisione BRL/PIX prima di accettare prove di donazione
- [ ] Abilita il Checkout pubblico solo dopo i cancelli precedenti, poi attiva il nuovo `news.json` ID
- [ ] Verifica che il banner Home utilizzi la copia localizzata e che un nuovo ID ricompaia dopo che uno ID precedente è stato ignorato

## Smoke test dei servizi incorporati (v3.8.4+)

Prima di distribuire qualsiasi release che includa modifiche ai servizi incorporati, verificare quanto segue:

### Avvio con DB nuovo (rileva collisioni tra migrazioni — aggiunto dopo l'hotfix v3.8.4)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — attendere 10 s per l'avvio
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` restituisce `"9router"` (NON 404, NON 500). Conferma che la migrazione `071_services.sql` sia stata applicata e che la riga sia stata inserita.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` restituisce 3 righe.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` restituisce 2 righe (conferma che `070_webhooks_kind_metadata.sql` sia stata applicata).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` viene completato correttamente — impedisce collisioni future.

### 9Router

- [ ] `POST /api/services/9router/install` restituisce 200 con `installedVersion` in meno di 2 min
- [ ] `POST /api/services/9router/start` restituisce 200 e `state: "running"` in meno di 30 s
- [ ] `GET /api/services/9router/status` riporta `health: "healthy"`
- [ ] `POST /v1/chat/completions` con `"model": "9router/auto/..."` restituisce 200 (instradamento end-to-end tramite 9Router)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` mostra l'interfaccia nativa di 9Router all'interno del proxy (nessun iframe diretto a `127.0.0.1:port`)
- [ ] `POST /api/services/9router/rotate-key` restituisce `{ keyRotated: true }` e il servizio si riavvia correttamente
- [ ] `POST /api/services/9router/stop` restituisce 200 e `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` restituisce uno stream SSE con un evento `snapshot` contenente le righe recenti
- [ ] L'installazione in un ambiente senza `npm` nel PATH restituisce 500 con un messaggio di errore comprensibile (senza stack trace)

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` restituisce 200 in meno di 2 min
- [ ] `POST /api/services/cliproxy/start` restituisce 200 e `state: "running"` in meno di 30 s
- [ ] `GET /api/services/cliproxy/status` riporta `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` restituisce 200 e `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` restituisce uno stream SSE

### Regressione della sicurezza

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` restituisce `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` restituisce `403 LOCAL_ONLY`
- [ ] Le risposte di errore provenienti da `/api/services/*` non contengono `err.stack` né percorsi assoluti dei file

## v3.8.0 + controlli

Prima di spedire qualsiasi versione v3.8.x, verificare questi elementi aggiuntivi:

- [ ] `omniroute --tray` si avvia su macOS (systray2 installato in `~/.omniroute/runtime/`)
- [ ] `omniroute --tray` si avvia su Linux (richiede DISPLAY; errore normale se non impostato)
- [ ] `omniroute --tray` si avvia su Windows (PowerShell NotifyIcon, nessun file binario aggiuntivo)
- [ ] `omniroute config tray enable` crea una voce di avvio automatico; disabilita lo rimuove
- [ ] `npm install -g omniroute@<this-version>` esegue la postinstallazione senza un'uscita irreversibile
- [ ] Il percorso di aggiornamento mantiene le dipendenze facoltative: `omniroute update --apply` e l'aggiornamento automatico eseguono `npm install -g … --include=optional` in modo che `optionalDependencies` (better-sqlite3, keytar e lo stack llmlingua SLM : `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) sopravvivano a un aggiornamento. Il livello ultra `modelPath` SLM necessita anche del modello tinybert, scaricato automaticamente su `${DATA_DIR}/models/llmlingua` al primo utilizzo. Postinstall (`scripts/build/colocateOptionals.mjs`) quindi co-localizza la chiusura opzionale SLM in `dist/node_modules` in modo che il lavoratore risolva un'istanza SINGLE `@huggingface/transformers` ^4.3.2 — la traccia autonoma raggruppa solo i trasformatori, non gli opzionali importati dinamicamente, quindi senza questo il lavoratore caricherebbe llmlingua-2 sui trasformatori di root e il livello SLM si aprirebbe silenziosamente con errore.
- [ ] `omniroute status` funziona senza `.env` (percorso token CLI, solo loopback)
- [ ] `curl http://localhost:20128/api/shutdown` restituisce 401 (percorso sempre protetto)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` restituisce 401 (loopback guard)
- [ ] Il runtime SQLite si risolve in `bundled` alla prima esecuzione (binario in bundle valido per la piattaforma)
- [ ] Il runtime SQLite ritorna a `runtime` quando `node_modules/better-sqlite3` viene eliminato
- [ ] Il filtro Smart MCP comprime l'output `playwright-mcp browser_snapshot` reale (riduzione ≥ del 50%)
- [ ] Tutti i 10 file `skills/omniroute*/SKILL.md` sono recuperabili pubblicamente tramite GitHub URL raw
- [ ] La procedura guidata di onboarding mostra il passaggio del tour del livello "Come funziona" durante la nuova configurazione
- [ ] Il widget di copertura del livello della dashboard principale mostra i conteggi configured/active

---

## 3.9.0 LTS cut (provato in 3.8.58)

Dopo la v3.8.59 la versione successiva è la 3.9.0 e la sua punta diventa due rami di lunga durata: `stable/v3` (la linea LTS v3, npm `latest`) e `develop` (v4, portato a 4.0.0, npm `nightly`). Il modello branch/channel, la porta forward e le etichette sono in [RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) ; il piano è nello [ROADMAP](../../ROADMAP.md) (Fase 3). Il taglio viene eseguito una volta; 3.8.58 lo prova dall'inizio alla fine su un bivio e 3.8.59 si chiude con la [checklist GO/NO-GO](./LTS_GO_NO_GO.md).

### Test di prova (sola lettura, sicuro in qualsiasi momento)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` non esegue nulla: legge git e `gh` e stampa l'intera sequenza precondizioni — (il sorgente si risolve, il repository sorgente ha la cronologia completa — un clone superficiale non può inviare `stable/v3`, il lato ricevente rifiuta il pacchetto al primo genitore innestato, quindi tagliato da un clone completo o `git fetch --unshallow origin` esiste il primo tag precedente —, `package.json` è la versione di destinazione, un problema `release-freeze` è aperto, nessun problema `Release branch not green` aperto su un ramo di rilascio esistente — un ramo che non esiste segnala `?` sconosciuto, mai verde — omni-queue ottiene il rilascio PRs (G11: `config/merge-queue/config.json` valido, il suo `bases` gestisce il ramo di rilascio, `mode` `live`, la sua etichetta esiste), il set di regole `release/*` blocca ancora l'eliminazione e il push forzato e `stable/v3` e `develop` non esistono ancora), i due passaggi del ramo, che si attivano nel flusso di lavoro dormiente e le condizioni `if:` diventano vere (e che rimangono bloccate da una variabile del repository o bloccate al repository canonico), i tag dist previsti (`latest` → 3.9.0, `next` e `nightly` vuoti) e il rollback. Esci `0` = `RESULT: READY`, `1` = una precondizione di blocco non riuscita (`✗`), `2` = errore di utilizzo. `--advisory <id,...>` declassa un controllo a un avviso (`!`) senza nasconderlo.

Eseguire l'esecuzione di prova del taglio reale mentre il congelamento della versione 3.9.0 è ancora aperto — i rami vengono creati dopo il tag e prima che la Fase 12c sollevi il congelamento.

### 3.8.58 prova generale (solo fork)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Il bump commit di sviluppo è creato con git plumbing (nessun albero di lavoro viene toccato) e esegue il bump degli stessi cinque file di un commit con apertura ciclica: `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` e `docs/openapi.yaml`. La sezione `[4.0.0]` CHANGELOG e i suoi mirror i18n vengono aperti successivamente su `develop`, prima del suo primo PR. Lo script non cambia mai npm dist-tags — prova quelli su un pacchetto temporaneo.

### artefatto di anteprima PR (crea una volta, promuovi gli stessi byte)

`.github/workflows/preview-artifact.yml` crea un tarball di produzione da una testa PR e convalida quella build esatta (#8084 slice (a)). Solo PRs nello stesso repository; non viene pubblicato nulla.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

L'esecuzione esegue `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, impacchetta il tarball, esegue `npm run check:pack-boot` (falsi segreti, directory dati effimera), reimpacchetta e fallisce a meno che il digest non sia identico, quindi registra `artifact-identity.json` (head SHA, base SHA, lockfile hash, platform, arch, node ABI, bundler, build policy — `scripts/release/artifact-identity.mjs`) e attesta il tarball in un file separato lavoro. Promuovere un'anteprima significa installare quel tarball: non ricostruire mai dal sorgente.

### Il taglio (3.9.0, dopo GO)

1. GO registrato in [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` stampa `RESULT: READY`.
3. Crea manualmente i rami su `origin` con i comandi il dry-run stampa — lo script si rifiuta di eseguire il push su `origin`. Per riutilizzare un commit di sviluppo revisionato, esegui prima la prova `--execute` sul suggerimento 3.9.0 contro il tuo fork; stampa entrambi SHAs e gli stessi commit possono essere inviati:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Proteggi `stable/v3` e `develop` (coda di unione + delle regole) prima che arrivi il primo PR.
5. I flussi di lavoro dormienti si attivano in base all'esistenza del ramo: `forward-port.yml` (push to `stable/v3`), `validate-stable-pr.yml` (PRs to `stable/v3`) e `nightly-v4-build.yml` (builds `develop`). Prima del go-live, imposta il segreto del repository `secrets.FORWARD_PORT_TOKEN` (in modo che CI venga eseguito sulla porta forward PRs); la pubblicazione notturna rimane disattivata finché il proprietario non imposta la variabile del repository `vars.NIGHTLY_PUBLISH` su `true` e npm Trusted Publishing accetta `nightly-v4-build.yml`. La risoluzione del canale è `scripts/release/dist-tag.mjs`, lo stesso risolutore utilizzato `npm-publish.yml`.
6. Verifica i canali: `npm view omniroute dist-tags --json` mostra `latest` = 3.9.0 e no `next` / `nightly` fino alla pubblicazione della v4.
7. Rollback, se necessario: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` e `npm dist-tag add omniroute@3.8.59 latest`.

---

## Rollback

Se una release presenta un problema critico:

1. `gh release edit vX.Y.Z --prerelease` (la contrassegna come non più recente)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (solo se non è ancora stata adottata dagli utenti)
3. Oppure: hotfix su `release/vX.Y.0` → release di patch `vX.Y.(Z+1)`
4. Comunicare immediatamente su GitHub Discussions e Discord

## Regole inderogabili

- Non eseguire mai commit direttamente su `main`
- Non usare mai `git push --force` su `main` o sui branch `release/*`
- Non ignorare mai gli hook di Husky (`--no-verify`)
- Non eseguire mai commit di segreti, credenziali o file `.env`
- La copertura deve rimanere ≥60/60/60/60 (istruzioni/righe/funzioni/rami)
- Includere o aggiornare sempre i test quando si modifica il codice di produzione in `src/`, `open-sse/`, `electron/` o `bin/`

## Controllo automatico della sincronizzazione

Eseguire localmente il controllo della sincronizzazione della documentazione prima di aprire una PR:

```bash
npm run check:docs-sync
```

Anche la CI esegue questo controllo in `.github/workflows/ci.yml` (job di lint).
