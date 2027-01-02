# OmniRoute Agent Skills Catalog (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Kilde til sannhet:** `src/lib/agentSkills/` (katalog, generator, parsere) + `skills/` katalog (SKILL.md filer)

Agentferdigheter er strukturerte SKILL.md filer som lærer eksterne agenter, MCP klienter og A2A orkestratorer hvordan de bruker OmniRouteREST API og CLI. I motsetning til [Omni Skills](./SKILLS.md) (som er LLM verktøydefinisjoner utført i OmniRoute), er Agent Skills en _dokumentasjonskatalog_ — statisk markdown som kan mates direkte inn i agentkontekst.

---

## Oversikt

Katalogen inneholder** 45 Agentferdigheter** (23 REST API + 21 CLI + 1 konfigurasjonsarbeidsflyt). Hver ferdighet har:

- EN** kanonisk ID** (`omni-auth`, `cli-serve`, etc.)
- EN**SKILL.md** fil i `skills/{id}/SKILL.md` med YAML frontmatter (`name`, `description`) + rich markdown body
- **REST -endepunkter** (API ferdigheter) eller**CLI underkommandoer** (CLI skills) avledet fra OpenAPI spec og CLI -registeret
- EN**GitHub rå URL** for direkte henting: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arkitektur

```
src/shared/constants/agentSkills.ts    — Kuratert liste med 45 oppføringer (navn/beskrivelse/kategori/område/ikon)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() skriver SKILL.md til skills/{id}/
  openapiParser.ts                     — trekker ut REST-endepunkter fra docs/openapi.yaml
  cliRegistryParser.ts                 — trekker ut CLI-underkommandoer fra bin/cli-registry.ts
  schemas.ts                           — Zod-skjemaer: AgentSkillSchema, SkillCoverageSchema osv.
  types.ts                             — TypeScript-grensesnitt: AgentSkill, SkillCoverage osv.

skills/{id}/SKILL.md                   — Genererte + kuraterte markdown-filer (totalt 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (autentisering kreves)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP-verktøy (liste, hent, dekning)
src/lib/a2a/skills/listCapabilities.ts        — A2A-ferdighet: list-capabilities
```

---

## SKILL.md-format

```markdown
---
name: omni-providers
description: "Administrer leverandørtilkoblinger: legg til, test, roter og fjern påloggingsopplysninger."
---

<!-- generert av src/lib/agentSkills/generator.ts; manuelle endringer vil bli overskrevet -->

## Oversikt

...

## Autentisering

...

## Endepunkter

...

<!-- skill:custom-start -->

## Egendefinert del (bevares ved ny generering)

...

<!-- skill:custom-end -->
```

Generatoren bevarer innholdet mellom `<!-- skill:custom-start -->` og `<!-- skill:custom-end -->` ved ny generering. Ti ferdigheter har kuraterte egendefinerte blokker:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Endepunkt                    | Metode | Beskrivelse                                                       | Auth    |
| :--------------------------- | :----- | :---------------------------------------------------------------- | :------ |
| `/api/agent-skills`          | GET    | Listekatalog (valgfritt `?category=api\|cli\|config&area=<area>`) | ledelse |
| `/api/agent-skills/{id}`     | GET    | Få metadata for enkeltferdigheter                                 | ledelse |
| `/api/agent-skills/{id}/raw` | GET    | Hent SKILL.md som `text/markdown`                                 | ledelse |
| `/api/agent-skills/coverage` | GET    | Dekningsstatistikk (hvor mange SKILL.md filer finnes)             | ledelse |
| `/api/agent-skills/generate` | POST   | Triggergenerator (dryRun/prune/onlyIds)                           | ledelse |

Når dashbordpålogging er av, er de fire GET-rutene åpne og `generate` krever fortsatt autentisering. Når pålogging er på, legg til `-H "Authorization: Bearer YOUR_KEY"` i `GET /api/agent-skills` eksemplene i denne veiledningen, med en API nøkkel som har `manage` omfanget. GitHub eksemplet trenger ingen nøkkel. Send nøkkelen til en annen maskin bare over HTTPS.

Eksempel — liste alle API ferdigheter:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Eksempel — hente en enkelt SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP-oppdagelse

Tre MCP-verktøy er registrert under omfanget `read:catalog`:

| Verktøy                           | Beskrivelse                                               |
| :-------------------------------- | :-------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Vis ferdigheter (valgfrie filtre for `category` / `area`) |
| `omniroute_agent_skills_get`      | Hent metadata + SKILL.md for én ferdighet etter `id`      |
| `omniroute_agent_skills_coverage` | Dekningsstatistikk (API/CLI tilgjengelig/totalt)          |

Se [MCP-SERVER.md](./MCP-SERVER.md) for oppsett av omfang og autentisering.

---

## A2A-oppdagelse

A2A-ferdigheten `list-capabilities` returnerer hele katalogen med 45 ferdigheter som en artefakt i form av en markdown-tabell. Eksterne orkestratorer kan kalle den via:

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

