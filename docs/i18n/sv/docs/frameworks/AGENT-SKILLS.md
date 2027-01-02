# OmniRoute Agent Skills Catalog (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Sanningens källa:** `src/lib/agentSkills/` (katalog, generator, parsers) + `skills/` katalog (SKILL.md filer)

Agentfärdigheter är strukturerade SKILL.md filer som lär externa agenter, MCP klienter och A2A -orkestratorer hur man använder OmniRoute:s REST API och CLI. Till skillnad från [Omni Skills](./SKILLS.md) (som är LLM -verktygsdefinitioner som körs inuti OmniRoute), är Agent Skills en _dokumentationskatalog_ — statisk markdown som kan matas direkt in i agentsammanhang.

---

## Översikt

Katalogen innehåller** 45 Agentfärdigheter** (23 REST API + 21 CLI + 1 konfigurationsarbetsflöde). Varje färdighet har:

- A** kanoniska ID** (`omni-auth`, `cli-serve`, etc.)
- A**SKILL.md** fil i `skills/{id}/SKILL.md` med YAML frontmatter (`name`, `description`) + rich markdown body
- **REST slutpunkter** (API färdigheter) eller**CLI underkommandon** (CLI skills) härledd från OpenAPI spec och CLI registret
- A**GitHub rå URL** för livehämtning: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arkitektur

```
src/shared/constants/agentSkills.ts    — Kurerad lista med 45 poster (namn/beskrivning/kategori/område/ikon)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() skriver SKILL.md till skills/{id}/
  openapiParser.ts                     — extraherar REST-endpoints från docs/openapi.yaml
  cliRegistryParser.ts                 — extraherar CLI-underkommandon från bin/cli-registry.ts
  schemas.ts                           — Zod-scheman: AgentSkillSchema, SkillCoverageSchema osv.
  types.ts                             — TypeScript-gränssnitt: AgentSkill, SkillCoverage osv.

skills/{id}/SKILL.md                   — Genererade + kurerade markdown-filer (totalt 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (autentisering krävs)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP-verktyg (lista, hämta, täckning)
src/lib/a2a/skills/listCapabilities.ts        — A2A-färdighet: list-capabilities
```

---

## SKILL.md-format

```markdown
---
name: omni-providers
description: "Hantera leverantörsanslutningar: lägg till, testa, rotera och ta bort autentiseringsuppgifter."
---

<!-- genererad av src/lib/agentSkills/generator.ts; manuella ändringar kommer att skrivas över -->

## Översikt

...

## Autentisering

...

## Endpoints

...

<!-- skill:custom-start -->

## Anpassat avsnitt (bevaras vid omgenerering)

...

<!-- skill:custom-end -->
```

Generatorn bevarar innehåll mellan `<!-- skill:custom-start -->` och `<!-- skill:custom-end -->` vid omgenerering. Tio färdigheter har kurerade anpassade block:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Slutpunkt                    | Metod | Beskrivning                                                     | Auth        |
| :--------------------------- | :---- | :-------------------------------------------------------------- | :---------- |
| `/api/agent-skills`          | GET   | Listkatalog (valfritt `?category=api\|cli\|config&area=<area>`) | förvaltning |
| `/api/agent-skills/{id}`     | GET   | Få metadata för enskild färdighet                               | förvaltning |
| `/api/agent-skills/{id}/raw` | GET   | Hämta SKILL.md som `text/markdown`                              | förvaltning |
| `/api/agent-skills/coverage` | GET   | Täckningsstatistik (hur många SKILL.md filer finns)             | förvaltning |
| `/api/agent-skills/generate` | POST  | Triggergenerator (dryRun/prune/onlyIds)                         | förvaltning |

När inloggning på instrumentpanelen är avstängd är de fyra GET rutterna öppna och `generate` kräver fortfarande autentisering. När inloggning är på, lägg till `-H "Authorization: Bearer YOUR_KEY"` till `GET /api/agent-skills` exemplen i den här guiden, med en API nyckel som har `manage` omfattningen. GitHub exemplet behöver ingen nyckel. Skicka nyckeln till en annan maskin endast över HTTPS.

Exempel — lista alla API färdigheter:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Exempel — hämta en enda SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP-identifiering

Tre MCP-verktyg är registrerade under omfånget `read:catalog`:

| Verktyg                           | Beskrivning                                                |
| :-------------------------------- | :--------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Lista färdigheter (valfria filter för `category` / `area`) |
| `omniroute_agent_skills_get`      | Hämta metadata + SKILL.md för en färdighet via `id`        |
| `omniroute_agent_skills_coverage` | Täckningsstatistik (API/CLI befintliga/totalt)             |

Se [MCP-SERVER.md](./MCP-SERVER.md) för konfigurering av omfång och autentisering.

---

## A2A-identifiering

