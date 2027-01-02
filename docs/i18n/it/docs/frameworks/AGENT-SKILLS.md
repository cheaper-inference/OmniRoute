# OmniRoute Agent Skills Catalog (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Fonte di verità:** `src/lib/agentSkills/` (catalogo, generatore, parser) + directory `skills/` (file SKILL.md)

Gli Agent Skills sono file SKILL.md strutturati che insegnano ad agenti esterni, client MCP e orchestratori A2A come utilizzare l'API REST e la CLI di OmniRoute. A differenza degli [Omni Skills](./SKILLS.md) (definizioni di strumenti LLM eseguite all'interno di OmniRoute), gli Agent Skills sono un _catalogo di documentazione_ — markdown statico che può essere fornito direttamente al contesto dell'agente.

---

## Panoramica

Il catalogo contiene **45 competenze degli agenti** (23 API REST + 21 CLI + 1 flusso di lavoro di configurazione). Ogni competenza include:

- Un **ID canonico** (`omni-auth`, `cli-serve`, ecc.)
- Un file **SKILL.md** in `skills/{id}/SKILL.md` con frontmatter YAML (`name`, `description`) + corpo markdown dettagliato
- **Endpoint REST** (competenze API) o **sottocomandi CLI** (competenze CLI) derivati dalla specifica OpenAPI e dal registro CLI
- Un **URL raw di GitHub** per il recupero in tempo reale: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

## Architettura

```
src/shared/constants/agentSkills.ts    — Elenco curato di 45 voci (nome/descrizione/categoria/area/icona)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() scrive SKILL.md in skills/{id}/
  openapiParser.ts                     — estrae gli endpoint REST da docs/openapi.yaml
  cliRegistryParser.ts                 — estrae i sottocomandi CLI da bin/cli-registry.ts
  schemas.ts                           — Schemi Zod: AgentSkillSchema, SkillCoverageSchema, ecc.
  types.ts                             — Interfacce TypeScript: AgentSkill, SkillCoverage, ecc.

skills/{id}/SKILL.md                   — File markdown generati + curati (45 in totale)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (autenticazione richiesta)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 strumenti MCP (elenco, recupero, copertura)
src/lib/a2a/skills/listCapabilities.ts        — Skill A2A: list-capabilities
```

---

## Formato SKILL.md

```markdown
---
name: omni-providers
description: "Gestisci le connessioni ai provider: aggiungi, verifica, ruota e rimuovi le credenziali."
---

<!-- generato da src/lib/agentSkills/generator.ts; le modifiche manuali verranno sovrascritte -->

## Panoramica

...

## Autenticazione

...

## Endpoint

...

<!-- skill:custom-start -->

## Sezione personalizzata (mantenuta durante la rigenerazione)

...

<!-- skill:custom-end -->
```

Durante la rigenerazione, il generatore mantiene il contenuto compreso tra `<!-- skill:custom-start -->` e `<!-- skill:custom-end -->`. Dieci skill dispongono di blocchi personalizzati curati:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Scoperta

| Punto finale                 | Metodo | Descrizione                                                                  | Aut      |
| :--------------------------- | :----- | :--------------------------------------------------------------------------- | :------- |
| `/api/agent-skills`          | GET    | Catalogo degli elenchi ( `?category=api\|cli\|config&area=<area>` opzionale) | gestione |
| `/api/agent-skills/{id}`     | GET    | Ottieni metadati di singole competenze                                       | gestione |
| `/api/agent-skills/{id}/raw` | GET    | Recupera SKILL.md come `text/markdown`                                       | gestione |
| `/api/agent-skills/coverage` | GET    | Statistiche di copertura (quanti file SKILL.md esistono)                     | gestione |
| `/api/agent-skills/generate` | POST   | Generatore di trigger (dryRun/prune/onlyIds)                                 | gestione |

Quando l'accesso alla dashboard è disattivato, i quattro percorsi GET sono aperti e `generate` richiede ancora l'autenticazione. Quando l'accesso è attivo, aggiungi `-H "Authorization: Bearer YOUR_KEY"` agli esempi `GET /api/agent-skills` in questa guida, con una chiave API che abbia l'ambito `manage`. L'esempio GitHub non ha bisogno di chiavi. Invia la chiave a un'altra macchina solo tramite HTTPS.

Esempio — elenca tutte le abilità API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Esempio — recupera un singolo SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Individuazione MCP

Tre strumenti MCP sono registrati nell'ambito `read:catalog`:

| Strumento                         | Descrizione                                              |
| :-------------------------------- | :------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Elenca le skill (filtri `category` / `area` facoltativi) |
| `omniroute_agent_skills_get`      | Ottiene i metadati + SKILL.md di una skill tramite `id`  |
| `omniroute_agent_skills_coverage` | Statistiche di copertura (API/CLI presenti/totali)       |

Consultare [MCP-SERVER.md](./MCP-SERVER.md) per la configurazione degli ambiti e l'autenticazione.

---

## Individuazione A2A

