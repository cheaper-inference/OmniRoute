# OmniRoute Agent Skills Catalog (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Bron van waarheid:** `src/lib/agentSkills/` (catalogus, generator, parsers) + `skills/` map (SKILL.md bestanden)

Agentvaardigheden zijn gestructureerde SKILL.md bestanden die externe agenten, MCP clients en A2A orkestrators leren hoe ze de REST API en CLI van OmniRoute moeten gebruiken. In tegenstelling tot [Omni Skills](./SKILLS.md) (dit zijn LLM tooldefinities die worden uitgevoerd binnen OmniRoute), zijn Agent Skills een _documentation catalog_ — statische prijsverlaging die rechtstreeks in de agentcontext kan worden ingevoerd.

---

## Overzicht

De catalogus bevat** 45 Agentvaardigheden** (23 REST API + 21 CLI + 1 configuratieworkflow). Elke vaardigheid heeft:

- A** canonieke ID** (`omni-auth`, `cli-serve`, enz.)
- A**SKILL.md** bestand in `skills/{id}/SKILL.md` met YAML frontmatter (`name`, `description`) + rich markdown body
- **REST -eindpunten** (API vaardigheden) of**CLI subopdrachten** (CLI vaardigheden) afgeleid van het OpenAPI spec- en CLI -register
- A**GitHub rauwe URL** voor live ophalen: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Architectuur

```
src/shared/constants/agentSkills.ts    — Samengestelde lijst met 45 items (naam/beschrijving/categorie/gebied/pictogram)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() schrijft SKILL.md naar skills/{id}/
  openapiParser.ts                     — haalt REST-eindpunten op uit docs/openapi.yaml
  cliRegistryParser.ts                 — haalt CLI-subcommando's op uit bin/cli-registry.ts
  schemas.ts                           — Zod-schema's: AgentSkillSchema, SkillCoverageSchema, enz.
  types.ts                             — TypeScript-interfaces: AgentSkill, SkillCoverage, enz.

skills/{id}/SKILL.md                   — Gegenereerde + samengestelde markdown-bestanden (45 in totaal)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (authenticatie vereist)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP-tools (weergeven, ophalen, dekking)
src/lib/a2a/skills/listCapabilities.ts        — A2A-skill: list-capabilities
```

---

## SKILL.md-indeling

```markdown
---
name: omni-providers
description: "Beheer providerverbindingen: voeg referenties toe, test, roteer en verwijder ze."
---

<!-- gegenereerd door src/lib/agentSkills/generator.ts; handmatige wijzigingen worden overschreven -->

## Overzicht

...

## Authenticatie

...

## Eindpunten

...

<!-- skill:custom-start -->

## Aangepaste sectie (blijft behouden bij opnieuw genereren)

...

<!-- skill:custom-end -->
```

Bij het opnieuw genereren behoudt de generator de inhoud tussen `<!-- skill:custom-start -->` en `<!-- skill:custom-end -->`. Tien skills hebben samengestelde aangepaste blokken:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Ontdekking

| Eindpunt                     | Methode | Beschrijving                                                        | Aut    |
| :--------------------------- | :------ | :------------------------------------------------------------------ | :----- |
| `/api/agent-skills`          | GET     | Lijstcatalogus (optioneel `?category=api\|cli\|config&area=<area>`) | beheer |
| `/api/agent-skills/{id}`     | GET     | Krijg metadata voor één vaardigheid                                 | beheer |
| `/api/agent-skills/{id}/raw` | GET     | Haal SKILL.md op als `text/markdown`                                | beheer |
| `/api/agent-skills/coverage` | GET     | Dekkingsstatistieken (hoeveel SKILL.md bestanden bestaan er)        | beheer |
| `/api/agent-skills/generate` | POST    | Triggergenerator (dryRun/prune/onlyIds)                             | beheer |

Wanneer inloggen op het dashboard is uitgeschakeld, zijn de vier GET-routes open en vereist `generate` nog steeds authenticatie. Wanneer inloggen is ingeschakeld, voegt u `-H "Authorization: Bearer YOUR_KEY"` toe aan de `GET /api/agent-skills` voorbeelden in deze handleiding, met een API sleutel met de `manage` scope. Het GitHub voorbeeld heeft geen sleutel nodig. Stuur de sleutel alleen via HTTPS naar een andere machine.

Voorbeeld — somt alle API-vaardigheden op:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Voorbeeld — haalt een enkele SKILL.md op:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP-detectie

Er zijn drie MCP-tools geregistreerd onder het bereik `read:catalog`:

| Tool                              | Beschrijving                                                 |
| :-------------------------------- | :----------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Skills weergeven (optionele filters `category` / `area`)     |
| `omniroute_agent_skills_get`      | Metadata + SKILL.md voor één skill ophalen op basis van `id` |
| `omniroute_agent_skills_coverage` | Dekkingsstatistieken (API/CLI aanwezig/totaal)               |

Zie [MCP-SERVER.md](./MCP-SERVER.md) voor de configuratie van bereiken en authenticatie.

---

## A2A-detectie

