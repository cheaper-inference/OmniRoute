# OmniRoute Agent Skills Catalog (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Pinagmulan ng katotohanan:** `src/lib/agentSkills/` (catalog, generator, mga parser) + `skills/` na direktoryo (SKILL.md file)

Ang Agent Skills ay mga structured SKILL.md file na nagtuturo sa mga external na ahente, MCP client, at A2A orkestrator kung paano gamitin OmniRoute's REST API at CLI. Hindi tulad ng [Omni Skills](./SKILLS.md) (na mga kahulugan ng LLM tool na isinagawa sa loob OmniRoute), ang Agent Skills ay isang _documentation catalog_ — static markdown na maaaring direktang ibigay sa konteksto ng ahente.

---

## Pangkalahatang-ideya

Ang katalogo ay naglalaman ng** 45 Mga Kasanayan sa Ahente** (23 REST API + 21 CLI + 1 configuration workflow). Ang bawat kasanayan ay may:

- A** kanonikal ID** (`omni-auth`, `cli-serve`, atbp.)
- A**SKILL.md** file sa `skills/{id}/SKILL.md` na may YAML frontmatter (`name`, `description`) + rich markdown body
- **REST mga endpoint** (API kasanayan) o**CLI subcommand** (CLI skills) na nagmula sa OpenAPI spec at CLI registry
- A**GitHub raw URL** para sa live na pagkuha: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arkitektura

```
src/shared/constants/agentSkills.ts    — 45-entry na piniling listahan (name/desc/category/area/icon)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — isinusulat ng generateAgentSkills() ang SKILL.md sa skills/{id}/
  openapiParser.ts                     — kinukuha ang mga REST endpoint mula sa docs/openapi.yaml
  cliRegistryParser.ts                 — kinukuha ang mga CLI subcommand mula sa bin/cli-registry.ts
  schemas.ts                           — Mga Zod schema: AgentSkillSchema, SkillCoverageSchema, atbp.
  types.ts                             — Mga TypeScript interface: AgentSkill, SkillCoverage, atbp.

skills/{id}/SKILL.md                   — Mga binuo + piniling markdown file (45 sa kabuuan)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (kailangan ng authentication)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP tool (list, get, coverage)
src/lib/a2a/skills/listCapabilities.ts        — A2A skill: list-capabilities
```

---

## Format ng SKILL.md

```markdown
---
name: omni-providers
description: "Pamahalaan ang mga koneksyon sa provider: magdagdag, magsubok, mag-rotate, at mag-alis ng mga credential."
---

<!-- binuo ng src/lib/agentSkills/generator.ts; mao-overwrite ang mga manu-manong pagbabago -->

## Pangkalahatang-ideya

...

## Authentication

...

## Mga Endpoint

...

<!-- skill:custom-start -->

## Custom na Seksyon (pinananatili sa bawat regeneration)

...

<!-- skill:custom-end -->
```

Pinananatili ng generator ang content sa pagitan ng `<!-- skill:custom-start -->` at `<!-- skill:custom-end -->` sa regeneration. Sampung skill ang may mga piniling custom block:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Pagtuklas

| Endpoint                     | Pamamaraan | Paglalarawan                                                                  | Awth       |
| :--------------------------- | :--------- | :---------------------------------------------------------------------------- | :--------- |
| `/api/agent-skills`          | GET        | Catalog ng listahan (opsyonal `?category=api\|cli\|config&area=<area>`)       | pamamahala |
| `/api/agent-skills/{id}`     | GET        | Kumuha ng isang metadata ng kasanayan                                         | pamamahala |
| `/api/agent-skills/{id}/raw` | GET        | Kunin SKILL.md bilang `text/markdown`                                         | pamamahala |
| `/api/agent-skills/coverage` | GET        | Mga istatistika ng saklaw (kung gaano karaming mga SKILL.md file ang umiiral) | pamamahala |
| `/api/agent-skills/generate` | POST       | Trigger generator (dryRun/prune/onlyIds)                                      | pamamahala |

Kapag naka-off ang pag-log in sa dashboard, bukas ang apat na ruta GET at nangangailangan pa rin ng authentication `generate`. Kapag naka-on ang login, idagdag ang `-H "Authorization: Bearer YOUR_KEY"` sa mga halimbawa `GET /api/agent-skills` sa gabay na ito, na may API key na may saklaw na `manage`. Ang halimbawa GitHub ay hindi nangangailangan ng susi. Ipadala ang susi sa isa pang makina sa paglipas lamang ng HTTPS.

Halimbawang ilista — ang lahat ng kasanayan API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Halimbawa — kumuha ng isang solong SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Pagtuklas sa MCP

Tatlong MCP tool ang nakarehistro sa ilalim ng saklaw na `read:catalog`:

| Tool                              | Paglalarawan                                                   |
| :-------------------------------- | :------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Ilista ang mga skill (opsyonal na `category` / `area` filter)  |
| `omniroute_agent_skills_get`      | Kunin ang metadata + SKILL.md para sa isang skill ayon sa `id` |
| `omniroute_agent_skills_coverage` | Mga estadistika ng coverage (mayroon/kabuuan ng API/CLI)       |