La skill A2A `list-capabilities` restituisce il catalogo completo di 45 skill come artefatto sotto forma di tabella markdown. Gli orchestratori esterni possono richiamarla tramite:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "Elenca tutte le funzionalità" }]
  }
}
```

Consultare [A2A-SERVER.md](./A2A-SERVER.md) per i dettagli del protocollo.

---

## Catalogo — 45 Abilità IDs

### Abilità API (23)

| ID                     | Zona                   | Punto di ingresso                             |
| :--------------------- | :--------------------- | :-------------------------------------------- |
| `omni-auth`            | aut                    | Gestione della sessione di autenticazione +   |
| `omni-providers`       | fornitori              | Gestione della connessione del fornitore      |
| `omni-models`          | modelli                | Catalogo dei modelli e funzionalità           |
| `omni-combos-routing`  | routing combinato      | Strategie di routing combinato                |
| `omni-api-keys`        | chiavi API             | API gestione delle chiavi                     |
| `omni-usage-logs`      | log di utilizzo        | Registri di utilizzo e costi                  |
| `omni-budget`          | bilancio               | Guardie del bilancio                          |
| `omni-settings`        | impostazioni           | Impostazioni globali                          |
| `omni-proxies`         | proxy                  | Gestione del pool di proxy                    |
| `omni-cache`           | cache                  | Cache semantica dei prompt +                  |
| `omni-compression`     | compressione           | Motori di compressione del contesto           |
| `omni-context-rtk`     | contesto-rtk           | compressione RTK                              |
| `omni-resilience`      | resilienza             | Interruttori automatici + cooldown            |
| `omni-cli-tools`       | strumenti cli          | strumenti CLI proxy REST                      |
| `omni-tunnels`         | tunnel                 | Gestione delle gallerie                       |
| `omni-sync-cloud`      | sincronizzazione-cloud | Sincronizzazione nel cloud                    |
| `omni-db-backups`      | backup db              | Backup del database                           |
| `omni-webhooks`        | webhook                | Dispatcher eventi webhook                     |
| `omni-mcp`             | mcp                    | server MCP (flusso stdio, SSE, HTTP )         |
| `omni-agents-a2a`      | agents-a2a             | protocollo dell'agente A2A                    |
| `omni-version-manager` | gestore della versione | Gestione delle versioni e degli aggiornamenti |
| `omni-inference`       | inferenza              | Inferenza diretta/completamenti               |

### Abilità CLI (21)

| ID                    | Zona                      | CLI Radice comando      |
| :-------------------- | :------------------------ | :---------------------- |
| `cli-serve`           | cli-serve                 | `omniroute serve`       |
| `cli-health`          | cli-salute                | `omniroute health`      |
| `cli-providers`       | fornitori di cli          | `omniroute providers`   |
| `cli-keys`            | tasti CLI                 | `omniroute keys`        |
| `cli-models`          | modelli cli               | `omniroute models`      |
| `cli-chat`            | cli-chat                  | `omniroute chat`        |
| `cli-routing`         | cli-routing               | `omniroute combo`       |
| `cli-resilience`      | resilienza climatica      | `omniroute resilience`  |
| `cli-compression`     | compressione cli          | `omniroute compression` |
| `cli-contexts`        | contesti cli              | `omniroute contexts`    |
| `cli-cost-usage`      | cli-costo-utilizzo        | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                   | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                   | `omniroute a2a`         |
| `cli-tunnel`          | tunnel cli                | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync           | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-audit          | `omniroute policy`      |
| `cli-batches`         | cli-batch                 | `omniroute batches`     |
| `cli-eval`            | cli-val                   | `omniroute eval`        |
| `cli-plugins-skills`  | competenze dei plugin cli | `omniroute plugin`      |
| `cli-setup`           | cli-setup                 | `omniroute setup`       |
| `cli-skill-collector` | cli-setup                 | `omniroute skills`      |

### Flusso di lavoro di configurazione (1)

| ID                 | Zona             | Punto di ingresso                            |
| :----------------- | :--------------- | :------------------------------------------- |
| `config-codex-cli` | config-codex-cli | Flusso di lavoro di configurazione Codex CLI |

---

## Come gli agenti esterni consumano competenze

### 1. Scoperta tramite REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Scoperta tramite MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Scoperta tramite A2A

```python
import requests

resp = requests.post("https://your-omniroute/a2a", json={
    "jsonrpc": "2.0", "id": "1",
    "method": "message/send",
    "params": {"skill": "list-capabilities", "messages": [{"role": "user", "content": "list"}]}
})
table = resp.json()["result"]["artifacts"][0]["content"]
# table is a markdown table with all 45 skill IDs + rawUrl columns
```

### 4. Recupero diretto GitHub (non è richiesto alcun server)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generatore

Il generatore legge il catalogo curato, la specifica OpenAPI e il registro CLI, quindi scrive `skills/{id}/SKILL.md` per ogni voce:

```bash
# Anteprima (esecuzione di prova, nessuna scrittura)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Rigenerazione completa
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Rigenera ID specifici
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

La risposta del generatore è un `GeneratorReport`:

```json
{
  "generated": ["omni-providers", "cli-serve"],
  "unchanged": [],
  "pruned": [],
  "orphansDetected": [],
  "errors": []
}
```

---

## Copertura API

```bash
curl "http://localhost:20128/api/agent-skills/coverage"
```

```json
{
  "api": { "have": 23, "total": 23 },
  "cli": { "have": 21, "total": 21 },
  "config": { "have": 1, "total": 1 },
  "totalSkills": 45,
  "generatedAt": "2026-08-02T00:00:00.000Z"
}
```

---

## Risorse correlate

- [SKILLS.md](./SKILLS.md) — framework Omni Skills (iniezione di strumenti LLM + marketplace)
- [MCP-SERVER.md](./MCP-SERVER.md) — catalogo degli strumenti MCP (strumenti `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — protocollo A2A (skill `list-capabilities`)
- `src/lib/agentSkills/` — catalogo, generatore, parser
- `skills/` — file SKILL.md generati (45 voci)