De A2A-skill `list-capabilities` retourneert de volledige catalogus met 45 skills als een artefact in de vorm van een markdowntabel. Externe orchestrators kunnen deze als volgt aanroepen:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "Alle mogelijkheden weergeven" }]
  }
}
```

Zie [A2A-SERVER.md](./A2A-SERVER.md) voor protocoldetails.

---

## Catalogus — 45 Vaardigheid IDs

### API vaardigheden (23)

| ID                     | Gebied               | Ingangspunt                           |
| :--------------------- | :------------------- | :------------------------------------ |
| `omni-auth`            | auth                 | Auth +-sessiebeheer                   |
| `omni-providers`       | aanbieders           | Beheer van providerverbindingen       |
| `omni-models`          | modellen             | Modelcatalogus en mogelijkheden       |
| `omni-combos-routing`  | combo's-routing      | Gecombineerde routeringsstrategieën   |
| `omni-api-keys`        | API-sleutels         | API sleutelbeheer                     |
| `omni-usage-logs`      | gebruikslogboeken    | Gebruiks- en kostenlogboeken          |
| `omni-budget`          | begroting            | Bewakers van de begroting             |
| `omni-settings`        | instellingen         | Globale instellingen                  |
| `omni-proxies`         | volmachten           | Beheer van proxypools                 |
| `omni-cache`           | cache                | Semantische +-promptcache             |
| `omni-compression`     | compressie           | Contextcompressie-engines             |
| `omni-context-rtk`     | context-rtk          | RTK-compressie                        |
| `omni-resilience`      | weerstand            | Stroomonderbrekers + cooldowns        |
| `omni-cli-tools`       | cli-tools            | CLI tools REST-proxy                  |
| `omni-tunnels`         | tunnels              | Tunnelbeheer                          |
| `omni-sync-cloud`      | synchronisatie-cloud | Cloudsynchronisatie                   |
| `omni-db-backups`      | db-back-ups          | Databaseback-ups                      |
| `omni-webhooks`        | webhaken             | Webhook-gebeurtenisverzender          |
| `omni-mcp`             | mcp                  | MCP server (stdio, SSE, HTTP stream)  |
| `omni-agents-a2a`      | agents-a2a           | A2A-agentprotocol                     |
| `omni-version-manager` | versiebeheer         | Versie- en updatebeheer               |
| `omni-inference`       | gevolgtrekking       | Directe gevolgtrekking / aanvullingen |

### CLI vaardigheden (21)

| ID                    | Gebied                    | CLI Command Root        |
| :-------------------- | :------------------------ | :---------------------- |
| `cli-serve`           | cli-serve                 | `omniroute serve`       |
| `cli-health`          | cli-gezondheid            | `omniroute health`      |
| `cli-providers`       | cli-providers             | `omniroute providers`   |
| `cli-keys`            | klik-toetsen              | `omniroute keys`        |
| `cli-models`          | cli-modellen              | `omniroute models`      |
| `cli-chat`            | cli-chat                  | `omniroute chat`        |
| `cli-routing`         | cli-routing               | `omniroute combo`       |
| `cli-resilience`      | cli-veerkracht            | `omniroute resilience`  |
| `cli-compression`     | cli-compressie            | `omniroute compression` |
| `cli-contexts`        | cli-contexten             | `omniroute contexts`    |
| `cli-cost-usage`      | cli-kosten-gebruik        | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                   | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                   | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunnel                | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-synchronisatie | `omniroute backup`      |
| `cli-policy-audit`    | cli-beleid-audit          | `omniroute policy`      |
| `cli-batches`         | cli-batches               | `omniroute batches`     |
| `cli-eval`            | cli-eval                  | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-vaardigheden  | `omniroute plugin`      |
| `cli-setup`           | cli-opstelling            | `omniroute setup`       |
| `cli-skill-collector` | cli-opstelling            | `omniroute skills`      |

### Configuratieworkflow (1)

| ID                 | Gebied           | Ingangspunt                    |
| :----------------- | :--------------- | :----------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI-configuratieworkflow |

---

## Hoe externe agenten vaardigheden gebruiken

### 1. Ontdekking via REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Ontdekking via MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Ontdekking via A2A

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

### 4. Direct GitHub raw ophalen (geen server vereist)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generator

De generator leest de gecureerde catalogus + OpenAPI-specificatie + CLI-register en schrijft `skills/{id}/SKILL.md` voor elk item:

```bash
# Voorbeeldweergave (proefuitvoering, niets wegschrijven)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Volledige regeneratie
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Specifieke ID's opnieuw genereren
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Het antwoord van de generator is een `GeneratorReport`:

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

## Dekking API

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

## Gerelateerd

- [SKILLS.md](./SKILLS.md) — Omni Skills-framework (LLM-toolinjectie + marketplace)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP-toolcatalogus (`omniroute_agent_skills_*`-tools)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-protocol (`list-capabilities`-skill)
- `src/lib/agentSkills/` — catalogus, generator, parsers
- `skills/` — gegenereerde SKILL.md-bestanden (45 items)
