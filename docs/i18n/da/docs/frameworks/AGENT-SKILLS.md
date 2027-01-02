# OmniRoute Agent Skills Catalog (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Sandhedens kilde:** `src/lib/agentSkills/` (katalog, generator, parsere) + `skills/` mappe (SKILL.md filer)

Agentfærdigheder er strukturerede SKILL.md filer, der lærer eksterne agenter, MCP klienter og A2A orkestratorer at bruge OmniRoute's REST API og CLI. I modsætning til [Omni Skills](./SKILLS.md) (som er LLM værktøjsdefinitioner udført inde i OmniRoute), er Agent Skills en _dokumentationskatalog_ — statisk markdown, der kan føres direkte ind i agentkonteksten.

---

## Oversigt

Kataloget indeholder** 45 Agentfærdigheder** (23 REST API + 21 CLI + 1 konfigurationsarbejdsgang). Hver færdighed har:

- EN** kanoniske ID** (`omni-auth`, `cli-serve`, osv.)
- EN**SKILL.md** fil i `skills/{id}/SKILL.md` med YAML frontmatter (`name`, `description`) + rich markdown body
- **REST endepunkter** (API færdigheder) eller**CLI underkommandoer** (CLI skills) afledt af OpenAPI spec og CLI registreringsdatabasen
- EN**GitHub rå URL** til live hentning: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arkitektur

```
src/shared/constants/agentSkills.ts    — Kurateret liste med 45 poster (navn/beskrivelse/kategori/område/ikon)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() skriver SKILL.md til skills/{id}/
  openapiParser.ts                     — udtrækker REST-slutpunkter fra docs/openapi.yaml
  cliRegistryParser.ts                 — udtrækker CLI-underkommandoer fra bin/cli-registry.ts
  schemas.ts                           — Zod-skemaer: AgentSkillSchema, SkillCoverageSchema osv.
  types.ts                             — TypeScript-grænseflader: AgentSkill, SkillCoverage osv.

skills/{id}/SKILL.md                   — Genererede + kuraterede markdown-filer (45 i alt)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (godkendelse påkrævet)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP-værktøjer (liste, hent, dækning)
src/lib/a2a/skills/listCapabilities.ts        — A2A-skill: list-capabilities
```

---

## SKILL.md-format

```markdown
---
name: omni-providers
description: "Administrer udbyderforbindelser: tilføj, test, rotér og fjern legitimationsoplysninger."
---

<!-- genereret af src/lib/agentSkills/generator.ts; manuelle ændringer vil blive overskrevet -->

## Oversigt

...

## Godkendelse

...

## Slutpunkter

...

<!-- skill:custom-start -->

## Brugerdefineret afsnit (bevares ved regenerering)

...

<!-- skill:custom-end -->
```

Generatoren bevarer indhold mellem `<!-- skill:custom-start -->` og `<!-- skill:custom-end -->` ved regenerering. Ti skills har kuraterede, brugerdefinerede blokke:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Slutpunkt                    | Metode | Beskrivelse                                                     | Auth    |
| :--------------------------- | :----- | :-------------------------------------------------------------- | :------ |
| `/api/agent-skills`          | GET    | Listekatalog (valgfri `?category=api\|cli\|config&area=<area>`) | ledelse |
| `/api/agent-skills/{id}`     | GET    | Få metadata for enkeltfærdigheder                               | ledelse |
| `/api/agent-skills/{id}/raw` | GET    | Hent SKILL.md som `text/markdown`                               | ledelse |
| `/api/agent-skills/coverage` | GET    | Dækningsstatistik (hvor mange SKILL.md filer findes der)        | ledelse |
| `/api/agent-skills/generate` | POST   | Trigger generator (dryRun/prune/onlyIds)                        | ledelse |

Når dashboard-login er slået fra, er de fire GET ruter åbne, og `generate` kræver stadig godkendelse. Når login er aktiveret, skal du tilføje `-H "Authorization: Bearer YOUR_KEY"` til `GET /api/agent-skills` eksemplerne i denne vejledning med en API nøgle, der har `manage` omfanget. GitHub eksemplet behøver ingen nøgle. Send kun nøglen til en anden maskine over HTTPS.

Eksempel — liste alle API færdigheder:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Eksempel — hente en enkelt SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP-opdagelse

Tre MCP-værktøjer er registreret under omfanget `read:catalog`:

| Værktøj                           | Beskrivelse                                          |
| :-------------------------------- | :--------------------------------------------------- |
| `omniroute_agent_skills_list`     | Vis færdigheder (valgfrie `category`-/`area`-filtre) |
| `omniroute_agent_skills_get`      | Hent metadata + SKILL.md for én færdighed via `id`   |
| `omniroute_agent_skills_coverage` | Dækningsstatistik (API/CLI eksisterende/i alt)       |

Se [MCP-SERVER.md](./MCP-SERVER.md) for konfiguration af omfang og godkendelse.

---