A2A-färdigheten `list-capabilities` returnerar hela katalogen med 45 färdigheter som en artefakt i form av en markdown-tabell. Externa orkestrerare kan anropa den via:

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

Se [A2A-SERVER.md](./A2A-SERVER.md) för protokollinformation.

---

## Katalog — 45 Skill IDs

### API färdigheter (23)

| ID                     | Område             | Ingångspunkt                         |
| :--------------------- | :----------------- | :----------------------------------- |
| `omni-auth`            | auth               | Auth + sessionshantering             |
| `omni-providers`       | leverantörer       | Hantering av leverantörsanslutningar |
| `omni-models`          | modeller           | Modellkatalog och kapacitet          |
| `omni-combos-routing`  | combos-routing     | Kombinerade routingstrategier        |
| `omni-api-keys`        | api-nycklar        | API nyckelhantering                  |
| `omni-usage-logs`      | användningsloggar  | Användnings- och kostnadsloggar      |
| `omni-budget`          | budget             | Budgetvakter                         |
| `omni-settings`        | inställningar      | Globala inställningar                |
| `omni-proxies`         | fullmakter         | Proxypoolhantering                   |
| `omni-cache`           | cache              | Semantisk + prompt cache             |
| `omni-compression`     | kompression        | Kontextkompressionsmotorer           |
| `omni-context-rtk`     | sammanhang-rtk     | RTK komprimering                     |
| `omni-resilience`      | elasticitet        | Strömbrytare + nedkylningar          |
| `omni-cli-tools`       | cli-verktyg        | CLI verktyg REST proxy               |
| `omni-tunnels`         | tunnlar            | Tunnelhantering                      |
| `omni-sync-cloud`      | sync-moln          | Molnsynkronisering                   |
| `omni-db-backups`      | db-säkerhetskopior | Säkerhetskopiering av databas        |
| `omni-webhooks`        | webhooks           | Webhook-händelseledare               |
| `omni-mcp`             | mcp                | MCP server (stdio, SSE, HTTP-ström)  |
| `omni-agents-a2a`      | agents-a2a         | A2A agent protokoll                  |
| `omni-version-manager` | versionshanterare  | Versions- och uppdateringshantering  |
| `omni-inference`       | slutledning        | Direkt slutledning / kompletteringar |

### CLI färdigheter (21)

| ID                    | Område                 | CLI Kommandorot         |
| :-------------------- | :--------------------- | :---------------------- |
| `cli-serve`           | cli-serva              | `omniroute serve`       |
| `cli-health`          | cli-hälsa              | `omniroute health`      |
| `cli-providers`       | cli-leverantörer       | `omniroute providers`   |
| `cli-keys`            | kli-tangenter          | `omniroute keys`        |
| `cli-models`          | cli-modeller           | `omniroute models`      |
| `cli-chat`            | kli-chatta             | `omniroute chat`        |
| `cli-routing`         | cli-routing            | `omniroute combo`       |
| `cli-resilience`      | kli-resiliens          | `omniroute resilience`  |
| `cli-compression`     | cli-komprimering       | `omniroute compression` |
| `cli-contexts`        | cli-kontexter          | `omniroute contexts`    |
| `cli-cost-usage`      | cli-kostnadsanvändning | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunnel             | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync        | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-revision    | `omniroute policy`      |
| `cli-batches`         | cli-satser             | `omniroute batches`     |
| `cli-eval`            | cli-eval               | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills     | `omniroute plugin`      |
| `cli-setup`           | cli-inställning        | `omniroute setup`       |
| `cli-skill-collector` | cli-inställning        | `omniroute skills`      |

### Arbetsflöde för konfiguration (1)

| ID                 | Område           | Ingångspunkt                         |
| :----------------- | :--------------- | :----------------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI konfigurations arbetsflöde |

---

## Hur externa agenter konsumerar kompetens

### 1. Upptäckt via REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Upptäckt via MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Upptäckt via A2A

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

### 4. Direkt GitHub-råhämtning (ingen server krävs)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generator

Generatorn läser den handplockade katalogen + OpenAPI-specifikationen + CLI-registret och skriver `skills/{id}/SKILL.md` för varje post:

```bash
# Förhandsgranska (testkörning, inga skrivningar)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Fullständig omgenerering
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Generera om specifika ID:n
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Generatorns svar är en `GeneratorReport`:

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

## Täckning API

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

## Relaterat

- [SKILLS.md](./SKILLS.md) — Omni Skills-ramverket (LLM-verktygsinjektion + marknadsplats)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP-verktygskatalog (`omniroute_agent_skills_*`-verktyg)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-protokoll (`list-capabilities`-färdighet)
- `src/lib/agentSkills/` — katalog, generator, parsrar
- `skills/` — genererade SKILL.md-filer (45 poster)
