# Router Backends & Embedded Services — architecture contract (ADR) (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Stato:** Accettato ·** Contesto:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Contrarre:** `domain/routing/routerBackends.ts` (il codice — del registro digitato termina con [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Questo ADR definisce il modo in cui i motori `ts` (nativo), `bifrost`, `cliproxy`, `9router` e compatibili con VibeProxy si relazionano tra loro, in modo che i contributori smettano di confondere due cose che sono architettonicamente distinte. Documenta il registro tipizzato introdotto dal lavoro di registro del router-backend come unica fonte di verità per quel modello.

## La distinzione fondamentale — due assi ortogonali

Il ruolo di un motore è descritto da **due assi indipendenti**, codificati insieme nel `RouterBackendDefinition` del registro:

1. **Ciclo di vita** (`RouterBackendLifecycle`) — _come viene eseguito il motore_:
   - `in-process` — viene eseguito all'interno del processo Node di OmniRoute (la pipeline TS nativa).
   - `supervised` — un processo figlio locale che OmniRoute installa/avvia/arresta/controlla tramite `ServiceSupervisor`, per poi utilizzarlo come connessione a un provider.
   - `external` — un endpoint HTTP al quale OmniRoute inoltra le richieste, ma che **non** gestisce (configurato tramite un URL di base definito in una variabile di ambiente).
   - `disabled` — registrato ma non selezionabile.
2. **Asse di selezione** (backend di routing del relay) — _se il relay inoltra le richieste al motore_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` in
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

L'errore da evitare è considerare «servizio incorporato» e «backend di routing» come un unico elenco. Non lo sono. Un motore `supervised` (9router/cliproxy) è una **connessione a un provider utilizzata dalla pipeline nativa**, non un backend alternativo a cui il relay inoltra le richieste. `bifrost` è l'opposto: un backend a cui il relay inoltra le richieste che, storicamente, era disponibile solo come `external`.

## Il registro — un'unica fonte di verità

Il contratto `domain/routing/routerBackends.ts` (il codice termina con [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) dichiara ogni motore una volta, con il relativo ciclo di vita, funzionalità, identità del servizio, porta predefinita, configurazione di integrità e supporto di telemetria. I consumatori cercano i motori tramite `getRouterBackend(id)`, `listRouterBackends()` e `listRouterBackendsByCapability(cap)` invece di utilizzare un involucro speciale per ciascun sidecar.

| Backend     | Ciclo vitale | Servizio (asse A) | Backend relè (asse B)        | Salute        | Porta predefinita |
| ----------- | ------------ | ----------------- | ---------------------------- | ------------- | ----------------- |
| `ts`        | `in-process` | —                 | `ts` (nativo)                | —             | —                 |
| `bifrost`   | `external`¹  | —¹                | `bifrost` / `auto`           | `/health`     | —                 |
| `cliproxy`  | `supervised` | `cliproxy`        | — (fornitore)                | `/v1/models`  | 8317              |
| `9router`   | `supervised` | `9router`         | — (fornitore)                | `/api/health` | 20130             |
| `vibeproxy` | `external`   | —                 | — (adattatore del fornitore) | `/v1/models`  | —                 |

¹ La promozione di Bifrost a servizio incorporato `supervised` (installable/startable da `/api/services/bifrost/`) è tracciata in [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; finché non si fonde, Bifrost è `external` -only (raggiungibile esclusivamente tramite `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) consente ai chiamanti di filtrare in base a ciò che un motore può effettivamente fare anziché codificare i rami per-id.

## Asse A — servizi embedded (lato processo supervisionato)

- **Registro dei processi vigilati:** `src/lib/services/bootstrap.ts` `SERVICES[]` (oggi: `9router`, `cliproxy`).
- **Proprietario del ciclo di vita:** `src/lib/services/ServiceSupervisor.ts` — `start()` genera il bambino, accede a `waitForHealthy()`, inserisce stdout/stderr in un ring buffer; `stop()` SIGTERM→SIGKILL; tutti serializzati sotto un lucchetto.
- **Unione statale** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, più uno `HealthState = healthy | unhealthy | unknown` ortogonale.
- **Perché un processo separato (non un processo SDK)?** L'isolamento del processo è ciò che rende install/start/stop/health/logs controllabile in modo indipendente per sidecar e consente l'applicazione della protezione dello spawn di loopback. La modellazione di un adattatore in-process è un lavoro futuro — il flag di capacità `native-hot-path` è il luogo in cui ciò verrebbe espresso.