## A2A-opdagelse

A2A-færdigheden `list-capabilities` returnerer hele kataloget med 45 færdigheder som en artefakt i form af en markdown-tabel. Eksterne orkestratorer kan kalde den via:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "List all capabilities" }]
  }
}
```

Se [A2A-SERVER.md](./A2A-SERVER.md) for protokoldetaljer.

---

## Katalog — 45 Skill IDs

### API færdigheder (23)

| ID                     | Areal               | Indgangspunkt                        |
| :--------------------- | :------------------ | :----------------------------------- |
| `omni-auth`            | auth                | Auth + session management            |
| `omni-providers`       | udbydere            | Administration af udbyderforbindelse |
| `omni-models`          | modeller            | Modelkatalog og muligheder           |
| `omni-combos-routing`  | combos-routing      | Combo routing strategier             |
| `omni-api-keys`        | api-nøgler          | API nøglestyring                     |
| `omni-usage-logs`      | brugslogs           | Logs for brug og omkostninger        |
| `omni-budget`          | budget              | Budgetvagter                         |
| `omni-settings`        | indstillinger       | Globale indstillinger                |
| `omni-proxies`         | fuldmagter          | Proxy pool management                |
| `omni-cache`           | cache               | Semantisk + prompt cache             |
| `omni-compression`     | kompression         | Kontekstkompressionsmotorer          |
| `omni-context-rtk`     | kontekst-rtk        | RTK kompression                      |
| `omni-resilience`      | modstandsdygtighed  | Circuit breakers + cooldowns         |
| `omni-cli-tools`       | cli-værktøjer       | CLI værktøjer REST proxy             |
| `omni-tunnels`         | tunneler            | Tunnelstyring                        |
| `omni-sync-cloud`      | sync-sky            | Skysynkronisering                    |
| `omni-db-backups`      | db-sikkerhedskopier | Database backups                     |
| `omni-webhooks`        | webhooks            | Webhook begivenhedskoordinator       |
| `omni-mcp`             | mcp                 | MCP server (stdio, SSE, HTTP stream) |
| `omni-agents-a2a`      | agents-a2a          | A2A agent protokol                   |
| `omni-version-manager` | version-manager     | Versions- og opdateringsstyring      |
| `omni-inference`       | slutning            | Direkte slutninger/afslutninger      |

### CLI færdigheder (21)

| ID                    | Areal                   | CLI kommandorod         |
| :-------------------- | :---------------------- | :---------------------- |
| `cli-serve`           | cli-serve               | `omniroute serve`       |
| `cli-health`          | cli-sundhed             | `omniroute health`      |
| `cli-providers`       | cli-udbydere            | `omniroute providers`   |
| `cli-keys`            | cli-taster              | `omniroute keys`        |
| `cli-models`          | cli-modeller            | `omniroute models`      |
| `cli-chat`            | kli-chat                | `omniroute chat`        |
| `cli-routing`         | cli-routing             | `omniroute combo`       |
| `cli-resilience`      | kli-resiliens           | `omniroute resilience`  |
| `cli-compression`     | cli-kompression         | `omniroute compression` |
| `cli-contexts`        | cli-kontekster          | `omniroute contexts`    |
| `cli-cost-usage`      | cli-omkostningsforbrug  | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                 | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                 | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunnel              | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync         | `omniroute backup`      |
| `cli-policy-audit`    | cli-politik-revision    | `omniroute policy`      |
| `cli-batches`         | cli-batches             | `omniroute batches`     |
| `cli-eval`            | cli-eval                | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-færdigheder | `omniroute plugin`      |
| `cli-setup`           | cli-opsætning           | `omniroute setup`       |
| `cli-skill-collector` | cli-opsætning           | `omniroute skills`      |

### Konfigurationsarbejdsgang (1)

| ID                 | Areal            | Indgangspunkt                     |
| :----------------- | :--------------- | :-------------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI konfigurations workflow |

---

## Hvordan eksterne agenter bruger færdigheder

### 1. Opdagelse via REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Opdagelse via MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Opdagelse via A2A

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

### 4. Direkte GitHub-råhentning (ingen server påkrævet)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generator

Generatoren læser det kuraterede katalog + OpenAPI-specifikationen + CLI-registret og skriver `skills/{id}/SKILL.md` for hver post:

```bash
# Forhåndsvisning (prøvekørsel, ingen skrivninger)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Fuld regenerering
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Regenerer specifikke id'er
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Generatorens svar er en `GeneratorReport`:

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

## Dækning API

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

## Relateret

- [SKILLS.md](./SKILLS.md) — Omni Skills-frameworket (LLM-værktøjsindsættelse + markedsplads)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP-værktøjskatalog (`omniroute_agent_skills_*`-værktøjer)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-protokol (`list-capabilities`-færdighed)
- `src/lib/agentSkills/` — katalog, generator, parsere
- `skills/` — genererede SKILL.md-filer (45 poster)
