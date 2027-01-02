# OmniRoute Agent Skills Catalog (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Patiesības avots:** `src/lib/agentSkills/` (katalogs, ģenerators, parseri) + `skills/` direktorijs (SKILL.md faili)

Aģenta prasmes ir strukturēti SKILL.md faili, kas ārējiem aģentiem, MCP klientiem un A2A orķestrantiem māca izmantot OmniRouteREST API un CLI. Atšķirībā no [Omni Skills](./SKILLS.md) (kas ir LLM rīku definīcijas, kas tiek izpildītas OmniRoute iekšienē), aģenta prasmes ir _dokumentācijas katalogs_ — statiska atzīme, ko var ievadīt tieši aģenta kontekstā.

---

## Pārskats

Katalogs satur** 45 Aģenta prasmes** (23 REST API + 21 CLI + 1 konfigurācijas darbplūsma). Katrai prasmei ir:

- A** kanoniskais ID** (`omni-auth`, `cli-serve` utt.)
- A**SKILL.md** `skills/{id}/SKILL.md` fails ar YAML frontmatter (`name`, `description`) + rich markdown body
- **REST galapunkti** (API prasmes) vai**CLI apakškomandas** (CLI prasmes), kas iegūti no OpenAPI spec un CLI reģistra
- A**GitHub neapstrādāts URL** tiešraidei: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arhitektūra

```
src/shared/constants/agentSkills.ts    — pārvaldīts saraksts ar 45 ierakstiem (nosaukums/apraksts/kategorija/joma/ikona)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() ieraksta SKILL.md direktorijā skills/{id}/
  openapiParser.ts                     — izgūst REST galapunktus no docs/openapi.yaml
  cliRegistryParser.ts                 — izgūst CLI apakškomandas no bin/cli-registry.ts
  schemas.ts                           — Zod shēmas: AgentSkillSchema, SkillCoverageSchema utt.
  types.ts                             — TypeScript saskarnes: AgentSkill, SkillCoverage utt.

skills/{id}/SKILL.md                   — ģenerēti un manuāli papildināti markdown faili (kopā 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (nepieciešama autentifikācija)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP rīki (saraksts, iegūšana, pārklājums)
src/lib/a2a/skills/listCapabilities.ts        — A2A prasme: list-capabilities
```

---

## SKILL.md formāts

```markdown
---
name: omni-providers
description: "Pārvaldiet pakalpojumu sniedzēju savienojumus: pievienojiet, pārbaudiet, rotējiet un noņemiet akreditācijas datus."
---

<!-- ģenerēts ar src/lib/agentSkills/generator.ts; manuālās izmaiņas tiks pārrakstītas -->

## Pārskats

...

## Autentifikācija

...

## Galapunkti

...

<!-- skill:custom-start -->

## Pielāgota sadaļa (tiek saglabāta atkārtotas ģenerēšanas laikā)

...

<!-- skill:custom-end -->
```

Atkārtotas ģenerēšanas laikā ģenerators saglabā saturu starp `<!-- skill:custom-start -->` un `<!-- skill:custom-end -->`. Desmit prasmēm ir manuāli papildināti pielāgoti bloki:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Galapunkts                   | Metode | Apraksts                                                                 | Auth   |
| :--------------------------- | :----- | :----------------------------------------------------------------------- | :----- |
| `/api/agent-skills`          | GET    | Sarakstu katalogs (pēc izvēles `?category=api\|cli\|config&area=<area>`) | vadība |
| `/api/agent-skills/{id}`     | GET    | Iegūstiet vienas prasmes metadatus                                       | vadība |
| `/api/agent-skills/{id}/raw` | GET    | Atnest SKILL.md kā `text/markdown`                                       | vadība |
| `/api/agent-skills/coverage` | GET    | Pārklājuma statistika (cik daudz SKILL.md failu pastāv)                  | vadība |
| `/api/agent-skills/generate` | POST   | Sprūda ģenerators (dryRun/prune/onlyIds)                                 | vadība |

Kad pieteikšanās informācijas panelī ir izslēgta, četri GET maršruti ir atvērti, un `generate` joprojām ir nepieciešama autentifikācija. Kad pieteikšanās ir ieslēgta, pievienojiet `-H "Authorization: Bearer YOUR_KEY"` šīs rokasgrāmatas `GET /api/agent-skills` piemēriem, izmantojot API taustiņu, kam ir `manage` darbības joma. GitHub piemēram nav nepieciešama atslēga. Nosūtiet atslēgu uz citu mašīnu tikai caur HTTPS.

— piemērs uzskaita visas API prasmes:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Piemērs — iegūt vienu SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP atklāšana

Tvērumā `read:catalog` ir reģistrēti trīs MCP rīki:

| Rīks                              | Apraksts                                                     |
| :-------------------------------- | :----------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Uzskaitīt prasmes (neobligāti `category` / `area` filtri)    |
| `omniroute_agent_skills_get`      | Iegūt vienas prasmes metadatus un SKILL.md pēc `id`          |
| `omniroute_agent_skills_coverage` | Pārklājuma statistika (API/CLI esošo failu skaits/kopskaits) |

Informāciju par tvērumu konfigurāciju un autentifikāciju skatiet [MCP-SERVER.md](./MCP-SERVER.md).

---

## A2A atklāšana