### Contratto di percorso del ciclo di vita (`/api/services/<tool>/…`)

I codici di stato sono**state/verb/path-specific in base alla progettazione** — questo è il contratto, non l'incoerenza:

| Chiamata                        | Condizione                              | Stato                                |
| ------------------------------- | --------------------------------------- | ------------------------------------ |
| `POST .../start`                | servizio `not_installed`                | **409** (precondizione)              |
| `POST .../stop`                 | già fermato                             | **200** (idempotente no-op)          |
| `GET .../status`                | OK                                      | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                | fallimento della deposizione delle uova | **503** (transitorio)                |
| `GET .../status`, `.../stop`    | errore non rilevato                     | **500**                              |
| `GET /api/services/<x>/logs`    | strumento sconosciuto `<x>`             | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`     | manca `X-Reveal-Confirm: yes`           | **403** (solo router 9)              |
| **Qualunque** `/api/services/*` | il chiamante non loopback/private-LAN   | **403 LOCAL_ONLY**                   |

Tutti i corpi degli errori sono modellati da `createErrorResponse()` → `{ error: { message, type }, requestId }`, dove `type` è derivato dallo stato (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) ed è il discriminatore azionabile dalla macchina. I messaggi sono pre-sanificati (`sanitizeErrorMessage()`, Hard Rule #12).

**La guardia del loopback** è la fonte più comune di `403`: `/api/services/` è in `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) e `src/server/authz/policies/management.ts` rifiuta qualsiasi chiamante non-loopback/non-LAN privata** prima dell'autenticazione** , perché questi percorsi generano processi figli (regole rigide 15 e 17). Raggiungerli attraverso un tunnel pubblico è `403` per progettazione.

## Backend di instradamento relè dell'asse B — (lato spedizione)

Il percorso del proxy di inoltro `/api/v1/relay/chat/completions` seleziona un backend di invio. `/v1/chat/completions` e `/v1/messages` leggono la stessa impostazione tramite `src/shared/services/bifrost/bifrostRouting.ts` e mantengono alcune richieste sulla pipeline nativa: vedere [Endpoint Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Selezione** (`resolveRelayRoutingBackend`): un singolo env globale attiva/disattiva — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Se non impostato, `auto` quando Bifrost è configurato + abilitato, altrimenti `ts`.
- **Comportamento:**
  - `bifrost` (forzato): errore Bifrost → hard `502`, nessun fallback. Una richiesta che rimane nativa (un interruttore di redazione è attivo o la guardia dell'agente rifiuterebbe il client) viene servita dalla pipeline nativa.
  - `auto`: prova Bifrost, su failure/cooldown passa silenziosamente al nativo.
  - `ts` /post-fallback: la pipeline `open-sse` translator/executor nativa.
- **Raffreddare:** per-`baseUrl` cooldown per errore in `bifrostCooldown.ts`.

La selezione è** tutto o niente a livello di staffetta oggi** — non è previsto alcuno scambio di motori per provider o per richiesta su `release/v3.8.43`. Il gate per richiesta viene aggiunto dal lavoro sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), che consente `auto` di instradare solo i provider idonei al manifest attraverso Bifrost.

## Integrazione della dashboard

La dashboard dei servizi esegue il polling di `GET /api/services/<tool>/status` ogni 5 secondi tramite
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
restituendo `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Non esiste un provider condiviso del contesto di disponibilità:
ogni componente chiama l'hook per ciascuno strumento. In caso di `!res.ok`, attualmente l'hook mostra
un semplice `HTTP <status>`; associare il campo `error.type` a una spiegazione comprensibile
è un miglioramento dell'esperienza utente già pianificato, non una modifica del contratto.

## Conseguenze

- I nuovi motori vengono registrati una sola volta in `ROUTER_BACKENDS`; i consumer li acquisiscono tramite query
  sulle funzionalità senza nuovi rami specifici per ID.
- La domanda "È un servizio o un backend di routing?" trova risposta nel campo `lifecycle`, non
  nell'elenco in cui capita che compaia un ID.
- La supervisione di Bifrost (#5817) e la migrazione nativa del percorso critico (#5670) si basano su questo
  contratto condiviso, anziché gestire ogni sidecar come caso speciale.