Se [A2A-SERVER.md](./A2A-SERVER.md) for protokolldetaljer.

---

## Katalog — 45 Skill IDs

### API ferdigheter (23)

| ID                     | Område              | Inngangspunkt                           |
| :--------------------- | :------------------ | :-------------------------------------- |
| `omni-auth`            | auth                | Auth + session management               |
| `omni-providers`       | tilbydere           | Administrasjon av leverandørforbindelse |
| `omni-models`          | modeller            | Modellkatalog og muligheter             |
| `omni-combos-routing`  | combos-ruting       | Kombinerte rutingstrategier             |
| `omni-api-keys`        | api-nøkler          | API nøkkelstyring                       |
| `omni-usage-logs`      | brukslogger         | Bruks- og kostnadslogger                |
| `omni-budget`          | budsjett            | Budsjettvakter                          |
| `omni-settings`        | innstillinger       | Globale innstillinger                   |
| `omni-proxies`         | fullmakter          | Ledelse av fullmaktspool                |
| `omni-cache`           | cache               | Semantisk + prompt cache                |
| `omni-compression`     | kompresjon          | Kontekstkompresjonsmotorer              |
| `omni-context-rtk`     | kontekst-rtk        | RTK komprimering                        |
| `omni-resilience`      | motstandskraft      | Strømbrytere + nedkjøling               |
| `omni-cli-tools`       | cli-verktøy         | CLI verktøy REST proxy                  |
| `omni-tunnels`         | tunneler            | Tunnelforvaltning                       |
| `omni-sync-cloud`      | sync-sky            | Skysynkronisering                       |
| `omni-db-backups`      | db-sikkerhetskopier | Database sikkerhetskopier               |
| `omni-webhooks`        | webhooks            | Webhook hendelsessender                 |
| `omni-mcp`             | mcp                 | MCP server (stdio, SSE, HTTP stream)    |
| `omni-agents-a2a`      | agents-a2a          | A2A agent protokoll                     |
| `omni-version-manager` | versjonsbehandler   | Versjons- og oppdateringshåndtering     |
| `omni-inference`       | slutning            | Direkte slutninger / fullføringer       |

### CLI ferdigheter (21)

| ID                    | Område              | CLI kommandorot         |
| :-------------------- | :------------------ | :---------------------- |
| `cli-serve`           | cli-servere         | `omniroute serve`       |
| `cli-health`          | kli-helse           | `omniroute health`      |
| `cli-providers`       | cli-leverandører    | `omniroute providers`   |
| `cli-keys`            | cli-taster          | `omniroute keys`        |
| `cli-models`          | cli-modeller        | `omniroute models`      |
| `cli-chat`            | kli-chat            | `omniroute chat`        |
| `cli-routing`         | cli-ruting          | `omniroute combo`       |
| `cli-resilience`      | kli-resiliens       | `omniroute resilience`  |
| `cli-compression`     | cli-komprimering    | `omniroute compression` |
| `cli-contexts`        | cli-kontekster      | `omniroute contexts`    |
| `cli-cost-usage`      | cli-kostnadsbruk    | `omniroute cost`        |
| `cli-mcp`             | cli-mcp             | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a             | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunnel          | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync     | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-revisjon | `omniroute policy`      |
| `cli-batches`         | cli-batcher         | `omniroute batches`     |
| `cli-eval`            | cli-eval            | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills  | `omniroute plugin`      |
| `cli-setup`           | cli-oppsett         | `omniroute setup`       |
| `cli-skill-collector` | cli-oppsett         | `omniroute skills`      |

### Arbeidsflyt for konfigurasjon (1)

| ID                 | Område           | Inngangspunkt                       |
| :----------------- | :--------------- | :---------------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI-konfigurasjonsarbeidsflyt |

---

## Hvordan eksterne agenter bruker ferdigheter

### 1. Oppdagelse via REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Oppdagelse via MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Oppdagelse via A2A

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

### 4. Direkte GitHub-råhenting (ingen server kreves)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generator

Generatoren leser den kuraterte katalogen + OpenAPI-spesifikasjonen + CLI-registeret og skriver `skills/{id}/SKILL.md` for hver oppføring:

```bash
# Forhåndsvisning (prøvekjøring, ingen skriving)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Full regenerering
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Regenerer bestemte ID-er
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Svaret fra generatoren er en `GeneratorReport`:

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

## Dekning API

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

## Relatert

- [SKILLS.md](./SKILLS.md) — Omni Skills-rammeverket (LLM-verktøyinjeksjon + markedsplass)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP-verktøykatalog (`omniroute_agent_skills_*`-verktøy)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-protokoll (`list-capabilities`-ferdighet)
- `src/lib/agentSkills/` — katalog, generator, parsere
- `skills/` — genererte SKILL.md-filer (45 oppføringer)