A2A prasme `list-capabilities` atgriež pilnu 45 prasmju katalogu kā Markdown tabulas artefaktu. Ārējie orkestratori to var izsaukt šādi:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "Uzskaitīt visas iespējas" }]
  }
}
```

Protokola informāciju skatiet [A2A-SERVER.md](./A2A-SERVER.md).

---

## Katalogs — 45 Skill IDs

### API prasmes (23)

| ID                     | Apgabals                  | Ieejas punkts                                |
| :--------------------- | :------------------------ | :------------------------------------------- |
| `omni-auth`            | aut                       | Auth + sesijas pārvaldība                    |
| `omni-providers`       | pakalpojumu sniedzēji     | Pakalpojumu sniedzēja savienojumu pārvaldība |
| `omni-models`          | modeļiem                  | Modeļu katalogs un iespējas                  |
| `omni-combos-routing`  | kombinācijas maršrutēšana | Kombinētās maršrutēšanas stratēģijas         |
| `omni-api-keys`        | api atslēgas              | API atslēgu pārvaldība                       |
| `omni-usage-logs`      | lietošanas žurnāli        | Lietošanas un izmaksu žurnāli                |
| `omni-budget`          | budžetu                   | Budžeta sargi                                |
| `omni-settings`        | iestatījumus              | Globālie iestatījumi                         |
| `omni-proxies`         | starpniekserveri          | Starpniekserveru pūla pārvaldība             |
| `omni-cache`           | kešatmiņa                 | Semantiskā + uzvednes kešatmiņa              |
| `omni-compression`     | saspiešana                | Konteksta kompresijas dzinēji                |
| `omni-context-rtk`     | konteksts-rtk             | RTK kompresija                               |
| `omni-resilience`      | noturība                  | Strāvas slēdži + dzesēšanas                  |
| `omni-cli-tools`       | kli-instrumenti           | CLI instrumenti REST starpniekserveris       |
| `omni-tunnels`         | tuneļi                    | Tuneļa vadība                                |
| `omni-sync-cloud`      | sinhronizācijas mākonis   | Mākoņu sinhronizācija                        |
| `omni-db-backups`      | db-dublējumi              | Datu bāzes dublējumkopijas                   |
| `omni-webhooks`        | tīmekļa aizķeres          | Webhook notikumu dispečers                   |
| `omni-mcp`             | mcp                       | MCP serveris (stdio, SSE, HTTP straume)      |
| `omni-agents-a2a`      | agents-a2a                | A2A aģenta protokols                         |
| `omni-version-manager` | versiju pārvaldnieks      | Versiju un atjauninājumu pārvaldība          |
| `omni-inference`       | secinājums                | Tiešie secinājumi/pabeigumi                  |

### CLI prasmes (21)

| ID                    | Apgabals                | CLI komandu sakne       |
| :-------------------- | :---------------------- | :---------------------- |
| `cli-serve`           | cli-serve               | `omniroute serve`       |
| `cli-health`          | kli-veselība            | `omniroute health`      |
| `cli-providers`       | klip nodrošinātājiem    | `omniroute providers`   |
| `cli-keys`            | klikšķu atslēgas        | `omniroute keys`        |
| `cli-models`          | kli-modeļi              | `omniroute models`      |
| `cli-chat`            | klikšķa tērzēšana       | `omniroute chat`        |
| `cli-routing`         | cli-routing             | `omniroute combo`       |
| `cli-resilience`      | klints noturība         | `omniroute resilience`  |
| `cli-compression`     | kli-kompresija          | `omniroute compression` |
| `cli-contexts`        | kli-konteksti           | `omniroute contexts`    |
| `cli-cost-usage`      | cli-izmaksu-izlietojums | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                 | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                 | `omniroute a2a`         |
| `cli-tunnel`          | kli-tunelis             | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-Sync         | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-audit        | `omniroute policy`      |
| `cli-batches`         | klippartijas            | `omniroute batches`     |
| `cli-eval`            | cli-eval                | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills      | `omniroute plugin`      |
| `cli-setup`           | klikšķa iestatīšana     | `omniroute setup`       |
| `cli-skill-collector` | klikšķa iestatīšana     | `omniroute skills`      |

### Konfigurācijas darbplūsma (1)

| ID                 | Apgabals         | Ieejas punkts                       |
| :----------------- | :--------------- | :---------------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI konfigurācijas darbplūsma |

---

## Kā ārējie aģenti patērē prasmes

### 1. Atklāšana, izmantojot REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Atklāšana, izmantojot MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Atklāšana, izmantojot A2A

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

### 4. Tieša GitHub neapstrādāta ielāde (nav nepieciešams serveris)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Ģenerators

Ģenerators nolasa pārvaldīto katalogu, OpenAPI specifikāciju un CLI reģistru un katram ierakstam izveido `skills/{id}/SKILL.md`:

```bash
# Priekšskatījums (izmēģinājuma izpilde bez ierakstīšanas)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Pilna atkārtota ģenerēšana
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Atkārtoti ģenerēt noteiktus ID
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Ģeneratora atbilde ir `GeneratorReport`:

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

## Pārklājums API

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

## Saistītie materiāli

- [SKILLS.md](./SKILLS.md) — Omni Skills ietvars (LLM rīku ievietošana + tirgus)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP rīku katalogs (`omniroute_agent_skills_*` rīki)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A protokols (`list-capabilities` prasme)
- `src/lib/agentSkills/` — katalogs, ģenerators, parsētāji
- `skills/` — ģenerētie SKILL.md faili (45 ieraksti)