Tingnan ang [MCP-SERVER.md](./MCP-SERVER.md) para sa pagkakabit ng saklaw at pagpapatunay.

---

## Pagtuklas sa A2A

Ibinabalik ng A2A skill na `list-capabilities` ang buong catalog ng 45 skill bilang isang markdown table artifact. Maaari itong i-invoke ng mga panlabas na orchestrator sa pamamagitan ng:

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

Tingnan ang [A2A-SERVER.md](./A2A-SERVER.md) para sa mga detalye ng protocol.

---

## Catalog — 45 Kasanayan IDs

### API Skills (23)

| ID                     | Lugar                   | Entry Point                            |
| :--------------------- | :---------------------- | :------------------------------------- |
| `omni-auth`            | auth                    | Awth + session management              |
| `omni-providers`       | provider                | Pamamahala ng koneksyon ng provider    |
| `omni-models`          | mga modelo              | Katalogo ng modelo at mga kakayahan    |
| `omni-combos-routing`  | combos-routing          | Mga diskarte sa pagruruta ng combo     |
| `omni-api-keys`        | mga api-key             | API key na pamamahala                  |
| `omni-usage-logs`      | mga log ng paggamit     | Mga log ng paggamit at gastos          |
| `omni-budget`          | badyet                  | Mga nagbabantay sa badyet              |
| `omni-settings`        | mga setting             | Mga pandaigdigang setting              |
| `omni-proxies`         | mga proxy               | Pamamahala ng proxy pool               |
| `omni-cache`           | cache                   | Semantic + prompt cache                |
| `omni-compression`     | compression             | Mga makina ng compression ng konteksto |
| `omni-context-rtk`     | konteksto-rtk           | RTK compression                        |
| `omni-resilience`      | katatagan               | Ang mga circuit breaker + mga cooldown |
| `omni-cli-tools`       | cli-tools               | CLI tool REST proxy                    |
| `omni-tunnels`         | mga lagusan             | Pamamahala ng tunel                    |
| `omni-sync-cloud`      | sync-cloud              | Cloud sync                             |
| `omni-db-backups`      | db-backup               | Mga backup ng database                 |
| `omni-webhooks`        | mga webhook             | Dispatcher ng kaganapan sa Webhook     |
| `omni-mcp`             | mcp                     | MCP server (stdio, SSE, HTTP stream)   |
| `omni-agents-a2a`      | agents-a2a              | protocol ng ahente A2A                 |
| `omni-version-manager` | tagapamahala ng bersyon | Pamamahala ng bersyon at pag-update    |
| `omni-inference`       | hinuha                  | Direktang hinuha / pagkumpleto         |

### CLI Skills (21)

| ID                    | Lugar              | CLI Command Root        |
| :-------------------- | :----------------- | :---------------------- |
| `cli-serve`           | cli-serve          | `omniroute serve`       |
| `cli-health`          | cli-kalusugan      | `omniroute health`      |
| `cli-providers`       | cli-provider       | `omniroute providers`   |
| `cli-keys`            | mga cli-key        | `omniroute keys`        |
| `cli-models`          | cli-modelo         | `omniroute models`      |
| `cli-chat`            | cli-chat           | `omniroute chat`        |
| `cli-routing`         | cli-routing        | `omniroute combo`       |
| `cli-resilience`      | cli-resilience     | `omniroute resilience`  |
| `cli-compression`     | cli-compression    | `omniroute compression` |
| `cli-contexts`        | cli-contexts       | `omniroute contexts`    |
| `cli-cost-usage`      | cli-cost-usage     | `omniroute cost`        |
| `cli-mcp`             | cli-mcp            | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a            | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunnel         | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync    | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-audit   | `omniroute policy`      |
| `cli-batches`         | cli-batch          | `omniroute batches`     |
| `cli-eval`            | cli-eval           | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills | `omniroute plugin`      |
| `cli-setup`           | cli-setup          | `omniroute setup`       |
| `cli-skill-collector` | cli-setup          | `omniroute skills`      |

### Configuration workflow (1)

| ID                 | Lugar            | Entry Point                      |
| :----------------- | :--------------- | :------------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI configuration workflow |

---

## Paano Gumagamit ng Mga Kasanayan ang mga External na Ahente

### 1. Pagtuklas sa pamamagitan ng REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Pagtuklas sa pamamagitan ng MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Pagtuklas sa pamamagitan ng A2A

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

### 4. Direktang GitHub raw fetch (walang server na kailangan)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generator

Binabasa ng generator ang piniling catalog + OpenAPI spec + CLI registry at isinusulat ang `skills/{id}/SKILL.md` para sa bawat entry:

```bash
# I-preview (dry run, walang pagsusulat)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Buong regeneration
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# I-regenerate ang mga partikular na ID
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Ang tugon ng generator ay isang `GeneratorReport`:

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

## Saklaw ng API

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

## Kaugnay

- [SKILLS.md](./SKILLS.md) — Framework ng Omni Skills (LLM tool injection + marketplace)
- [MCP-SERVER.md](./MCP-SERVER.md) — Catalog ng MCP tool (mga tool na `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A protocol (`list-capabilities` skill)
- `src/lib/agentSkills/` — catalog, generator, mga parser
- `skills/` — mga nabuong SKILL.md file (45 entry)
